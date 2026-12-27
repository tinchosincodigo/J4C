import { Suspense } from "react";
import { io } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { inviteClient } from "@/app/admin/actions";

export default function ClientsPage(props: PageProps<"/admin/clientes">) {
  return <Suspense fallback={<p role="status">Cargando clientes…</p>}><Clients {...props} /></Suspense>;
}

async function Clients(props: PageProps<"/admin/clientes">) {
  await io();
  const { supabase } = await requireAdmin();
  const params = await props.searchParams;
  const { data: clients, error } = await supabase
    .from("clients")
    .select("id, name, email, phone, address, status, agenda_enabled")
    .order("name", { ascending: true });

  return (
    <main>
      <p className="eyebrow">DIRECTORIO</p>
      <h1>Clientes</h1>
      {params.invitacion === "1" && <p className="notice">Invitación enviada.</p>}
      {params.error && <p className="notice notice-error" role="alert">No se pudo enviar la invitación. Comprueba el estado antes de intentarlo de nuevo.</p>}
      {error && <p className="notice notice-error" role="alert">No se pudo cargar el directorio.</p>}
      {!error && clients?.length === 0 && <p className="empty-state">Aún no hay clientes creados.</p>}
      <div className="client-list">
        {clients?.map((client) => (
          <article className="client-card" key={client.id}>
            <h2>{client.name}</h2>
            {client.email && <p>{client.email}</p>}
            {client.phone && <p>{client.phone}</p>}
            <div className="client-meta">
              <span>{client.status}</span>
              <span>{client.agenda_enabled ? "Agenda activa" : "Agenda inactiva"}</span>
            </div>
            {client.status !== "active" && (
              <form action={inviteClient} className="invite-form">
                <input type="hidden" name="clientId" value={client.id} />
                <button className="button button-outline" type="submit">
                  {client.status === "invited" ? "Reenviar invitación" : "Enviar invitación"}
                </button>
              </form>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
