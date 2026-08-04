import * as z from "zod";

export const usernameSchema = z
  .string()
  .trim()
  .min(4, "Jméno účtu musí mít alespoň 4 znaky.")
  .max(20, "Jméno účtu může mít nejvýše 20 znaků.")
  .regex(
    /^[a-zA-Z0-9_]+$/,
    "Povolena jsou jen písmena bez diakritiky, číslice a podtržítko.",
  );

export const passwordSchema = z
  .string()
  .min(8, "Heslo musí mít alespoň 8 znaků.")
  .max(72, "Heslo může mít nejvýše 72 znaků.")
  .regex(/[a-zA-Z]/, "Heslo musí obsahovat alespoň jedno písmeno.")
  .regex(/[0-9]/, "Heslo musí obsahovat alespoň jednu číslici.");

export const registerSchema = z
  .object({
    username: usernameSchema,
    email: z.email("Zadej platnou e-mailovou adresu.").trim().toLowerCase(),
    password: passwordSchema,
    passwordConfirm: z.string(),
    terms: z.literal("on", {
      error: "Bez souhlasu s pravidly serveru účet založit nelze.",
    }),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    path: ["passwordConfirm"],
    error: "Hesla se neshodují.",
  });

export const loginSchema = z.object({
  username: z.string().trim().min(1, "Zadej jméno účtu."),
  password: z.string().min(1, "Zadej heslo."),
});

export const changePasswordSchema = z
  .object({
    currentPassword: z.string().min(1, "Zadej současné heslo."),
    newPassword: passwordSchema,
    newPasswordConfirm: z.string(),
  })
  .refine((data) => data.newPassword === data.newPasswordConfirm, {
    path: ["newPasswordConfirm"],
    error: "Nová hesla se neshodují.",
  });

/**
 * Tvar stavu, který server actions vracejí do `useActionState`.
 *
 * `values` drží text, který uživatel vyplnil (kromě hesel) – React po dokončení
 * akce formulář resetuje, takže bez toho by se po chybě smazal.
 */
export type FormState =
  | {
      errors?: Record<string, string[] | undefined>;
      message?: string;
      success?: boolean;
      values?: Record<string, string>;
    }
  | undefined;
