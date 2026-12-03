"use client";

import { useActionState } from "react";
import { signUp, type AuthFormState } from "@/app/auth/actions";
import { isSupabaseConfigured } from "@/lib/supabase/config";

export function SignUpForm() {
  const [state, formAction, isPending] = useActionState<AuthFormState, FormData>(signUp, undefined);

  return (
    <form action={formAction} className="auth-form">
      <div className="field">
        <label htmlFor="signup-name">Full name</label>
        <input
          id="signup-name"
          name="fullName"
          type="text"
          autoComplete="name"
          minLength={2}
          maxLength={80}
          required
          defaultValue={state?.fullName}
        />
      </div>
      <div className="field">
        <label htmlFor="signup-email">Email address</label>
        <input
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          defaultValue={state?.email}
        />
      </div>
      <div className="field">
        <label htmlFor="signup-password">Password</label>
        <input
          id="signup-password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={8}
          maxLength={72}
          required
          aria-describedby="signup-password-hint"
        />
        <small id="signup-password-hint">At least 8 characters.</small>
      </div>
      {state?.error && (
        <p className="form-message error" role="alert">
          {state.error}
        </p>
      )}
      <button type="submit" className="auth-submit" disabled={isPending || !isSupabaseConfigured}>
        {isPending ? "Creating account..." : "Create account"}
      </button>
    </form>
  );
}
