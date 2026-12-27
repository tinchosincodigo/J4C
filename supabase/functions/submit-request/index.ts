import { createClient } from "npm:@supabase/supabase-js@2";

const allowedOrigins = (Deno.env.get("PUBLIC_SITE_ORIGIN") ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

function corsHeaders(origin: string | null) {
  const headers: Record<string, string> = {
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Vary": "Origin",
  };
  if (origin && allowedOrigins.includes(origin)) {
    headers["Access-Control-Allow-Origin"] = origin;
  }
  return headers;
}

function jsonResponse(body: Record<string, unknown>, status: number, origin: string | null) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json" },
  });
}

async function hashIp(ip: string, pepper: string) {
  const bytes = new TextEncoder().encode(`${pepper}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (request) => {
  const origin = request.headers.get("origin");
  const originAllowed = !origin || allowedOrigins.includes(origin);

  if (request.method === "OPTIONS") {
    if (!originAllowed) {
      return new Response(null, { status: 403 });
    }
    return new Response("ok", { headers: corsHeaders(origin) });
  }

  if (request.method !== "POST") {
    return jsonResponse({ error: "method_not_allowed" }, 405, origin);
  }
  if (!originAllowed) {
    return jsonResponse({ error: "origin_not_allowed" }, 403, origin);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 12000) {
    return jsonResponse({ error: "request_too_large" }, 413, origin);
  }

  let payload: Record<string, unknown>;
  try {
    payload = await request.json();
  } catch {
    return jsonResponse({ error: "invalid_request" }, 400, origin);
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return jsonResponse({ ok: true }, 202, origin);
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const email = typeof payload.email === "string" ? payload.email.trim().toLowerCase() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const service = typeof payload.service === "string" ? payload.service.trim() : "";
  const subject = typeof payload.subject === "string" ? payload.subject.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const privacyPolicyVersion =
    typeof payload.privacyPolicyVersion === "string" ? payload.privacyPolicyVersion.trim() : "";
  const validServices = new Set([
    "Catsitting",
    "Enfermería felina",
    "Final de vida",
    "Emergencia",
    "Gatificación",
    "Talleres",
    "Zona y desplazamiento",
  ]);

  if (name.length < 2 || name.length > 120) {
    return jsonResponse({ error: "invalid_request" }, 400, origin);
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return jsonResponse({ error: "invalid_request" }, 400, origin);
  }
  if (
    phone.length > 40 ||
    (phone !== "" && !/^[+0-9()\s.-]{6,40}$/.test(phone)) ||
    !validServices.has(service) ||
    subject.length < 2 ||
    subject.length > 120 ||
    message.length < 2 ||
    message.length > 3000 ||
    payload.privacyConsent !== true ||
    !privacyPolicyVersion ||
    privacyPolicyVersion.length > 64
  ) {
    return jsonResponse({ error: "invalid_request" }, 400, origin);
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const pepper = Deno.env.get("RATE_LIMIT_PEPPER");
  if (!supabaseUrl || !serviceRoleKey || !pepper) {
    console.error("submit-request requires server-side Supabase and rate-limit secrets");
    return jsonResponse({ error: "service_unavailable" }, 503, origin);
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
    return jsonResponse({ error: "service_unavailable" }, 503, origin);
  }
  if (!withinLimit) return jsonResponse({ error: "rate_limited" }, 429, origin);

  const { error: insertError } = await supabase.from("contact_requests").insert({
    channel: "website",
    name,
    email,
    phone: phone || null,
    service,
    subject,
    message,
    privacy_consent_at: new Date().toISOString(),
    privacy_policy_version: privacyPolicyVersion,
  });
  if (insertError) {
    console.error("Contact request insert failed", insertError.message);
    return jsonResponse({ error: "service_unavailable" }, 503, origin);
  }

  return jsonResponse({ ok: true }, 201, origin);
});