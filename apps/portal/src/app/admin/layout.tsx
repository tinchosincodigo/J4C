import Link from "next/link";
import { Suspense } from "react";
import type { ReactNode } from "react";
import { connection } from "next/server";
import { signOut } from "@/app/login/actions";
import { requireAdmin } from "@/lib/auth";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <Suspense fallback={<main className="admin-content"><p role="status">Cargando administración…</p></main>}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}

async function AdminShell({ children }: { children: ReactNode }) {
  await connection();
  await requireAdmin();

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="wordmark" href="/admin">Just4Cats<span>·</span></Link>
        <nav aria-label="Administración">
          <Link href="/admin">Hoy</Link>
          <Link href="/admin/solicitudes">Solicitudes</Link>
          <Link href="/admin/clientes">Clientes</Link>
        </nav>
        <form action={signOut}>
          <button type="submit" className="button button-outline">Cerrar sesión</button>
        </form>
      </aside>
      <div className="admin-content">{children}</div>
    </div>
  );
}
