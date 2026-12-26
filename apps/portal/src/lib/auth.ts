import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function requireClient() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/login?error=configuracion");

  const { data, error: claimsError } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (claimsError || !claims?.sub) redirect("/login");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("name, role")
    .eq("user_id", claims.sub)
    .maybeSingle();

  if (profileError || !profile || profile.role !== "client") {
    redirect("/login?error=permiso");
  }

  return { supabase, profile, userId: claims.sub };
}

export async function requireAdmin() {
  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/login?error=configuracion");

  const { data, error: claimsError } = await supabase.auth.getClaims();
  const claims = data?.claims;
  if (claimsError || !claims?.sub) redirect("/login");

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("name, role")
    .eq("user_id", claims.sub)
    .maybeSingle();

  if (profileError || profile?.role !== "admin") redirect("/login?error=permiso");

  return { supabase, profile };
}