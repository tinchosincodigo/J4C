import { Suspense } from "react";
import { io } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { approveRequest, discardRequest } from "@/app/admin/actions";

export default function RequestsPage(props: PageProps<"/admin/solicitudes">) {
  return <Suspense fallback={<p role="status">Cargando solicitudes…</p>}><Requests {...props} /></Suspense>;
}

async function Requests(props: PageProps<"/admin/solicitudes">) {
  await io();
  const { supabase } = await requireAdmin();
  const params = await props.searchParams;
  const { data: requests, error } = await supabase
    .from("contact_requests")
    .select("id, name, email, phone, message, status, channel, created_at")
    .order("created_at", { ascending: false });

  return (
    <main>
      <p className="eyebrow">BANDEJA</p>
      <h1>Solicitudes</h1>
      {params.aprobada === "1" && <p className="notice">Solicitud aprobada y ficha creada.</p>}
      {params.descartada === "1" && <p className="notice">Solicitud descartada.</p>}
      {params.error && <p className="notice notice-error" role="alert">No se pudo completar la acción.</p>}
      {error && <p className="notice notice-error" role="alert">No se pudo cargar la bandeja.</p>}
      {!error && requests?.length === 0 && <p className="empty-state">No hay solicitudes pendientes.</p>}
      <div className="request-list">
        {requests?.map((request) => (
          <article className="request-card" key={request.id}>
            <header>
              <div>
                <span className="eyebrow">{request.channel}</span>
                <h2>{request.name}</h2>
              </div>
              <span className="status">{request.status}</span>
            </header>
            {request.email && <p>{request.email}</p>}
            {request.phone && <p>{request.phone}</p>}
            {request.message && <p className="request-message">{request.message}</p>}
            {request.status === "new" && (
              <div className="request-actions">
                <form action={approveRequest}>
                  <input type="hidden" name="requestId" value={request.id} />
                  <button className="button button-primary" type="submit">Aprobar</button>
                </form>
                <form action={discardRequest}>
                  <input type="hidden" name="requestId" value={request.id} />
                  <button className="button button-outline" type="submit">Descartar</button>
                </form>
              </div>
            )}
          </article>
        ))}
      </div>
    </main>
  );
}
