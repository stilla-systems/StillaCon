import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CustomerDashboard } from "@/components/customer-dashboard";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Customer dashboard | StillaCon",
  description: "Your StillaCon hotspot subscription, registered device and usage overview.",
};

export default async function DashboardPage() {
  if (!isSupabaseConfigured) {
    redirect("/auth/login");
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/auth/login?next=/dashboard");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const metadataName = typeof user.user_metadata?.full_name === "string" ? user.user_metadata.full_name : "";
  const fullName = profile?.full_name || metadataName || user.email || "Customer";

  return <CustomerDashboard fullName={fullName} email={user.email ?? ""} />;
}
