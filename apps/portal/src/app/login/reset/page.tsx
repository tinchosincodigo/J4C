import { Suspense } from "react";
import { getSupabaseConfig } from "@/lib/supabase/config";
import { updatePassword } from "@/app/login/actions";

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<ResetView />}>
      <ResetView />
    </Suspense>
  );
}

function ResetView() {
  return (
    <main className="login-page">
      <section className="login-panel">
        <p className="eyebrow">NUEVA CONTRASEÑA</p>
        <h1>Completa el acceso</h1>
        {!getSupabaseConfig() && <p className="notice">Falta configurar Supabase.</p>}
        <form className="form-stack" action={updatePassword}>
          <label htmlFor="password">Nueva contraseña</label>
          <input id="password" name="password" type="password" minLength={8} autoComplete="new-password" required />
          <button className="button button-primary" type="submit">Guardar contraseña</button>
        </form>
      </section>
    </main>
  );
}
