"use server";

import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function signIn(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) redirect("/login?error=datos");

  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/login?error=configuracion");

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) redirect("/login?error=login");

  const { data: claims } = await supabase.auth.getClaims();
  const userId = claims?.claims?.sub;
  if (!userId) redirect("/login?error=login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("user_id", userId)
    .maybeSingle();

  redirect(profile?.role === "admin" ? "/admin" : "/portal");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/login");
}

export async function updatePassword(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  if (password.length < 8) redirect("/login/reset?error=datos");

  const supabase = await createSupabaseServerClient();
  if (!supabase) redirect("/login?error=configuracion");

  const { error } = await supabase.auth.updateUser({ password });
  if (error) redirect("/login/reset?error=login");

  redirect("/login?alta=1");
}

export async function requestPasswordReset(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const supabase = await createSupabaseServerClient();

  if (supabase && email) {
    await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${process.env.PORTAL_SITE_URL ?? "http://localhost:3000"}/auth/callback?next=/login/reset`,
    });
  }

  redirect("/login/recuperar?enviado=1");
}