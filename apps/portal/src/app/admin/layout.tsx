import Link from "next/link";
import { signOut } from "@/app/login/actions";
import { requireAdmin } from "@/lib/auth";

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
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
