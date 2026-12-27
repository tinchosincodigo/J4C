import Link from "next/link";
import { Suspense } from "react";
import { io } from "next/cache";
import { requireAdmin } from "@/lib/auth";

export default function AdminTodayPage() {
  return <Suspense fallback={<p role="status">Cargando panel…</p>}><AdminToday /></Suspense>;
}

async function AdminToday() {
  await io();
  const { supabase, profile } = await requireAdmin();
  const firstName = profile.name.trim().split(/\s+/)[0];
  const today = new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Madrid",
  }).format(new Date());
  const [{ count: activeClients, error: clientsError }, { count: pendingRequests, error: requestsError }] =
    await Promise.all([
      supabase.from("clients").select("id", { count: "exact", head: true }).eq("status", "active"),
      supabase.from("contact_requests").select("id", { count: "exact", head: true }).eq("status", "new"),
    ]);

  return (
    <main>
      <header className="admin-page-header">
        <div>
          <p className="eyebrow">PANEL · HOY</p>
          <h1>{firstName ? `Hola, ${firstName}` : "Hola"}</h1>
          <p className="dashboard-date">{today}</p>
        </div>
        <span className="role-badge">Administración</span>
      </header>

      {(clientsError || requestsError) && (
        <p className="notice notice-error" role="alert">No se pudieron cargar todas las cifras del panel.</p>
      )}

      <section className="today-panel" aria-labelledby="today-title">
        <div className="dashboard-section-heading">
          <div>
            <p className="eyebrow">AGENDA</p>
            <h2 id="today-title">Hoy</h2>
          </div>
          <span className="status">Visitas</span>
        </div>
        <p className="empty-state">
          La agenda de visitas estará disponible al completar la fase de visitas. Mientras tanto, puedes revisar las solicitudes y familias.
        </p>
      </section>

      <section className="dashboard-metrics" aria-label="Resumen de administración">
        <Link className="dashboard-metric" href="/admin/solicitudes">
          <span>Solicitudes nuevas</span>
          <strong>{requestsError ? "—" : pendingRequests ?? 0}</strong>
          <small>Revisar bandeja</small>
        </Link>
        <Link className="dashboard-metric" href="/admin/clientes">
          <span>Familias activas</span>
          <strong>{clientsError ? "—" : activeClients ?? 0}</strong>
          <small>Ver directorio</small>
        </Link>
        <article className="dashboard-metric metric-muted">
          <span>Visitas e informes</span>
          <strong>En preparación</strong>
          <small>Se habilitarán en la siguiente fase.</small>
        </article>
        <article className="dashboard-metric metric-muted">
          <span>Gatos y pautas</span>
          <strong>En preparación</strong>
          <small>La ficha felina se está incorporando.</small>
        </article>
      </section>

      <section className="attention-panel" aria-labelledby="attention-title">
        <div className="dashboard-section-heading">
          <div>
            <p className="eyebrow">SIGUIENTE ACCIÓN</p>
            <h2 id="attention-title">Requiere atención</h2>
          </div>
        </div>
        <div className="admin-grid">
          <Link className="admin-stat" href="/admin/solicitudes">
            <span>Solicitudes</span>
            <strong>Revisar y aprobar</strong>
          </Link>
          <Link className="admin-stat" href="/admin/clientes">
            <span>Familias</span>
            <strong>Ver fichas e invitaciones</strong>
          </Link>
        </div>
      </section>
    </main>
  );
}
