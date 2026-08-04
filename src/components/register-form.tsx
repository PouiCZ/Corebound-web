"use client";

import { useActionState } from "react";
import { register } from "@/lib/auth-actions";
import { Alert, FormError } from "@/components/ui";

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, undefined);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state?.message && <Alert>{state.message}</Alert>}

      <div>
        <label htmlFor="username" className="cb-label">
          Jméno účtu
        </label>
        <input
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          placeholder="např. AshmereKnight"
          defaultValue={state?.values?.username ?? ""}
          key={`u-${state?.values?.username}`}
          maxLength={20}
          required
          aria-invalid={Boolean(state?.errors?.username)}
          aria-describedby="username-hint"
          className="cb-input cb-clip"
        />
        <p id="username-hint" className="mt-2 text-xs text-mist/70">
          4–20 znaků. Tímto jménem se budeš přihlašovat i do hry.
        </p>
        <FormError messages={state?.errors?.username} />
      </div>

      <div>
        <label htmlFor="email" className="cb-label">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="hrac@example.com"
          defaultValue={state?.values?.email ?? ""}
          key={`e-${state?.values?.email}`}
          required
          aria-invalid={Boolean(state?.errors?.email)}
          className="cb-input cb-clip"
        />
        <FormError messages={state?.errors?.email} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="password" className="cb-label">
            Heslo
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            required
            aria-invalid={Boolean(state?.errors?.password)}
            className="cb-input cb-clip"
          />
          <FormError messages={state?.errors?.password} />
        </div>

        <div>
          <label htmlFor="passwordConfirm" className="cb-label">
            Heslo znovu
          </label>
          <input
            id="passwordConfirm"
            name="passwordConfirm"
            type="password"
            autoComplete="new-password"
            placeholder="••••••••"
            required
            aria-invalid={Boolean(state?.errors?.passwordConfirm)}
            className="cb-input cb-clip"
          />
          <FormError messages={state?.errors?.passwordConfirm} />
        </div>
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm text-mist">
          <input
            type="checkbox"
            name="terms"
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#d0a75c]"
          />
          <span>
            Souhlasím s pravidly serveru a beru na vědomí, že za porušení hrozí
            trvalý ban účtu.
          </span>
        </label>
        <FormError messages={state?.errors?.terms} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="cb-btn cb-btn-primary cb-clip w-full"
      >
        {pending ? "Zakládám účet…" : "Založit účet"}
      </button>
    </form>
  );
}
