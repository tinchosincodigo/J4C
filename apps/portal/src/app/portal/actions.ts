"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { requireClient } from "@/lib/auth";

export async function updateOwnContact(formData: FormData) {
  const { supabase } = await requireClient();
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const address = String(formData.get("address") ?? "").trim();

  const { error } = await supabase.rpc("update_own_client_contact", {
    p_name: name,
    p_email: email,
    p_phone: phone,
    p_address: address,
  });
  if (error) redirect("/portal?error=datos");

  revalidatePath("/portal");
  redirect("/portal?guardado=1");
}
