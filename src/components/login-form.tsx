"use client";

import { useActionState } from "react";
import { login } from "@/lib/auth-actions";
import { Alert, FormError } from "@/components/ui";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, undefined);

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
          placeholder="Tvoje herní jméno"
          defaultValue={state?.values?.username ?? ""}
          key={state?.values?.username}
          required
          autoFocus
          aria-invalid={Boolean(state?.errors?.username)}
          className="cb-input cb-clip"
        />
        <FormError messages={state?.errors?.username} />
      </div>

      <div>
        <label htmlFor="password" className="cb-label">
          Heslo
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          required
          aria-invalid={Boolean(state?.errors?.password)}
          className="cb-input cb-clip"
        />
        <FormError messages={state?.errors?.password} />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="cb-btn cb-btn-primary cb-clip w-full"
      >
        {pending ? "Ověřuji…" : "Vstoupit"}
      </button>
    </form>
  );
}
