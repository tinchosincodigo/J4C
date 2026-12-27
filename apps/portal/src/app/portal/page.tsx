import { Suspense } from "react";
import { io } from "next/cache";
import { requireClient } from "@/lib/auth";
import { signOut } from "@/app/login/actions";
import { updateOwnContact } from "@/app/portal/actions";

export default function PortalPage(props: PageProps<"/portal">) {
  return (
    <Suspense fallback={<p role="status">Cargando tu portal…</p>}>
      <ClientPortal {...props} />
    </Suspense>
  );
}

async function ClientPortal(props: PageProps<"/portal">) {
  await io();
  const { supabase, profile } = await requireClient();
  const firstName = profile.name.trim().split(/\s+/)[0];
  const { data: client, error } = await supabase
    .from("clients")
    .select("id, name, email, phone, address, status, agenda_enabled")
    .maybeSingle();
  const params = await props.searchParams;

  return (
    <main className="client-shell">
      <header className="client-header">
        <div>
          <p className="eyebrow">PORTAL DE CLIENTE</p>
          <h1>{firstName ? `Hola, ${firstName}` : "Hola"}</h1>
          <span className="role-badge">Familia J4C</span>
        </div>
        <form action={signOut}>
          <button className="button button-outline" type="submit">Cerrar sesión</button>
        </form>
      </header>
      {params.guardado === "1" && <p className="notice">Datos guardados.</p>}
      {params.error && <p className="notice notice-error">No se pudieron guardar los datos.</p>}
      {error && <p className="notice notice-error">No se pudo cargar tu ficha.</p>}
      {!error && !client && <p className="empty-state">Tu ficha de familia aún no está disponible. Contacta con Just4Cats para revisar la invitación.</p>}
      {client && (
        <form className="form-stack client-form" action={updateOwnContact}>
          <label htmlFor="name">Nombre</label>
          <input id="name" name="name" defaultValue={client.name} required />
          <label htmlFor="email">Correo</label>
          <input id="email" name="email" type="email" defaultValue={client.email ?? ""} />
          <label htmlFor="phone">Teléfono</label>
          <input id="phone" name="phone" defaultValue={client.phone ?? ""} />
          <label htmlFor="address">Dirección</label>
          <input id="address" name="address" defaultValue={client.address} />
          <button className="button button-primary" type="submit">Guardar datos</button>
        </form>
      )}
    </main>
  );
}
