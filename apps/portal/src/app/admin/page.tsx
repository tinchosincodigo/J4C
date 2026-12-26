import Link from "next/link";

export default function AdminTodayPage() {
  return (
    <main>
      <p className="eyebrow">PANEL DE CONTROL</p>
      <h1>Hoy</h1>
      <div className="admin-grid">
        <Link className="admin-stat" href="/admin/solicitudes">
          <span>Solicitudes</span>
          <strong>Gestionar</strong>
        </Link>
        <Link className="admin-stat" href="/admin/clientes">
          <span>Clientes</span>
          <strong>Ver fichas</strong>
        </Link>
      </div>
    </main>
  );
}
