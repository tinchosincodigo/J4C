import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = (Deno.env.get("PUBLIC_SITE_ORIGIN") ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { status: 200 });
  if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });

  const origin = request.headers.get("origin") ?? "";
  if (origin && allowedOrigins.length > 0 && !allowedOrigins.includes(origin)) {
    return new Response("Forbidden", { status: 403 });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY") ?? "";
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
  const portalUrl = Deno.env.get("PORTAL_SITE_URL") ?? "";
  if (!supabaseUrl || !anonKey || !serviceRoleKey || !portalUrl) {
    return Response.json({ error: "service_unavailable" }, { status: 503 });
  }

  const authorization = request.headers.get("authorization") ?? "";
  const token = authorization.match(/^Bearer\s+(\S+)$/i)?.[1];
  if (!token) return Response.json({ error: "unauthorized" }, { status: 401 });

  const caller = createClient(supabaseUrl, anonKey, {
    global: { headers: { Authorization: authorization } },
  });
  const { data: claims, error: claimsError } = await caller.auth.getClaims(token);
  if (claimsError || !claims?.claims?.sub) {
    return Response.json({ error: "unauthorized" }, { status: 401 });
  }

  const { data: profile } = await caller
    .from("profiles")
    .select("role")
    .eq("user_id", claims.claims.sub)
    .maybeSingle();
  if (profile?.role !== "admin") {
    return Response.json({ error: "forbidden" }, { status: 403 });
  }

  let payload: { clientId?: string };
  try {
    payload = await request.json();
  } catch {
    return Response.json({ error: "invalid_request" }, { status: 400 });
  }
  if (!payload.clientId) return Response.json({ error: "invalid_request" }, { status: 400 });

  const admin = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data: client, error: clientError } = await admin
    .from("clients")
    .select("id, name, email, status")
    .eq("id", payload.clientId)
    .maybeSingle();
  if (clientError || !client?.email) {
    return Response.json({ error: "client_unavailable" }, { status: 404 });
  }

  const { error: inviteError } = await admin.auth.admin.inviteUserByEmail(client.email, {
    data: { name: client.name },
    redirectTo: `${portalUrl}/auth/callback`,
  });
  if (inviteError) return Response.json({ error: "invite_failed" }, { status: 502 });

  const { error: updateError } = await admin
    .from("clients")
    .update({ status: "invited" })
    .eq("id", client.id)
    .neq("status", "active");

  if (updateError) {
    console.error("Could not update invitation status", updateError.message);
    return Response.json({ error: "status_update_failed" }, { status: 500 });
  }

  return Response.json({ ok: true, clientId: client.id }, { status: 200 });
});
