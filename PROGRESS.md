# Estado de implementación

## Fase actual

Fase 1: base, autenticación, permisos, solicitudes y clientes.

## Decisiones confirmadas

- La web pública existente permanece en React/Vite.
- El portal privado se construye por separado en `apps/portal` con Next.js, TypeScript y Tailwind.
- Supabase es el backend; no se guarda ninguna clave de servicio en el navegador.
- No hay registro público: el acceso se inicia por invitación.
- Los datos de desarrollo deben ser ficticios.

## Progreso

- [x] Aplicación Next.js independiente creada.
- [x] Dependencias SSR de Supabase añadidas.
- [x] Login, recuperación y rutas protegidas de administradora implementadas.
- [x] Invitación por Edge Function, callback de alta y restablecimiento de contraseña implementados.
- [x] Migración inicial aplicada desde cero en Supabase local.
- [x] Aprobación duplicada probada: una solicitud crea una sola ficha.
- [x] RLS probada con dos clientes ficticios: cada cliente solo ve su propia ficha.
- [x] API probada: el cliente no puede cambiar rol ni agenda ni leer fichas ajenas.
- [x] Pantallas mínimas de solicitudes, clientes y portal propio creadas.
- [x] Formulario público conectado y probado con Supabase local.
- [x] Administrador local de prueba y flujo de invitación y recuperación comprobados con Mailpit.
- [ ] Verificación con proyecto Supabase remoto y datos de invitación reales.
- [ ] Configuración y verificación del formulario, las plantillas y las invitaciones en un proyecto remoto aprobado.

## Comprobaciones locales realizadas

- `npm run build` de la web Vite: pasa.
- `npm run build` del portal Next.js: pasa.
- Migración `20261226000100_phase1_base.sql`: aplica en `supabase db reset` local.
- Prueba RLS: cliente B obtiene cero fichas ajenas; cliente A obtiene su propia ficha.
- Prueba idempotente: dos aprobaciones devuelven el mismo UUID y dejan un solo cliente.

## Pendiente para la verificación integrada

Configurar proyectos Supabase separados para desarrollo y producción, rellenar las variables locales desde `.env.example`, crear el usuario administrador, aplicar migraciones y ejecutar las pruebas de aislamiento con datos ficticios en remoto. No usar datos reales durante desarrollo.