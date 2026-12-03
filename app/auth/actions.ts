"use server";

import type { AuthError } from "@supabase/supabase-js";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getSafeNextPath } from "@/lib/auth/safe-next-path";
import { validateSignUpInput } from "@/lib/auth/validation";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export type AuthFormState = { error?: string; email?: string; fullName?: string } | undefined;

const CREDENTIALS_ERROR = "Invalid email or password.";
const EMPTY_CREDENTIALS_ERROR = "Enter your email and password.";
const UNCONFIRMED_EMAIL_ERROR = "Please confirm your email address first. Check your inbox for the confirmation link.";
const RATE_LIMIT_ERROR = "Too many attempts. Please wait a few minutes and try again.";
const UNAVAILABLE_ERROR = "Account services are not connected for this project yet.";
const GENERIC_ERROR = "Something went wrong. Please try again.";
const INVALID_EMAIL_ERROR = "Enter a valid email address.";

function readTrimmedField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function isRateLimited(error: AuthError): boolean {
  return error.status === 429 || error.code === "over_request_rate_limit" || error.code === "over_email_send_rate_limit";
}

function describeSignInError(error: AuthError): string {
  if (error.code === "email_not_confirmed") return UNCONFIRMED_EMAIL_ERROR;
  if (isRateLimited(error)) return RATE_LIMIT_ERROR;
  if (error.code === "invalid_credentials") return CREDENTIALS_ERROR;
  return GENERIC_ERROR;
}

function describeSignUpError(error: AuthError): string {
  if (error.code === "weak_password") return error.message;
  if (error.code === "email_address_invalid") return INVALID_EMAIL_ERROR;
  if (isRateLimited(error)) return RATE_LIMIT_ERROR;
  return GENERIC_ERROR;
}

async function getEmailRedirectUrl(): Promise<string> {
  const configuredRedirect = process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL;
  if (configuredRedirect) return configuredRedirect;

  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  if (!host) throw new Error("Cannot determine the request host for the email confirmation link.");

  const protocol = requestHeaders.get("x-forwarded-proto") ?? "https";
  return `${protocol}://${host}/auth/callback`;
}

export async function signUp(_previousState: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const fullName = readTrimmedField(formData, "fullName");
  const email = readTrimmedField(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!isSupabaseConfigured) {
    return { error: UNAVAILABLE_ERROR, fullName, email };
  }

  const validationError = validateSignUpInput({ fullName, email, password });
  if (validationError) {
    return { error: validationError, fullName, email };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
      emailRedirectTo: await getEmailRedirectUrl(),
    },
  });

  if (error) {
    console.error("[auth] sign-up failed with code:", error.code ?? error.status ?? "unknown");
    return { error: describeSignUpError(error), fullName, email };
  }

  redirect("/auth/sign-up-success");
}

export async function signIn(_previousState: AuthFormState, formData: FormData): Promise<AuthFormState> {
  const email = readTrimmedField(formData, "email").toLowerCase();
  const password = String(formData.get("password") ?? "");
  const nextPath = getSafeNextPath(readTrimmedField(formData, "next"));

  if (!isSupabaseConfigured) {
    return { error: UNAVAILABLE_ERROR, email };
  }

  if (!email || !password) {
    return { error: EMPTY_CREDENTIALS_ERROR, email };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    console.error("[auth] sign-in failed with code:", error.code ?? error.status ?? "unknown");
    return { error: describeSignInError(error), email };
  }

  redirect(nextPath);
}

export async function signOut(): Promise<void> {
  if (isSupabaseConfigured) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }

  redirect("/auth/login");
}
