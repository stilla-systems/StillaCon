import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Link problem | StillaCon",
};

export default function AuthErrorPage() {
  return (
    <AuthShell
      title="This link did not work"
      description="The confirmation or sign-in link is invalid or has expired. Sign in again, or create a new account to receive a fresh link."
      footer={
        <>
          <Link href="/auth/login">Sign in</Link> or <Link href="/auth/sign-up">create an account</Link>
        </>
      }
    />
  );
}
