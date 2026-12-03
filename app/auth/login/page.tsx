import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";
import { LoginForm } from "@/components/auth/login-form";
import { getSafeNextPath } from "@/lib/auth/safe-next-path";

export const metadata: Metadata = {
  title: "Sign in | StillaCon",
  description: "Sign in to manage your StillaCon hotspot subscription, device and usage.",
};

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;

  return (
    <AuthShell
      title="Welcome back"
      description="Sign in to manage your StillaCon subscription, device and usage."
      footer={
        <>
          New to StillaCon? <Link href="/auth/sign-up">Create an account</Link>
        </>
      }
    >
      <LoginForm nextPath={getSafeNextPath(next)} />
    </AuthShell>
  );
}
