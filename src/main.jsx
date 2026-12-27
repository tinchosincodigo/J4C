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
  ShieldCheck,
  MapPin,
  ChevronDown,
  Check,
} from "lucide-react";
import "./style.css";

const hasPhoto = (file) => __PHOTO_FILES__.includes(file);
const portalHref =
  import.meta.env.VITE_FAMILIA_J4C_URL || "http://localhost:3000/login";
const JUST4CATS_MAP_CONFIG = {
  image: "/images/mapa-zonas-just4cats.webp",
  baseRadius: "18%",
};
const servicePhotos = {
  Catsitting: "visita.jpg",
  "Enfermería felina": "cuidados.jpg",
  Gatificación: "recursos.jpg",
  Talleres: "recursos.jpg",
};
function SupportPhoto({ file }) {
  return hasPhoto(file) && <img className="support-photo" src={`/assets/${file}`} loading="lazy" alt="" />;
}

const wa = (
  text = "Cuéntame qué necesitas",
) => `https://wa.me/34603156758?text=${encodeURIComponent(text)}`;
function WhatsAppMark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path
        fill="currentColor"
        d="M16.04 3.2A12.7 12.7 0 0 0 5.12 22.38L3.4 28.7l6.47-1.7A12.7 12.7 0 1 0 16.04 3.2Zm0 23.07c-1.98 0-3.92-.53-5.62-1.54l-.4-.24-3.84 1.01 1.03-3.74-.26-.4A10.34 10.34 0 1 1 16.04 26.27Zm5.68-7.75c-.31-.16-1.83-.9-2.11-1-.29-.1-.5-.16-.7.16-.21.31-.8 1-.98 1.2-.18.21-.36.24-.67.08-.31-.15-1.3-.48-2.47-1.52-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.64.14-.14.31-.36.46-.54.15-.18.21-.31.31-.52.1-.2.05-.38-.03-.54-.08-.15-.7-1.68-.96-2.3-.25-.6-.5-.52-.7-.53h-.6c-.2 0-.54.08-.82.39-.28.3-1.08 1.06-1.08 2.58s1.1 3 1.25 3.2c.16.21 2.16 3.3 5.23 4.63.73.32 1.3.51 1.75.65.74.23 1.41.2 1.94.12.59-.09 1.83-.75 2.09-1.48.26-.72.26-1.34.18-1.47-.08-.13-.28-.2-.59-.36Z"
      />
    </svg>
  );
}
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
  children = "Cuéntame qué necesitas",
  text = "Cuéntame qué necesitas",
  className = "",
}) {
  return (
    <a
      className={`whatsapp-button ${className}`}
      href={wa(text)}
      target="_blank"
      rel="noreferrer"
      aria-label={`${children} por WhatsApp`}
    >
      <span className="whatsapp-icon"><WhatsAppMark /></span>
      <span className="whatsapp-label">{children}</span>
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
            Zonas y desplazamiento
          </Link>
          <NavLink to="/guias" onClick={() => setOpen(false)}>
            Guías
          </NavLink>
          <Link to="/#sussy" onClick={() => setOpen(false)}>
            Sobre Sussy
          </Link>
          <a className="family-link" href={portalHref} onClick={() => setOpen(false)}>
            Familia J4C
          </a>
          {location.pathname !== "/" && (
            <WhatsAppButton text="Cuéntame qué necesitas" />
          )}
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
          <a href={portalHref}>Familia J4C</a>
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
function ServiceCard({
  title,
  description,
  items = [],
  tag,
  waText,
  showWhatsApp = true,
  linkHref,
  linkLabel = "Conocer el servicio",
}) {
  return (
    <article className="service-card">
      <SupportPhoto file={servicePhotos[title]} />
      <span className="eyebrow">{tag}</span>
      <h3>{title}</h3>
      <p>{description}</p>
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
      {linkHref ? (
        <Link className="text-link service-link" to={linkHref}>
          {linkLabel} <ArrowUpRight size={16} />
        </Link>
      ) : showWhatsApp ? (
        <WhatsAppButton text={waText || "Cuéntame qué necesitas"} />
      ) : null}
    </article>
  );
}
const faqs = [
  [
    "¿Por qué no ofrecéis hotel o guardería?",
    "Porque para la mayoría de los gatos quedarse en su territorio, con sus olores y rutinas, reduce el estrés. Por eso cuidamos de tu gato en casa; no ofrecemos alojamiento.",
  ],
  [
    "¿Cómo se organizan los cuidados si tengo varios gatos?",
    "La previsita permite conocer a cada gato y acordar una rutina adaptada al hogar y a sus necesidades.",
  ],
  [
    "¿Qué ocurre si necesito orientación urgente?",
    "Puedo ofrecer orientación y apoyo según disponibilidad. El diagnóstico y las urgencias clínicas corresponden exclusivamente a profesionales veterinarios colegiados.",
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
  const [hasMapImage, setHasMapImage] = useState(true);
  const data = [
    [
      "Zona 1 · Base",
      "Centro de Barcelona (Eixample, Gràcia y alrededores) y L'Hospitalet limítrofe. La movilidad prioritaria es en bicicleta.",
      "Hola, ¿puedes confirmar si mi ubicación en la Zona 1 está dentro de la cobertura? Cuéntame qué necesitas.",
    ],
    [
      "Zona 2",
      "Otras zonas de Barcelona, L'Hospitalet y Esplugues.",
      "Hola, ¿puedes confirmar si mi ubicación en la Zona 2 está dentro de la cobertura? Cuéntame qué necesitas.",
    ],
    [
      "Zona 3 · El Prat de Llobregat",
      "Solo días laborables y una visita diaria, sujeto al horario clínico.",
      "Hola, ¿puedes confirmar disponibilidad en El Prat de Llobregat? Cuéntame qué necesitas.",
    ],
    [
      "Zona 4 · Área metropolitana",
      "Resto del área metropolitana de Barcelona. Disponibilidad a consultar según la ubicación.",
      "Hola, estoy en el área metropolitana (Zona 4). ¿Puedes confirmar disponibilidad? Cuéntame qué necesitas.",
    ],
  ];
  const fallbackMap = (
    <svg className="zone-map-fallback" viewBox="0 0 1200 420" role="img" aria-label="Mapa esquemático de cobertura aproximada en Barcelona">
      <rect width="1200" height="420" fill="#d9e3dc" />
      <path className="map-water" d="M0 315c180-54 305 28 478-21s288-40 422 4 200 17 300-14v136H0Z" />
      <g className="map-streets">
        <path d="M-25 34 426 424M91-30 531 430M290-30 697 430M518-25 875 430M750-20 1085 425M1014-20 1234 231M-20 138l1234 55M-10 257l1219-40M130-15l-62 455M1010-15l-83 450" />
        <path d="M-15 93 1210 323M-20 370l1220-250M180-10l270 440M630-10l250 440" />
      </g>
      <circle className="map-base-area" cx="594" cy="184" r="92" />
      <text x="600" y="185" textAnchor="middle">Cobertura base aproximada</text>
      <text className="map-label" x="146" y="104">Barcelona</text>
      <text className="map-label" x="935" y="337">L'Hospitalet</text>
      <text className="map-label" x="1045" y="110">Esplugues</text>
      <text className="map-label" x="230" y="359">El Prat de Llobregat</text>
    </svg>
  );
  return (
    <div className="zone-box">
      <div
        className={`zone-map ${hasMapImage ? "has-map-image" : ""}`}
        style={{ "--base-radius": JUST4CATS_MAP_CONFIG.baseRadius }}
      >
        {hasMapImage && (
          <img
            src={JUST4CATS_MAP_CONFIG.image}
            alt=""
            className="zone-map-image"
            onError={() => setHasMapImage(false)}
          />
        )}
        {!hasMapImage && fallbackMap}
        <div className="zone-map-radius" aria-hidden="true" />
        <div className="zone-map-overlay" aria-hidden="true" />
      </div>
      <div className="zone-tabs" role="tablist" aria-label="Selecciona una zona">
        {data.map((d, i) => (
          <button
            key={d[0]}
            role="tab"
            aria-selected={zone === i}
            aria-controls="zone-description"
            onClick={() => setZone(i)}
          >
            Zona {i + 1}
          </button>
        ))}
      </div>
      <div className="zone-content" id="zone-description" role="tabpanel">
        <MapPin />
        <div>
          <h3>{data[zone][0]}</h3>
          <p>{data[zone][1]}</p>
        </div>
      </div>
      <p className="muted">
        ¿No tienes claro si llego a tu barrio? Escríbeme y consultamos disponibilidad.
      </p>
      <WhatsAppButton text={data[zone][2]}>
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
    </div>
  );
}

function ContactRequestSection() {
  const [status, setStatus] = useState("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function submitRequest(event) {
      event.preventDefault();
      setStatus("loading");
      setErrorMessage("");

      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
      if (!supabaseUrl || !anonKey) {
        setStatus("error");
        setErrorMessage("El formulario no está configurado. Escríbeme por WhatsApp para contactar.");
        return;
      }

      const form = event.currentTarget;
      const values = new FormData(form);
      const payload = {
        name: values.get("name"),
        email: values.get("email"),
        phone: values.get("phone"),
        service: values.get("service"),
        subject: values.get("subject"),
        message: values.get("message"),
        privacyConsent: values.get("privacyConsent") === "on",
        privacyPolicyVersion: "2026-12-27",
        website: values.get("website"),
      };

      try {
        const response = await fetch(`${supabaseUrl.replace(/\/$/, "")}/functions/v1/submit-request`, {
          method: "POST",
          headers: {
            apikey: anonKey,
            authorization: `Bearer ${anonKey}`,
            "content-type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          if (response.status === 429) {
            throw new Error("Has enviado varias solicitudes. Prueba de nuevo más tarde.");
          }
          throw new Error("No se pudo enviar el mensaje. Inténtalo de nuevo o contacta por WhatsApp.");
        }

        form.reset();
        setStatus("success");
      } catch (error) {
        setStatus("error");
        setErrorMessage(
          error instanceof Error
            ? error.message
            : "No se pudo enviar el mensaje. Inténtalo de nuevo o contacta por WhatsApp.",
        );
      }
  }

  function focusFirstField() {
      const field = document.getElementById("contact-name");
      field?.scrollIntoView({ behavior: "smooth", block: "center" });
      field?.focus({ preventScroll: true });
  }

  return (
      <section className="wrap inquiry-section" id="solicitud">
        <div className="inquiry-intro">
          <span className="eyebrow">EMPEZAMOS CON CALMA</span>
          <h2>Empieza a organizar el cuidado de tu gato</h2>
          <p>
            Enfermería ATV y catsitting a domicilio, siguiendo la pauta veterinaria
            escrita cuando corresponde. El cuidado se realiza en casa; no ofrecemos alojamiento.
          </p>
          <div className="inquiry-actions">
            <button className="button button-primary" type="button" onClick={focusFirstField}>
              Solicitar previsita
            </button>
            <a className="button button-secondary" href={portalHref}>
              Acceder a Familia J4C
            </a>
          </div>
          <p className="invite-note">
            Las cuentas del portal se activan únicamente tras aprobación e invitación por email.
          </p>
        </div>
        <div className="inquiry-form-panel">
          <span className="eyebrow">CONTACTO</span>
          <h2>Cuéntame qué necesitas</h2>
          <p>Enviar esta solicitud no crea una cuenta ni da acceso al portal.</p>
          {status === "success" && (
            <p className="form-feedback success" role="status">
              Hemos recibido tu solicitud. Te responderé para revisar los siguientes pasos.
            </p>
          )}
          {status === "error" && (
            <p className="form-feedback error" role="alert">{errorMessage}</p>
          )}
          <form className="contact-form" onSubmit={submitRequest}>
            <label>
              Nombre
              <input id="contact-name" name="name" autoComplete="name" required maxLength={120} />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required maxLength={254} />
            </label>
            <label>
              Teléfono
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                pattern="[0-9+().\\s-]{6,40}"
                title="Puedes usar un número español o internacional."
                maxLength={40}
              />
            </label>
            <label>
              Servicio principal o zona
              <select name="service" required defaultValue="">
                <option value="" disabled>Elige una opción</option>
                <option>Catsitting</option>
                <option>Enfermería felina</option>
                <option>Final de vida</option>
                <option>Emergencia</option>
                <option>Gatificación</option>
                <option>Talleres</option>
                <option>Zona y desplazamiento</option>
              </select>
            </label>
            <label className="form-full">
              Asunto
              <input name="subject" required minLength={2} maxLength={120} />
            </label>
            <label className="form-full">
              Mensaje
              <textarea name="message" rows={4} required maxLength={3000} />
            </label>
            <label className="honeypot" aria-hidden="true">
              Dejar vacío
              <input name="website" tabIndex={-1} autoComplete="off" />
            </label>
            <label className="consent-row form-full">
              <input type="checkbox" name="privacyConsent" required />
              <span>
                Consiento el tratamiento de mis datos para gestionar esta solicitud y he leído la{" "}
                <Link to="/privacidad">información de privacidad</Link>.
              </span>
            </label>
            <button className="button button-primary form-full" type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Enviando…" : "Enviar mensaje"}
            </button>
            <p className="form-full privacy-note">
              No envíes información clínica sensible por este formulario. Los textos legales deben revisarse antes de publicar.
            </p>
          </form>
        </div>
      </section>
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
            <strong>Ver catsitting <ArrowUpRight /></strong>
          </Link>
          <Link to="/servicios#enfermeria" className="access-card">
            <span>02</span>
            <h3>Necesita cuidados</h3>
            <p>Enfermería, curas y medicación pautada.</p>
            <strong>Ver enfermería felina <ArrowUpRight /></strong>
          </Link>
          <Link to="/servicios#gatificacion" className="access-card">
            <span>03</span>
            <h3>Quiero aprender o mejorar su espacio</h3>
            <p>Valoración de gatificación y talleres.</p>
            <strong>Ver servicios <ArrowUpRight /></strong>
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
              <h3>Previsita</h3>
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
                Acordamos el plan de cuidados y recibes un reporte con fotos y
                vídeos durante el servicio.
              </p>
            </article>
          </div>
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
          <h2>Servicios</h2>
          <p>Cuidados y acompañamiento adaptados a cada gato y familia.</p>
        </div>
        <div className="service-grid home-service-grid">
          <ServiceCard
            tag="EN TU AUSENCIA"
            title="Catsitting"
            description="Visita de 45 minutos en su propio hogar."
            items={[
              "Comida, agua, arenero y compañía felina",
              "Fotos y vídeos en el reporte diario",
              "Sin recargo por gato adicional en visita estándar",
            ]}
            waText="Cuéntame qué necesitas para organizar catsitting en mi zona."
            showWhatsApp={false}
          />
          <ServiceCard
            tag="CUIDADO CLÍNICO"
            title="Enfermería felina"
            description="Seguimiento y cuidados según pauta veterinaria."
            items={[
              "Constantes y observación",
              "Curas y fluidoterapia según pauta escrita",
              "Medicación según indicación veterinaria",
            ]}
            waText="Cuéntame qué necesitas para los cuidados de tu gato."
            showWhatsApp={false}
          />
          <ServiceCard
            tag="ORIENTACIÓN Y APOYO"
            title="Emergencias"
            description="Orientación y apoyo urgente según disponibilidad y el protocolo acordado."
            items={[
              "El diagnóstico y las urgencias clínicas corresponden exclusivamente a profesionales veterinarios colegiados",
            ]}
            showWhatsApp={false}
          />
          <ServiceCard
            tag="ACOMPAÑAMIENTO RESPETUOSO"
            title="Final de vida"
            description="Apoyo sereno a la familia y coordinación con profesionales veterinarios."
            items={[
              "Acompañamiento práctico y emocional",
              "Coordinación según las necesidades de cada familia",
            ]}
            showWhatsApp={false}
            linkHref="/final-de-vida"
            linkLabel="Acompañamiento al final de vida"
          />
        </div>
      </section>
      <section className="zones-section" id="zonas">
        <div className="wrap">
          <div className="section-heading">
            <span className="eyebrow">COBERTURA LOCAL</span>
            <h2>Zonas y desplazamiento</h2>
            <p>
              Cobertura organizada en cuatro zonas; priorizamos la movilidad en bicicleta.
            </p>
          </div>
          <ZoneSelector />
        </div>
      </section>
      <section className="wrap guide-preview">
        <div className="section-heading">
          <span className="eyebrow">RECURSOS FELINOS</span>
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
      <ContactRequestSection />
      <WhatsAppButton
        className="whatsapp-floating"
        text="Cuéntame qué necesitas"
      />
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
      <section className="service-grid">
        <div id="catsitting">
          <ServiceCard
            tag="EN TU AUSENCIA"
            title="Catsitting"
            description="45 minutos de compañía y cuidado en casa."
            items={[
              "Comida, agua, arenero y compañía felina",
              "Fotos y vídeos durante el servicio",
              "Rutina adaptada a cada familia",
            ]}
            waText="Cuéntame qué necesitas para organizar catsitting en mi zona."
          />
        </div>
        <div id="enfermeria">
          <ServiceCard
            tag="PAUTA VETERINARIA"
            title="Enfermería felina"
            description="Cuidados bajo pauta veterinaria escrita."
            items={[
              "Constantes y observación",
              "Curas y medicación indicada por el equipo veterinario",
              "Seguimiento de pautas escritas",
            ]}
            waText="Cuéntame qué cuidados necesita tu gato."
          />
        </div>
        <div id="emergencias">
          <ServiceCard
            tag="ORIENTACIÓN Y APOYO"
            title="Emergencias"
            description="Orientación y apoyo urgente según disponibilidad y el protocolo acordado."
            items={[
              "El diagnóstico y las urgencias clínicas corresponden exclusivamente a profesionales veterinarios colegiados",
            ]}
            waText="Cuéntame qué necesitas; si es una urgencia clínica, contacta con tu centro veterinario."
          />
        </div>
        <div id="final-de-vida">
          <ServiceCard
            tag="ACOMPAÑAMIENTO RESPETUOSO"
            title="Final de vida"
            description="Acompañamiento práctico y sereno para la familia, coordinado con profesionales veterinarios."
            items={[
              "Apoyo en la organización de los cuidados",
              "La atención clínica corresponde a profesionales veterinarios colegiados",
            ]}
            linkHref="/final-de-vida"
            linkLabel="Conocer el acompañamiento"
            showWhatsApp={false}
          />
        </div>
      </section>
      <section className="service-detail" id="gatificacion">
        <span className="eyebrow">ENTORNO FELINO</span>
        <h2>Gatificación</h2>
        <div className="service-grid">
          <ServiceCard
            tag="ESPACIO Y BIENESTAR"
            title="Gatificación"
            description="Ideas y cambios prácticos para enriquecer el entorno y las rutinas de tu gato."
            items={[
              "Observación de necesidades y recursos",
              "Propuestas adaptadas al hogar",
              "Coordinación con profesionales colaboradores si hace falta",
            ]}
            waText="Cuéntame qué necesitas para mejorar el entorno de tu gato."
          />
        </div>
      </section>
      <section className="service-detail" id="talleres">
        <span className="eyebrow">APRENDIZAJE</span>
        <h2>Talleres</h2>
        <div className="service-grid">
          <ServiceCard
            tag="RECURSOS PARA FAMILIAS"
            title="Talleres"
            description="Espacios de aprendizaje sobre convivencia, bienestar y cuidados felinos."
            items={[
              "Contenidos adaptados a las preguntas de cada familia",
              "Recomendaciones basadas en el bienestar felino",
            ]}
            waText="Cuéntame qué necesitas saber sobre los talleres."
          />
        </div>
      </section>
      <div className="previsit-block">
        <span className="eyebrow">ANTES DE EMPEZAR</span>
        <h2>Previsita</h2>
        <p>
          Conocemos al gato, recogemos llaves, hacemos una anamnesis clínica
          breve, revisamos recursos y acordamos protocolo de urgencias. Reserva
          confirmada tras valorar conjuntamente las necesidades del servicio.
        </p>
        <p>La atención no sustituye el diagnóstico ni la atención veterinaria.</p>
      </div>
      <div className="zones-section">
        <h2>Zonas y desplazamiento</h2>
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
          <WhatsAppButton text="Cuéntame qué necesitas para acompañar a tu gato en esta etapa." />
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
      <WhatsAppButton text="Cuéntame qué necesitas" />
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
      <WhatsAppButton text="Cuéntame qué necesitas para organizar un servicio felino en Barcelona." />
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
function Privacy() {
  return (
    <main className="wrap subpage privacy-page">
      <span className="eyebrow">INFORMACIÓN SOBRE DATOS</span>
      <h1>Privacidad</h1>
      <p className="lead">
        Los datos del formulario se utilizan para responder a tu consulta y valorar la solicitud de servicio.
      </p>
      <h2>Qué datos se solicitan</h2>
      <p>Nombre, correo electrónico, teléfono opcional, servicio de interés y el mensaje que decidas enviar.</p>
      <h2>Finalidad y base del tratamiento</h2>
      <p>Gestionar la solicitud y contactar contigo. El envío del formulario requiere tu consentimiento.</p>
      <h2>Derechos y consultas</h2>
      <p>
        Puedes solicitar acceso, rectificación o supresión de tus datos escribiendo al contacto de Just4Cats.
        No incluyas información clínica sensible en el formulario público.
      </p>
      <p className="legal-note">
        Esta página es un borrador informativo. Antes de publicar el formulario en producción hay que confirmar
        la identidad y datos de contacto del responsable, los proveedores, los plazos de conservación y revisar
        el texto con asesoría especializada en protección de datos.
      </p>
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
        <Route path="/privacidad" element={<Privacy />} />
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
