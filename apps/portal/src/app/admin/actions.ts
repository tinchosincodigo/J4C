"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";

export async function approveRequest(formData: FormData) {
  const requestId = String(formData.get("requestId") ?? "");
  if (!requestId) redirect("/admin/solicitudes?error=datos");

  const { supabase } = await requireAdmin();
  const { error } = await supabase.rpc("approve_contact_request", {
    p_request_id: requestId,
  });
  if (error) redirect("/admin/solicitudes?error=aprobar");

  revalidatePath("/admin/solicitudes");
  revalidatePath("/admin/clientes");
  redirect("/admin/solicitudes?aprobada=1");
}

export async function inviteClient(formData: FormData) {
  const clientId = String(formData.get("clientId") ?? "");
  if (!clientId) redirect("/admin/clientes?error=datos");

  const { supabase } = await requireAdmin();
  const { data: session } = await supabase.auth.getSession();
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!session?.session?.access_token || !supabaseUrl) {
    redirect("/admin/clientes?error=configuracion");
  }

  const response = await fetch(`${supabaseUrl}/functions/v1/invite-client`, {
    method: "POST",
    headers: {
      authorization: `Bearer ${session.session.access_token}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({ clientId }),
  });

  if (!response.ok) redirect("/admin/clientes?error=invitacion");
  revalidatePath("/admin/clientes");
  redirect("/admin/clientes?invitacion=1");
}

export async function discardRequest(formData: FormData) {
  const requestId = String(formData.get("requestId") ?? "");
  if (!requestId) redirect("/admin/solicitudes?error=datos");

  const { supabase } = await requireAdmin();
  const { error } = await supabase
    .from("contact_requests")
    .update({ status: "discarded", reviewed_at: new Date().toISOString() })
    .eq("id", requestId)
    .eq("status", "new");
  if (error) redirect("/admin/solicitudes?error=descartar");

  revalidatePath("/admin/solicitudes");
  redirect("/admin/solicitudes?descartada=1");
}
