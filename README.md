# J4C

## Fotografías de la web

Coloca las fotografías autorizadas en `public/assets/` antes de ejecutar `npm run build` (o reinicia `npm run dev`):

| Archivo | Uso |
| --- | --- |
| `hero-gatos.jpg` | Dos gatos en un hogar gatificado y luminoso de Barcelona |
| `sussy-atv.jpg` | Retrato real de Sussy con un gato |
| `visita.jpg` | Catsitting y seguimiento en casa |
| `cuidados.jpg` | Enfermería felina |
| `recursos.jpg` | Preparación de recursos y gatificación |

La web solo muestra las fotografías presentes al arrancar o compilar, sin solicitar archivos inexistentes. Comprueba los encuadres en móvil y escritorio antes de publicar.

## Portal privado

El portal Next.js está separado en `apps/portal`. Para ejecutarlo:

```bash
cd apps/portal
cp ../../.env.example .env.local
npm run dev
```

Completa las variables públicas de Supabase. Las claves de servicio no deben estar en este proyecto ni en el navegador.

El backend local está en `supabase/`. Para iniciarlo:

```bash
npx supabase start
npx supabase db reset
```

La migración inicial activa RLS desde el primer arranque y contiene perfiles, solicitudes, clientes, datos privados, etiquetas, servicios y checklist básico. Las tablas de visitas e informes pertenecen a fases posteriores.

## Por qué hay dos aplicaciones

- `src/` + Vite (`npm run dev` / `npm run build`) es la web pública Just4Cats: servicios, guías, zonas, contacto y enlaces.
- `apps/portal/` es Next.js: login, invitaciones, panel de Sussy y portal privado del cliente. Está separado para mantener seguro el servidor y usar SSR con Supabase.

Se mantienen separadas para no migrar a ciegas la web pública. Ambas pueden compartir el mismo dominio mediante subdominios o despliegues separados.

## Prueba local de la fase 1

1. Arranca Docker y ejecuta `npx supabase start`.
2. Ejecuta `npx supabase db reset` para aplicar la migración con datos vacíos.
3. Arranca el portal:

```bash
cd apps/portal
cp ../../.env.example .env.local
npm run dev
```

4. Arranca la web pública en otra terminal:

```bash
npm run dev
```

5. Abre `http://localhost:3000/login` para el portal y `http://localhost:5173` para la web pública.
6. Crea identidades ficticias solo en el proyecto local y comprueba:
   - Aprobar una solicitud dos veces devuelve el mismo cliente y no duplica.
   - Un cliente no puede cambiar `role` ni `agenda_enabled` mediante PATCH a la API.
   - Un cliente solo puede leer su propia ficha.
   - La función limitada permite cambiar nombre, email, teléfono y dirección propios.
   - El enlace de invitación abre el callback y permite crear/restablecer contraseña.

Resultado esperado de seguridad:

- Cambio directo de `profiles.role`: `403 42501`.
- Cambio directo de `agenda_enabled`: cero filas modificadas.
- Ficha ajena: lista vacía.
- Ficha propia: una fila.
- Invitación vencida: reenviable desde la ficha de cliente.

No hagas pruebas con usuarios reales ni envíes invitaciones reales hasta conectar un proyecto remoto aprobado.