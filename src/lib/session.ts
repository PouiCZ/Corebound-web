import "server-only";

import { cookies, headers } from "next/headers";
import { cache } from "react";
import { SignJWT, jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";
import { SESSION_COOKIE, SESSION_TTL_DAYS } from "@/lib/constants";

export { SESSION_COOKIE };

function getSecretKey() {
  const secret = process.env.SESSION_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      "Chybí proměnná SESSION_SECRET (min. 32 znaků). Vygeneruj ji přes `openssl rand -base64 32` a vlož do .env",
    );
  }

  return new TextEncoder().encode(secret);
}

type SessionPayload = { sid: string; uid: string };

async function signSessionToken(payload: SessionPayload, expiresAt: Date) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setIssuer("corebound")
    .setExpirationTime(expiresAt)
    .sign(getSecretKey());
}

async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ["HS256"],
      issuer: "corebound",
    });

    if (typeof payload.sid !== "string" || typeof payload.uid !== "string") {
      return null;
    }

    return { sid: payload.sid, uid: payload.uid };
  } catch {
    // Neplatný podpis, expirace, poškozená cookie – všechno znamená "nepřihlášen".
    return null;
  }
}

/**
 * Založí relaci v DB a uloží podepsaný token do httpOnly cookie.
 * Cookie sama o sobě nenese žádná data o uživateli – jen ID relace,
 * takže se dá relace kdykoli serverově zneplatnit.
 */
export async function createSession(userId: string) {
  const expiresAt = new Date(Date.now() + SESSION_TTL_DAYS * 24 * 60 * 60 * 1000);
  const headerList = await headers();

  const session = await prisma.session.create({
    data: {
      userId,
      expiresAt,
      userAgent: headerList.get("user-agent")?.slice(0, 255) ?? null,
      ip:
        headerList.get("x-forwarded-for")?.split(",")[0]?.trim().slice(0, 45) ??
        null,
    },
  });

  const token = await signSessionToken({ sid: session.id, uid: userId }, expiresAt);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/** Smaže relaci z DB i z prohlížeče. */
export async function destroySession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (token) {
    const payload = await verifySessionToken(token);

    if (payload) {
      await prisma.session.deleteMany({ where: { id: payload.sid } });
    }
  }

  cookieStore.delete(SESSION_COOKIE);
}

export type CurrentUser = {
  id: string;
  username: string;
  email: string;
  role: string;
  createdAt: Date;
  lastLoginAt: Date | null;
};

/**
 * Vrátí přihlášeného uživatele, nebo null. `cache()` zajistí, že se během
 * jednoho renderu sáhne do DB jen jednou, i když se volá z více komponent.
 */
export const getCurrentUser = cache(async (): Promise<CurrentUser | null> => {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) return null;

  const payload = await verifySessionToken(token);
  if (!payload) return null;

  const session = await prisma.session.findUnique({
    where: { id: payload.sid },
    include: {
      user: {
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
          createdAt: true,
          lastLoginAt: true,
        },
      },
    },
  });

  if (!session || session.userId !== payload.uid) return null;

  if (session.expiresAt.getTime() < Date.now()) {
    await prisma.session.deleteMany({ where: { id: session.id } });
    return null;
  }

  return session.user;
});
