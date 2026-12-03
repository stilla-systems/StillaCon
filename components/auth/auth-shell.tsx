import Link from "next/link";
import type { ReactNode } from "react";
import { isSupabaseConfigured } from "@/lib/supabase/config";

type AuthShellProps = {
  title: string;
  description: string;
  children?: ReactNode;
  footer?: ReactNode;
};

export function AuthShell({ title, description, children, footer }: AuthShellProps) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link href="/" className="brand">
          <span className="mark">S</span>Stilla<span>Con</span>
        </Link>
        <span className="caption">CUSTOMER PORTAL</span>
        <h1>{title}</h1>
        <p>{description}</p>
        {!isSupabaseConfigured && (
          <p className="form-message info" role="status">
            Account services are not connected to this project yet, so sign-in and registration are unavailable.
          </p>
        )}
        {children}
        {footer && <p className="auth-footer">{footer}</p>}
      </div>
    </main>
  );
}
