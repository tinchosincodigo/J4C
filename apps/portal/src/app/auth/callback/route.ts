import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getSupabaseConfig } from "@/lib/supabase/config";

export async function GET(request: NextRequest) {
  const config = getSupabaseConfig();
  if (!config) {
    return NextResponse.redirect(new URL("/login?error=configuracion", request.url));
  }

  const code = request.nextUrl.searchParams.get("code");
  const tokenHash = request.nextUrl.searchParams.get("token_hash");
  const type = request.nextUrl.searchParams.get("type");
  const requestedNext = request.nextUrl.searchParams.get("next");
  const next = requestedNext === "/portal" || requestedNext === "/login/reset"
    ? requestedNext
    : "/login/reset";

  if (code || (tokenHash && (type === "invite" || type === "recovery"))) {
    const response = NextResponse.redirect(new URL(next, request.url));
    const supabase = createServerClient(config.url, config.anonKey, {
      cookies: {
        getAll: () => request.cookies.getAll(),
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options),
          );
        },
      },
    });

    const result = code
      ? await supabase.auth.exchangeCodeForSession(code)
      : tokenHash && (type === "invite" || type === "recovery")
        ? await supabase.auth.verifyOtp({ token_hash: tokenHash, type })
        : null;
    if (result && !result.error) return response;
  }

  return NextResponse.redirect(new URL("/login?error=login", request.url));
}
