import { Suspense } from "react";
import Link from "next/link";
import { requestPasswordReset } from "@/app/login/actions";
import { getSupabaseConfig } from "@/lib/supabase/config";

export default function RecoverPage(props: PageProps<"/login/recuperar">) {
  return (
    <Suspense fallback={<RecoveryView />}>
      <RecoverySearchState searchParams={props.searchParams} />
    </Suspense>
  );
}

async function RecoverySearchState({
  searchParams,
}: { searchParams: PageProps<"/login/recuperar">["searchParams"] }) {
  const params = await searchParams;
  return <RecoveryView sent={Boolean(params.enviado)} />;
}

function RecoveryView({ sent = false }: { sent?: boolean }) {
  return (
    <main className="login-page recovery-page">
      <section className="login-panel" aria-labelledby="recovery-title">
        <Link className="wordmark" href="/">Just4Cats<span>·</span></Link>
        <p className="eyebrow">RECUPERACIÓN DE ACCESO</p>
        <h1 id="recovery-title">Restablecer contraseña</h1>
        <p className="login-copy">Si la dirección corresponde a una cuenta, recibirás un enlace para continuar.</p>
        {sent && <p className="notice" role="status">Revisa tu correo y sigue el enlace si recibes uno.</p>}
        {!getSupabaseConfig() && <p className="notice">Falta configurar el proyecto de Supabase.</p>}
        <form action={requestPasswordReset} className="form-stack">
          <label htmlFor="email">Correo electrónico</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
          <button className="button button-primary" type="submit">Enviar enlace</button>
        </form>
        <Link className="text-link" href="/login">Volver al inicio de sesión</Link>
      </section>
    </main>
  );
}