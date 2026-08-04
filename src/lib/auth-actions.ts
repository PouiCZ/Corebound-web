"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { createSession, destroySession, getCurrentUser } from "@/lib/session";
import {
  changePasswordSchema,
  loginSchema,
  registerSchema,
  type FormState,
} from "@/lib/validation";

const BCRYPT_ROUNDS = 12;

export async function register(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  // Vyplněné hodnoty vracíme zpět do formuláře, aby je chyba nesmazala.
  const values = {
    username: String(formData.get("username") ?? ""),
    email: String(formData.get("email") ?? ""),
  };

  const parsed = registerSchema.safeParse({
    username: formData.get("username"),
    email: formData.get("email"),
    password: formData.get("password"),
    passwordConfirm: formData.get("passwordConfirm"),
    terms: formData.get("terms"),
  });

  if (!parsed.success) {
    return { errors: z_flatten(parsed.error), values };
  }

  const { username, email, password } = parsed.data;

  const existing = await prisma.user.findFirst({
    where: {
      OR: [{ username }, { email }],
    },
    select: { username: true, email: true },
  });

  if (existing) {
    return existing.username.toLowerCase() === username.toLowerCase()
      ? { errors: { username: ["Toto jméno účtu už je obsazené."] }, values }
      : { errors: { email: ["K tomuto e-mailu už účet existuje."] }, values };
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);

  const user = await prisma.user.create({
    data: { username, email, passwordHash },
    select: { id: true },
  });

  await createSession(user.id);

  redirect("/account");
}

export async function login(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const values = { username: String(formData.get("username") ?? "") };

  const parsed = loginSchema.safeParse({
    username: formData.get("username"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { errors: z_flatten(parsed.error), values };
  }

  const { username, password } = parsed.data;

  const user = await prisma.user.findUnique({
    where: { username },
    select: { id: true, passwordHash: true },
  });

  // Hash porovnáváme i když účet neexistuje – jinak by šlo z rychlosti
  // odpovědi vyčíst, která jména jsou zabraná.
  const passwordHash =
    user?.passwordHash ??
    "$2b$12$0000000000000000000000000000000000000000000000000000";
  const passwordOk = await bcrypt.compare(password, passwordHash);

  if (!user || !passwordOk) {
    return { message: "Nesprávné jméno účtu nebo heslo.", values };
  }

  await prisma.user.update({
    where: { id: user.id },
    data: { lastLoginAt: new Date() },
  });

  await createSession(user.id);

  redirect("/account");
}

export async function logout() {
  await destroySession();
  redirect("/");
}

export async function changePassword(
  _prevState: FormState,
  formData: FormData,
): Promise<FormState> {
  const currentUser = await getCurrentUser();

  if (!currentUser) {
    return { message: "Relace vypršela, přihlas se prosím znovu." };
  }

  const parsed = changePasswordSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    newPasswordConfirm: formData.get("newPasswordConfirm"),
  });

  if (!parsed.success) {
    return { errors: z_flatten(parsed.error) };
  }

  const user = await prisma.user.findUnique({
    where: { id: currentUser.id },
    select: { passwordHash: true },
  });

  if (!user) {
    return { message: "Účet nebyl nalezen." };
  }

  const currentOk = await bcrypt.compare(
    parsed.data.currentPassword,
    user.passwordHash,
  );

  if (!currentOk) {
    return { errors: { currentPassword: ["Současné heslo nesouhlasí."] } };
  }

  await prisma.user.update({
    where: { id: currentUser.id },
    data: { passwordHash: await bcrypt.hash(parsed.data.newPassword, BCRYPT_ROUNDS) },
  });

  revalidatePath("/account");

  return { success: true, message: "Heslo bylo změněno." };
}

/** Odhlásí účet ze všech zařízení (smaže všechny relace v DB). */
export async function logoutEverywhere() {
  const user = await getCurrentUser();

  if (user) {
    await prisma.session.deleteMany({ where: { userId: user.id } });
  }

  await destroySession();
  redirect("/login");
}

type ZodLikeError = { issues: { path: PropertyKey[]; message: string }[] };

/** Převede chyby ze Zodu na `{ pole: [hlášky] }`. */
function z_flatten(error: ZodLikeError): Record<string, string[]> {
  const errors: Record<string, string[]> = {};

  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    (errors[key] ??= []).push(issue.message);
  }

  return errors;
}
