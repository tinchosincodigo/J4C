import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
} from "react-router-dom";
import {
  Menu,
  X,
  ArrowUpRight,
  Heart,
  ShieldCheck,
  MapPin,
  MessageCircle,
  ChevronDown,
  Check,
} from "lucide-react";
import "./style.css";

const hasPhoto = (file) => __PHOTO_FILES__.includes(file);
const servicePhotos = {
  Catsitting: "visita.jpg",
  "Enfermería felina": "cuidados.jpg",
  "Gatificación y talleres": "recursos.jpg",
};
function SupportPhoto({ file }) {
  return hasPhoto(file) && <img className="support-photo" src={`/assets/${file}`} loading="lazy" alt="" />;
}

const wa = (
  text = "Hola Sussy, me gustaría consultar disponibilidad para mi gato en Barcelona.",
) => `https://wa.me/34603156758?text=${encodeURIComponent(text)}`;
function Mark({ inverse = false }) {
  return (
    <Link
      className={`brand ${inverse ? "inverse" : ""}`}
      to="/"
      aria-label="Just4Cats, inicio"
    >
      <span>Just</span>
      <svg
        className="pawmark"
        viewBox="0 0 40 36"
        role="img"
        aria-label="huella"
      >
        <ellipse cx="20" cy="23" rx="10" ry="8" />
        <ellipse cx="7" cy="12" rx="4" ry="5" />
        <ellipse cx="16" cy="6" rx="4" ry="5" />
        <ellipse cx="25" cy="6" rx="4" ry="5" />
        <ellipse cx="34" cy="12" rx="4" ry="5" />
      </svg>
      <span>Cats</span>
    </Link>
  );
}
function WhatsAppButton({
  children = "Escríbeme por WhatsApp",
  text,
  outline = false,
}) {
  return (
    <a
      className={`button ${outline ? "button-outline" : ""}`}
      href={wa(text)}
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={18} />
      {children}
      <ArrowUpRight size={17} />
    </a>
  );
}
function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    if (location.hash === "#zonas" || location.hash === "#sussy") {
      document
        .querySelector(location.hash)
        ?.scrollIntoView({ behavior: "auto" });
    } else if (location.pathname !== "/" && !location.hash) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  }, [location]);
  return (
    <header className="navbar">
      <div className="nav-inner">
        <Mark />
        <button
          className="mobile-toggle"
          aria-label="Abrir menú"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          className={open ? "nav-links open" : "nav-links"}
          aria-label="Navegación principal"
        >
          <NavLink to="/servicios" onClick={() => setOpen(false)}>
            Servicios
          </NavLink>
          <Link to="/#zonas" onClick={() => setOpen(false)}>
            Zonas y tarifas
          </Link>
          <NavLink to="/guias" onClick={() => setOpen(false)}>
            Guías
          </NavLink>
          <Link to="/#sussy" onClick={() => setOpen(false)}>
            Sobre Sussy
          </Link>
          <NavLink to="/final-de-vida" onClick={() => setOpen(false)}>
            Final de vida
          </NavLink>
          <WhatsAppButton text="Hola Sussy, quiero reservar un servicio para mi gato en Barcelona.">
            Reservar por WhatsApp
          </WhatsAppButton>
        </nav>
      </div>
    </header>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <Mark inverse />
          <p>Cuidados felinos a domicilio, con respeto, criterio y cariño.</p>
          <span className="eyebrow">BARCELONA · just4cats.bcn</span>
        </div>
        <div>
          <strong>Explora</strong>
          <Link to="/servicios">Servicios</Link>
          <Link to="/guias">Guías felinas</Link>
          <Link to="/final-de-vida">Acompañamiento al final de vida</Link>
        </div>
        <div>
          <strong>Contacto</strong>
          <a href="https://wa.me/34603156758">WhatsApp · 603 156 758</a>
          <a href="https://instagram.com/just4cats.bcn">
            Instagram · @just4cats.bcn
          </a>
          <Link to="/contacto">Contacto</Link>
          <Link to="/links">Enlaces</Link>
        </div>
      </div>
      <div className="wrap footnote">
        © {new Date().getFullYear()} Just4Cats · La enfermería ATV se realiza
        siguiendo pautas veterinarias escritas y no sustituye la atención
        veterinaria.
      </div>
    </footer>
  );
}
function ServiceCard({ title, price, description, items = [], tag, waText }) {
  return (
    <article className="service-card">
      <SupportPhoto file={servicePhotos[title]} />
      <span className="eyebrow">{tag}</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="price">
        Desde <strong>{price}</strong>
      </div>
      <details>
        <summary>
          Ver qué incluye <ChevronDown size={17} />
        </summary>
        <ul>
          {items.map((x) => (
            <li key={x}>
              <Check size={16} />
              {x}
            </li>
          ))}
        </ul>
      </details>
      <WhatsAppButton
        text={
          waText ||
          `Hola Sussy, quisiera información sobre ${title.toLowerCase()} en Barcelona.`
        }
      >
        Consultar servicio
      </WhatsAppButton>
    </article>
  );
}
const faqs = [
  [
    "¿Por qué no ofrecéis hotel o guardería?",
    "Porque para la mayoría de los gatos quedarse en su territorio, con sus olores y rutinas, reduce el estrés. Por eso cuidamos de tu gato en casa; no ofrecemos alojamiento.",
  ],
  [
    "¿Cobráis más si tengo varios gatos?",
    "No hay recargo por gato adicional en una visita estándar de 45 minutos: el tiempo se reparte entre los gatos de la casa. Solo se presupuesta aparte si hay medicación compleja para varios gatos o hace falta ampliar la visita.",
  ],
  [
    "¿Qué incluye la previsita de 18 €?",
    "Recogida de llaves, anamnesis clínica breve, revisión de recursos y conversación sobre el protocolo de urgencias. Nos ayuda a conocer al gato y dejarlo todo preparado.",
  ],
  [
    "¿Qué ocurre en urgencias o festivos?",
    "Acordamos el protocolo en la previsita. Los festivos señalados y las necesidades especiales se consultan y presupuestan antes de confirmar la reserva.",
  ],
  [
    "¿Qué significa el límite de 72 horas?",
    "La Ley 7/2023 establece obligaciones de supervisión y cuidado. Organizamos las visitas para que tu gato no quede sin supervisión más allá de los límites aplicables; consúltanos si tu viaje se alarga.",
  ],
  [
    "¿La enfermería sustituye al veterinario?",
    "No. La atención ATV se realiza siguiendo pautas veterinarias escritas y no sustituye el diagnóstico, la prescripción ni la atención de una veterinaria colegiada.",
  ],
];
function FaqAccordion() {
  return (
    <div className="faq-list">
      {faqs.map(([q, a]) => (
        <details key={q}>
          <summary>
            {q}
            <ChevronDown size={18} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
function ZoneSelector() {
  const [zone, setZone] = useState(0);
  let data = [
    [
      "Zona 1 · Barcelona directa",
      "Sin suplemento",
      "Eixample, Gràcia, Sants, Les Corts y barrios del eje desde Plaça d’Espanya. Cobertura principal en bicicleta; incluye L’Hospitalet limítrofe.",
    ],
    [
      "Zona 2 · Radio ampliado",
      "+2 a +5 € por visita",
      "Extremos de Barcelona, L’Hospitalet más alejado y Esplugues. El suplemento depende de la distancia.",
    ],
    [
      "Zona 3 · El Prat",
      "Sin suplemento condicionado",
      "De lunes a viernes, máximo una visita al día y sujeto al horario de clínica.",
    ],
    [
      "Zona 4 · Final de vida",
      "Presupuesto personalizado",
      "Barcelona y área metropolitana, según disponibilidad y coordinación necesaria.",
    ],
  ];
  return (
    <div className="zone-box">
      <div className="zone-tabs" role="tablist">
        {data.map((d, i) => (
          <button
            key={d[0]}
            role="tab"
            aria-selected={zone === i}
            onClick={() => setZone(i)}
          >
            Zona {i + 1}
          </button>
        ))}
      </div>
      <div className="zone-content">
        <MapPin />
        <div>
          <h3>{data[zone][0]}</h3>
          <span className="zone-price">{data[zone][1]}</span>
          <p>{data[zone][2]}</p>
        </div>
      </div>
      <p className="muted">
        ¿Tu barrio queda fuera del radio habitual de bicicleta? Escríbeme y
        consultamos disponibilidad.
      </p>
      <WhatsAppButton text="Hola Sussy, ¿tienes disponibilidad para catsitting en [barrio] para [fecha]?">
        Consultar mi zona
      </WhatsAppButton>
    </div>
  );
}
const checklistItems = [
  "Deja suficiente comida y agua fresca",
  "Prepara arena limpia y localiza el arenero",
  "Guarda el contacto de tu clínica veterinaria",
  "Deja transportín accesible y protocolo de urgencia",
  "Comparte rutinas, escondites y señales de bienestar",
  "Confirma llaves, fechas y persona de contacto",
];
function InteractiveChecklist() {
  const [checked, setChecked] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("j4c-trip") || "{}");
    } catch {
      return {};
    }
  });
  const toggle = (i) =>
    setChecked((c) => {
      let n = { ...c, [i]: !c[i] };
      localStorage.setItem("j4c-trip", JSON.stringify(n));
      return n;
    });
  const summary = checklistItems
    .map((x, i) => `${checked[i] ? "☑" : "☐"} ${x}`)
    .join("\n");
  return (
    <div className="checklist">
      {checklistItems.map((x, i) => (
        <label key={x} className="check-row">
          <input
            type="checkbox"
            checked={!!checked[i]}
            onChange={() => toggle(i)}
          />
          <span>{x}</span>
        </label>
      ))}
      <WhatsAppButton
        text={`Hola Sussy, estoy preparando un viaje. Mi checklist:\n${summary}\n¿Podemos hablar de catsitting?`}
      >
        Compartir y consultar por WhatsApp
      </WhatsAppButton>
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="hero wrap">
        <div className="hero-copy">
          <span className="eyebrow">
            ENFERMERÍA FELINA A DOMICILIO · BARCELONA
          </span>
          <h1>
            Cuidados felinos respetuosos, <em>en su propio hogar.</em>
          </h1>
          <p className="lead">
            Atención ATV especializada para gatos tímidos, senior o en
            tratamiento. Sin estrés de transportín ni jaulas, con reporte diario
            de fotos y vídeos.
          </p>
          <div className="social-proof">
            <span className="stars">★★★★★</span>
            <a
              href="https://maps.app.goo.gl/kFYnk7RBJPqJs8aE7"
              target="_blank"
              rel="noreferrer"
            >
              <b>5,0 · +40 opiniones en Google</b>
            </a>
            <span>Atención personal de Sussy Valenzuela, ATV</span>
          </div>
          <WhatsAppButton text="Hola Sussy, necesito información sobre tus servicios de enfermería felina o catsitting en Barcelona.">
            Cuéntame qué necesitas
          </WhatsAppButton>
        </div>
        {hasPhoto("hero-gatos.jpg") && (
          <div className="hero-art">
            <img className="cover-img" src="/assets/hero-gatos.jpg" fetchpriority="high" alt="Gatos disfrutando de un entorno gatificado en un hogar luminoso de Barcelona" />
            <span className="photo-caption">Entorno gatificado y seguro · Barcelona</span>
          </div>
        )}
      </section>
      <section className="wrap access-section">
        <div className="section-heading">
          <span className="eyebrow">¿QUÉ TE TRAE POR AQUÍ?</span>
          <h2>Empezamos por lo que necesitas</h2>
        </div>
        <div className="access-grid">
          <Link to="/servicios#catsitting" className="access-card">
            <span>01</span>
            <h3>Me voy de viaje</h3>
            <p>Catsitting profesional y visitas en casa.</p>
            <strong>
              Desde 25 € <ArrowUpRight />
            </strong>
          </Link>
          <Link to="/servicios#enfermeria" className="access-card">
            <span>02</span>
            <h3>Necesita cuidados</h3>
            <p>Enfermería, curas y medicación pautada.</p>
            <strong>
              Desde 25 € <ArrowUpRight />
            </strong>
          </Link>
          <Link to="/servicios#gatificacion" className="access-card">
            <span>03</span>
            <h3>Quiero aprender o mejorar su espacio</h3>
            <p>Valoración de gatificación y talleres.</p>
            <strong>
              30 €/h <ArrowUpRight />
            </strong>
          </Link>
        </div>
      </section>
      <section className="how-section">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow">SENCILLO Y TRANSPARENTE</span>
            <h2>Cómo funciona</h2>
          </div>
          <div className="steps">
            <article>
              <span>1</span>
              <h3>Hablamos por WhatsApp</h3>
              <p>Me cuentas qué necesita tu gato, las fechas y el barrio.</p>
            </article>
            <article>
              <span>2</span>
              <SupportPhoto file="recursos.jpg" />
              <h3>Previsita · 18 €</h3>
              <p>
                Recogida de llaves, anamnesis breve, revisión de recursos y
                protocolo de urgencias.
              </p>
            </article>
            <article>
              <span>3</span>
              <SupportPhoto file="visita.jpg" />
              <h3>Reserva y seguimiento</h3>
              <p>
                Confirmas con el 50 % y recibes un reporte diario con fotos y
                vídeos.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="wrap editorial">
        <div className="editorial-icon">
          <Heart size={37} />
        </div>
        <div>
          <span className="eyebrow">SU BIENESTAR, PRIMERO</span>
          <h2>¿Buscas hotel o guardería felina?</h2>
          <p>
            No ofrecemos alojamiento: los gatos suelen sentirse más seguros en
            su territorio y mantener sus rutinas. Voy a tu casa para que pueda
            descansar en sus espacios familiares, sin traslados ni jaulas. Y
            para que quede claro:{" "}
            <strong>
              el servicio es exclusivamente felino, 0 % tareas domésticas.
            </strong>
          </p>
          <Link className="text-link" to="/servicios">
            Conoce cómo cuidamos en casa <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
      <section className="clinical-section">
        <div className="wrap clinical-grid">
          <div>
            <span className="eyebrow">
              EXPERIENCIA ATV · PAUTAS VETERINARIAS
            </span>
            <h2>
              Especialista en gatos que no se dejan tocar o empiezan tratamiento
            </h2>
            <p>
              Trabajo con paciencia y manejo respetuoso, especialmente con gatos
              tímidos, desconfiados o senior. Puedo acompañar tratamientos
              pautados como insulina para diabetes, PIF, fluidoterapia
              subcutánea y curas.
            </p>
            <p className="legal-note">
              <ShieldCheck size={20} /> La enfermería ATV se realiza bajo
              prescripción veterinaria escrita. No sustituye la valoración ni la
              atención de tu veterinaria.
            </p>
          </div>
          <div className="clinical-list">
            <span>Diabetes e insulina</span>
            <span>PIF y tratamientos largos</span>
            <span>Fluidoterapia subcutánea</span>
            <span>Curas y seguimiento</span>
            <span>Adaptación respetuosa</span>
          </div>
        </div>
      </section>
      <section className="wrap services-section">
        <div className="section-heading">
          <span className="eyebrow">CUIDADOS A MEDIDA</span>
          <h2>Servicios y tarifas orientativas</h2>
          <p>
            Precios de entrada transparentes; concretamos el servicio tras
            conocer las necesidades de tu gato.
          </p>
        </div>
        <div className="service-grid">
          <ServiceCard
            tag="EN TU AUSENCIA"
            title="Catsitting"
            price="25 €"
            description="Visita de 45 minutos en su propio hogar."
            items={[
              "Comida, agua, arenero y compañía felina",
              "Fotos y vídeos en el reporte diario",
              "Sin recargo por gato adicional en visita estándar",
            ]}
            waText="Hola Sussy, necesito catsitting en [barrio] para [fecha]."
          />
          <ServiceCard
            tag="CUIDADO CLÍNICO"
            title="Enfermería felina"
            price="25 €"
            description="Seguimiento y cuidados según pauta veterinaria."
            items={[
              "Constantes y observación: desde 25 €",
              "Curas o fluidoterapia: 25–30 €",
              "Material fungible aparte; suplementos de 2–5 € en medicación compleja o manejo difícil",
            ]}
            waText="Hola Sussy, necesito consultar enfermería felina para mi gato en [barrio]."
          />
          <ServiceCard
            tag="ENTORNO Y APRENDIZAJE"
            title="Gatificación y talleres"
            price="30 €/h"
            description="Valoración inicial para enriquecer su espacio y sus rutinas."
            items={[
              "Primera hora de valoración: 30 €",
              "Diseño de propuestas adaptadas al hogar",
              "Montaje coordinado con profesional colaborador",
            ]}
            waText="Hola Sussy, quisiera información sobre gatificación o talleres."
          />
        </div>
        <p className="muted fineprint">
          Dos visitas al día de catsitting: 38 €. Packs de PIF y tratamientos
          largos, presupuesto cerrado. En temporada alta o festivos señalados
          pueden aplicarse condiciones especiales; política de cancelación y
          condiciones se informan antes de reservar.
        </p>
      </section>
      <section className="zones-section" id="zonas">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow">COBERTURA LOCAL</span>
            <h2>Zonas y desplazamientos</h2>
            <p>
              Barcelona y alrededores, con una cobertura organizada por
              distancia.
            </p>
          </div>
          <ZoneSelector />
        </div>
      </section>
      <section className="wrap guide-preview">
        <div className="section-heading">
          <span className="eyebrow">RECURSOS GRATUITOS</span>
          <h2>Preparar también es cuidar</h2>
          <p>
            Ideas sencillas para que los cambios de rutina sean más tranquilos.
          </p>
        </div>
        <div className="guide-grid">
          <Link to="/guias">
            <span>GUÍA PRÁCTICA</span>
            <h3>Checklist para un viaje tranquilo</h3>
            <p>Repasa lo esencial antes de salir.</p>
          </Link>
          <Link to="/guias">
            <span>DESCARGABLE</span>
            <h3>Botiquín felino básico</h3>
            <p>Qué conviene tener localizado en casa.</p>
          </Link>
          <Link to="/guias">
            <span>BIENESTAR</span>
            <h3>Cuando el transportín cuesta</h3>
            <p>Primeros pasos de habituación amable.</p>
          </Link>
        </div>
        <Link to="/guias" className="text-link">
          Ver todas las guías <ArrowUpRight size={17} />
        </Link>
      </section>
      <section className="check-section">
        <div className="wrap check-layout">
          <div>
            <span className="eyebrow">HERRAMIENTA GRATUITA</span>
            <h2>Checklist pre-viaje interactivo</h2>
            <p>
              Marca lo que ya tienes preparado; se guarda en este dispositivo.
              Al final puedes compartir el resumen conmigo.
            </p>
          </div>
          <InteractiveChecklist />
        </div>
      </section>
      <section className="about-section" id="sussy">
        <div className="wrap about-grid">
          {hasPhoto("sussy-atv.jpg") && (
            <figure className="portrait">
              <img className="cover-img" src="/assets/sussy-atv.jpg" loading="lazy" alt="Sussy acariciando a un gato en casa" />
              <figcaption className="photo-caption">Sussy Valenzuela, Auxiliar Técnico Veterinario (ATV)</figcaption>
            </figure>
          )}
          <div>
            <span className="eyebrow">HOLA, SOY SUSSY</span>
            <h2>Cuidados con criterio y mucha observación</h2>
            <p>
              Soy Sussy Valenzuela, Auxiliar Técnico Veterinario (ATV), y
              acompaño a familias y gatos en Barcelona con cuidados a domicilio.
              Me importa respetar el ritmo de cada gato y comunicarte cómo ha
              ido cada visita.
            </p>
            <p>
              También puedes encontrarme en el directorio de Terapia de Gatos.
            </p>
            <a
              className="text-link"
              href="https://terapiadegatos.com/"
              target="_blank"
              rel="noreferrer"
            >
              Directorio Terapia de Gatos <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap reviews-section">
        <div className="section-heading">
          <span className="eyebrow">PRUEBA SOCIAL · OPINIONES REALES</span>
          <h2>Lo que dicen las familias en Google</h2>
          <p>Reseñas en Google Maps (5,0 ★ · +40 opiniones).</p>
        </div>
        <div className="review-grid">
          {[
            [
              "Sussy es maravillosa. Cuidó de mi gato durante un viaje largo y no pude estar más tranquila. Me mandaba vídeos y fotos todos los días, se nota que entiende muchísimo a los gatos y respeta sus tiempos. Súper profesional, puntual y cariñosa. Repetiremos sin duda.",
              "Marta S.", "MS",
              "https://www.google.com/maps/reviews/@41.392668,2.140189,909m/data=!3m2!1e3!4b1!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2w5UlVXWjZPV0p3TlVWV1l6RmxTVW81V21SaWQzYxAB!2m1!1s0x0:0xcf2d1fc90303248b?hl=es-419&entry=ttu",
            ],
            [
              "Excelente servicio de enfermería felina. Mi gata necesita medicación diaria y Sussy se encargó de todo de manera impecable y sin estresarla. Como ATV tiene un criterio veterinario estupendo y una paciencia infinita. Total confianza.",
              "Carlos M.", "CM",
              "https://www.google.com/maps/reviews/@41.392668,2.140189,909m/data=!3m2!1e3!4b1!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT20xU1F6SlpTMFozTFVNd2NIcFBYMk5UWVVsMVgwRRAB!2m1!1s0x0:0xcf2d1fc90303248b?hl=es-419&entry=ttu",
            ],
            [
              "Un acierto total encontrar a Just4Cats. Sussy nos ayudó con la pauta de tratamiento y se ganó enseguida a nuestro gato, que suele ser muy desconfiado con desconocidos. Los reportes diarios detallados dan una paz mental increíble.",
              "Andrea G.", "AG",
              "https://www.google.com/maps/reviews/@41.392668,2.140189,909m/data=!3m2!1e3!4b1!4m6!14m5!1m4!2m3!1sCi9DQUlRQUNvZENodHljRjlvT2xnNVgwOVpjRGhCZG1WVlptZE9SRUp2VERBeFIyYxAB!2m1!1s0x0:0xcf2d1fc90303248b?hl=es-419&entry=ttu",
            ],
          ].map(([text, name, initials, url]) => (
            <article className="review-card" key={url}>
              <header className="review-byline">
                <span className="avatar" aria-hidden="true">{initials}</span>
                <div><strong>{name}</strong><small>Hace unos meses</small></div>
                <img src="/assets/google-g.png" width="20" height="20" alt="Google" />
              </header>
              <span className="stars" role="img" aria-label="5 de 5 estrellas">★★★★★</span>
              <blockquote>{text}</blockquote>
              <a className="review-source" href={url} target="_blank" rel="noreferrer">
                Ver reseña original en Google Maps <ArrowUpRight size={15} />
              </a>
            </article>
          ))}
        </div>
        <div className="reviews-action">
          <img src="/assets/google-g.png" width="26" height="26" alt="" />
          <div><span className="stars" aria-hidden="true">★★★★★</span><strong>Calificación de 5,0 en Google Maps</strong></div>
          <a
            className="button"
            href="https://maps.app.goo.gl/kFYnk7RBJPqJs8aE7"
            target="_blank"
            rel="noreferrer"
          >
            Ver todas las reseñas en Google <ArrowUpRight size={16} />
          </a>
        </div>
      </section>
      <section className="wrap faq-section">
        <div className="section-heading">
          <span className="eyebrow">CLARO DESDE EL PRINCIPIO</span>
          <h2>Preguntas frecuentes</h2>
        </div>
        <FaqAccordion />
      </section>
      <section className="wrap cta-band">
        <div>
          <span className="eyebrow">¿LO VEMOS JUNTAS?</span>
          <h2>Cuéntame qué necesita tu gato</h2>
          <p>Hablamos de fechas, barrio y cuidados para valorar si encaja.</p>
        </div>
        <WhatsAppButton text="Hola Sussy, quiero consultar disponibilidad para mi gato en Barcelona.">
          Consultar por WhatsApp
        </WhatsAppButton>
      </section>
    </>
  );
}

function Services() {
  return (
    <main className="wrap subpage">
      <span className="eyebrow">CUIDADO FELINO EN BARCELONA</span>
      <h1>Servicios pensados para su bienestar</h1>
      <p className="lead">
        Visitas profesionales en casa, adaptadas a sus rutinas y a sus
        necesidades reales.
      </p>
      <div className="service-grid">
        <div id="catsitting">
          <ServiceCard
            tag="EN TU AUSENCIA"
            title="Catsitting"
            price="25 €"
            description="45 minutos de compañía y cuidado en casa."
            items={[
              "Una visita al día: 25 €",
              "Dos visitas al día: 38 €",
              "Sin recargo por gato adicional en visita estándar",
            ]}
            waText="Hola Sussy, necesito catsitting en [barrio] para [fecha]."
          />
        </div>
        <div id="enfermeria">
          <ServiceCard
            tag="PAUTA VETERINARIA"
            title="Enfermería felina"
            price="25 €"
            description="Cuidados bajo pauta veterinaria escrita."
            items={[
              "Constantes y observación",
              "Curas y fluidoterapia subcutánea: 25–30 €",
              "Inyectables y medicación según valoración; material fungible aparte",
            ]}
            waText="Hola Sussy, necesito consultar enfermería felina en [barrio]."
          />
        </div>
        <div id="gatificacion">
          <ServiceCard
            tag="ENTORNO"
            title="Gatificación y talleres"
            price="30 €/h"
            description="Valoración inicial del espacio y propuestas prácticas."
            items={[
              "Primera hora de valoración: 30 €",
              "Diseño adaptado a tu hogar",
              "Montaje con profesional colaborador",
            ]}
            waText="Hola Sussy, quisiera información sobre gatificación o talleres."
          />
        </div>
      </div>
      <div className="previsit-block">
        <span className="eyebrow">ANTES DE EMPEZAR</span>
        <h2>Previsita · 18 €</h2>
        <p>
          Conocemos al gato, recogemos llaves, hacemos una anamnesis clínica
          breve, revisamos recursos y acordamos protocolo de urgencias. Reserva
          confirmada con el 50 %.
        </p>
        <p>
          Los tratamientos complejos, varios gatos medicados y el tiempo
          adicional se presupuestan aparte. La atención no sustituye al
          veterinario.
        </p>
      </div>
      <div className="zones-section">
        <h2>Consulta tu zona</h2>
        <ZoneSelector />
      </div>
    </main>
  );
}
function Guides() {
  return (
    <main className="wrap subpage">
      <span className="eyebrow">GUÍAS Y RECURSOS</span>
      <h1>Pequeñas ayudas para cuidar mejor</h1>
      <p className="lead">
        Información práctica para preparar cambios y acompañar a tu gato con
        calma.
      </p>
      <div className="guide-grid guide-large">
        {[
          [
            "Checklist de viaje tranquilo",
            "Una lista sencilla para dejar las rutinas y la información importante preparadas.",
          ],
          [
            "Botiquín felino básico",
            "Qué tener localizado y qué consultar siempre con tu clínica veterinaria.",
          ],
          [
            "Un gato que no tolera el transportín",
            "Empieza poco a poco: convierte el transportín en un objeto familiar, sin forzar.",
          ],
          [
            "Primeros pasos con insulina o PIF",
            "Organización de cuidados pautados, registro y comunicación con tu equipo veterinario.",
          ],
        ].map(([a, b]) => (
          <article key={a}>
            <span>GUÍA FELINA</span>
            <h2>{a}</h2>
            <p>{b}</p>
            <a href="#checklist" className="text-link">
              Ver recurso <ArrowUpRight size={16} />
            </a>
          </article>
        ))}
      </div>
      <div id="checklist" className="check-section">
        <h2>Tu checklist pre-viaje</h2>
        <InteractiveChecklist />
      </div>
    </main>
  );
}
function EndOfLife() {
  return (
    <main className="end-life">
      <div className="wrap subpage">
        <span className="eyebrow">ACOMPAÑAMIENTO RESPETUOSO</span>
        <h1>Estar cerca, también en los momentos difíciles</h1>
        <p className="lead">
          Acompañamiento sereno para ti y para tu gato, con información clara y
          coordinación profesional.
        </p>
        <div className="end-copy">
          <p>
            Cuando llega el final de vida, cada familia necesita un espacio
            distinto. Puedo ayudarte a organizar los cuidados, escuchar tus
            dudas y acompañarte durante el proceso con respeto y sin prisas.
          </p>
          <h2>Coordinación con profesionales</h2>
          <p>
            La eutanasia a domicilio la realiza una veterinaria colegiada. Si lo
            deseas, podemos coordinar la visita, la comunicación con el
            crematorio y los detalles prácticos para que el entorno sea lo más
            tranquilo posible.
          </p>
          <h2>Acompañamiento en el duelo</h2>
          <p>
            El vínculo con un gato es único. Ofrezco un espacio de escucha y
            orientación práctica antes y después de la despedida, respetando el
            tiempo y las decisiones de cada familia.
          </p>
          <p className="legal-note">
            <ShieldCheck size={20} /> El diagnóstico, las decisiones clínicas y
            la eutanasia corresponden exclusivamente a profesionales
            veterinarios colegiados.
          </p>
          <p>
            La atención se valora de forma individual y requiere{" "}
            <strong>presupuesto personalizado</strong>.
          </p>
          <WhatsAppButton text="Hola Sussy, necesito información sobre acompañamiento al final de vida para mi gato.">
            Hablar con Sussy
          </WhatsAppButton>
        </div>
      </div>
    </main>
  );
}
function Contact() {
  return (
    <main className="wrap subpage contact-page">
      <span className="eyebrow">CONTACTO</span>
      <h1>Hablemos de tu gato</h1>
      <p className="lead">
        Cuéntame el barrio, las fechas y qué cuidados necesita. Te responderé
        para valorar disponibilidad.
      </p>
      <WhatsAppButton text="Hola Sussy, necesito catsitting en [barrio] para [fecha].">
        Escribir por WhatsApp · 603 156 758
      </WhatsAppButton>
      <p>
        También puedes encontrar a Just4Cats en Instagram:{" "}
        <a href="https://instagram.com/just4cats.bcn">@just4cats.bcn</a>.
      </p>
      <div className="editorial">
        <div>
          <h2>Servicio en Barcelona y alrededores</h2>
          <p>
            La previsita permite conocer a tu gato, revisar sus recursos y dejar
            preparado el protocolo de urgencias. No se ofrece hotel ni
            guardería: las visitas se realizan en el hogar del gato.
          </p>
        </div>
      </div>
    </main>
  );
}
function Links() {
  return (
    <main className="links-page">
      <Mark />
      <span className="eyebrow">CUIDADOS FELINOS · BARCELONA</span>
      <h1>Just4Cats</h1>
      <p>Enfermería felina y catsitting a domicilio.</p>
      <WhatsAppButton text="Hola Sussy, quisiera solicitar presupuesto para un servicio felino en Barcelona.">
        Solicitar presupuesto por WhatsApp
      </WhatsAppButton>
      <a
        className="button button-outline"
        href="https://maps.app.goo.gl/kFYnk7RBJPqJs8aE7"
        target="_blank"
        rel="noreferrer"
      >
        Dejar tu reseña en Google <ArrowUpRight />
      </a>
      <Link className="button button-outline" to="/">
        Ir a la web principal <ArrowUpRight />
      </Link>
    </main>
  );
}
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/servicios" element={<Services />} />
        <Route path="/final-de-vida" element={<EndOfLife />} />
        <Route path="/guias" element={<Guides />} />
        <Route path="/contacto" element={<Contact />} />
        <Route path="/links" element={<Links />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
