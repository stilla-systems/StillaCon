import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Create account | StillaCon",
  description: "Register for a StillaCon customer account to buy hotspot access and manage your device.",
};

export default function SignUpPage() {
  return (
    <AuthShell
      title="Create your account"
      description="Register with your full name, email and password to start using StillaCon."
      footer={
        <>
          Already registered? <Link href="/auth/login">Sign in</Link>
        </>
      }
    >
      <SignUpForm />
    </AuthShell>
  );
}
