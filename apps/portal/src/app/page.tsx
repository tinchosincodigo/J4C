import Link from "next/link";

export default function Home() {
  return (
    <main className="portal-welcome">
      <section>
        <p className="eyebrow">ÁREA PRIVADA</p>
        <h1>Just4Cats</h1>
        <p>Acceso para administración y familias invitadas.</p>
        <Link className="button button-primary" href="/login">
          Iniciar sesión
        </Link>
      </section>
    </main>
  );
}
