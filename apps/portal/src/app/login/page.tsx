import { Suspense } from "react";
import Link from "next/link";
import { signIn } from "@/app/login/actions";
import { getSupabaseConfig } from "@/lib/supabase/config";

const errors: Record<string, string> = {
  datos: "Escribe tu correo y contraseña.",
  login: "No se pudo iniciar sesión. Revisa los datos e inténtalo de nuevo.",
  permiso: "Esta cuenta no tiene acceso al panel de administración.",
  configuracion: "El portal aún no tiene configurado su proyecto de autenticación.",
};

export default function LoginPage(props: PageProps<"/login">) {
  return (
    <Suspense fallback={<LoginView />}>
      <LoginSearchState searchParams={props.searchParams} />
    </Suspense>
  );
}

async function LoginSearchState({
  searchParams,
}: { searchParams: PageProps<"/login">["searchParams"] }) {
  const params = await searchParams;
  const configured = Boolean(getSupabaseConfig());
  const errorCode = Array.isArray(params.error) ? params.error[0] : params.error;

  return <LoginView errorCode={errorCode} configured={configured} />;
}

function LoginView({
  errorCode,
  configured = Boolean(getSupabaseConfig()),
}: {
  errorCode?: string;
  configured?: boolean;
}) {
  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <Link className="wordmark" href="/">Just4Cats<span>·</span></Link>
        <p className="eyebrow">ÁREA PRIVADA</p>
        <h1 id="login-title">Accede a Familia J4C</h1>
        <p className="login-copy">Gestión privada de cuidados y visitas para familias invitadas.</p>
        {errorCode && <p className="notice notice-error" role="alert">{errors[errorCode] ?? errors.login}</p>}
        {!configured && <p className="notice">Falta configurar las variables de Supabase indicadas en `.env.example`.</p>}
        <form action={signIn} className="form-stack">
          <label htmlFor="email">Correo electrónico</label>
          <input id="email" name="email" type="email" autoComplete="username" required disabled={!configured} />
          <label htmlFor="password">Contraseña</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required disabled={!configured} />
          <button className="button button-primary" type="submit" disabled={!configured}>Iniciar sesión</button>
        </form>
        <Link className="text-link" href="/login/recuperar">¿Olvidaste tu contraseña?</Link>
        <p className="invite-note">El acceso se crea por invitación. No hay registro público.</p>
      </section>
      <aside className="login-aside" aria-label="Just4Cats">
        <span className="aside-kicker">JUST4CATS · BARCELONA</span>
        <p>Un cuidado atento, también después de cada visita.</p>
        <span className="aside-rule" />
      </aside>
    </main>
  );
}