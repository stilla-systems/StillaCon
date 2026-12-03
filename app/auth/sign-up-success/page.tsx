import type { Metadata } from "next";
import Link from "next/link";
import { AuthShell } from "@/components/auth/auth-shell";

export const metadata: Metadata = {
  title: "Confirm your email | StillaCon",
};

export default function SignUpSuccessPage() {
  return (
    <AuthShell
      title="Check your email"
      description="We sent a confirmation link to your inbox. Open it to activate your StillaCon account, then sign in."
      footer={<Link href="/auth/login">Back to sign in</Link>}
    />
  );
}
