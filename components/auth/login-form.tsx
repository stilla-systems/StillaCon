"use client";

import { useActionState } from "react";
import { signIn, type AuthFormState } from "@/app/auth/actions";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type LoginFormProps = {
  nextPath: string;
};

export function LoginForm({ nextPath }: LoginFormProps) {
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(signIn, undefined);

  return (
    <form action={formAction} className="auth-form">
      <input type="hidden" name="next" value={nextPath} />
      <div className="field">
        <label htmlFor="login-email">Email address</label>
        <input
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state?.email}
        />
      </div>
      <div className="field">
        <label htmlFor="login-password">Password</label>
        <input id="login-password" name="password" type="password" autoComplete="current-password" required />
      </div>
      {state?.error && (
        <p className="form-message error" role="alert">
          {state.error}
        </p>
      )}
      <button type="submit" className="auth-submit" disabled={isPending || !isSupabaseConfigured}>
        {isPending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}
