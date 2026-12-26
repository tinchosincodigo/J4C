import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigin = Deno.env.get("PUBLIC_SITE_ORIGIN") ?? "";
const corsHeaders = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
};

function jsonResponse(body: Record<string, unknown>, status: number) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

async function hashIp(ip: string, pepper: string) {
  const bytes = new TextEncoder().encode(`${pepper}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");

  if (request.method === "OPTIONS") {
    if (origin && allowedOrigin && origin !== allowedOrigin) {
      return new Response(null, { status: 403 });
    }
    return new Response("ok", { headers: corsHeaders });
  }

  if (request.method !== "POST") return jsonResponse({ error: "method_not_allowed" }, 405);
  if (origin && allowedOrigin && origin !== allowedOrigin) {
    return jsonResponse({ error: "origin_not_allowed" }, 403);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 12000) return jsonResponse({ error: "request_too_large" }, 413);

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "invalid_request" }, 400);
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return jsonResponse({ ok: true }, 202);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";

  if (name.length < 2 || name.length > 120) return jsonResponse({ error: "invalid_request" }, 400);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: "invalid_request" }, 400);
  }
  if (phone.length > 40 || message.length > 3000) return jsonResponse({ error: "invalid_request" }, 400);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const pepper = Deno.env.get("RATE_LIMIT_PEPPER");
  if (!supabaseUrl || !serviceRoleKey || !pepper) {
    console.error("submit-request requires server-side Supabase and rate-limit secrets");
    return jsonResponse({ error: "service_unavailable" }, 503);
  }

  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const clientIp = forwardedFor || request.headers.get("x-real-ip") || "unknown";
  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: withinLimit, error: limitError } = await supabase.rpc(
    "consume_contact_request_rate_limit",
    { p_key_hash: await hashIp(clientIp, pepper), p_limit: 5, p_window_seconds: 3600 },
  );
  if (limitError) {
    console.error("Contact request rate limit failed", limitError.message);
    return jsonResponse({ error: "service_unavailable" }, 503);
  }
  if (!withinLimit) return jsonResponse({ error: "rate_limited" }, 429);

  const { error: insertError } = await supabase.from("contact_requests").insert({
    channel: "website",
    name,
    email,
    phone: phone || null,
    message,
  });
  if (insertError) {
    console.error("Contact request insert failed", insertError.message);
    return jsonResponse({ error: "service_unavailable" }, 503);
  }

  return jsonResponse({ ok: true }, 201);
});