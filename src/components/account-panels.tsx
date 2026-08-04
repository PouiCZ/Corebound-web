"use client";

import { useActionState } from "react";
import { changePassword, logout, logoutEverywhere } from "@/lib/auth-actions";
import { Alert, FormError } from "@/components/ui";

export function ChangePasswordForm() {
  const [state, formAction, pending] = useActionState(changePassword, undefined);

  return (
    <form action={formAction} className="space-y-5" noValidate>
      {state?.message && (
        <Alert tone={state.success ? "success" : "error"}>{state.message}</Alert>
      )}

      <div>
        <label htmlFor="currentPassword" className="cb-label">
          Současné heslo
        </label>
        <input
          id="currentPassword"
          name="currentPassword"
          type="password"
          autoComplete="current-password"
          required
          aria-invalid={Boolean(state?.errors?.currentPassword)}
          className="cb-input cb-clip"
        />
        <FormError messages={state?.errors?.currentPassword} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="newPassword" className="cb-label">
            Nové heslo
          </label>
          <input
            id="newPassword"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(state?.errors?.newPassword)}
            className="cb-input cb-clip"
          />
          <FormError messages={state?.errors?.newPassword} />
        </div>

        <div>
          <label htmlFor="newPasswordConfirm" className="cb-label">
            Nové heslo znovu
          </label>
          <input
            id="newPasswordConfirm"
            name="newPasswordConfirm"
            type="password"
            autoComplete="new-password"
            required
            aria-invalid={Boolean(state?.errors?.newPasswordConfirm)}
            className="cb-input cb-clip"
          />
          <FormError messages={state?.errors?.newPasswordConfirm} />
        </div>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="cb-btn cb-btn-primary cb-clip"
      >
        {pending ? "Ukládám…" : "Změnit heslo"}
      </button>
    </form>
  );
}

export function LogoutButton({
  everywhere = false,
  className = "cb-btn cb-btn-ghost cb-clip",
  children,
}: {
  everywhere?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <form action={everywhere ? logoutEverywhere : logout}>
      <button type="submit" className={className}>
        {children}
      </button>
    </form>
  );
}
