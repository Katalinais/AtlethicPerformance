# Auditoría de la interfaz base — Bloque 1

> Hecho antes de conectar datos reales. Objetivo: entender qué hay, qué se reutiliza tal cual,
> qué hay que adaptar y qué se queda fuera del alcance de la Fase 1.

## Pantallas existentes

| Ruta                                 | Qué hace hoy                                                                                                                                                                                               | Para la Fase 1                                                                                                                               |
| ------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `app/page.tsx` (`/`)                 | Login decorativo: formulario con valores precargados, `<form action="/inicio">` (un GET, no autentica nada) y un enlace "Entrar como entrenador" que salta directo a `/entrenador` sin ninguna validación. | Se reemplaza por completo en el **Bloque 3** por el flujo real de Supabase Auth (correo + Google).                                           |
| `(user)/inicio`                      | Home del cliente: rutina activa, última medición, reto activo. Lee todo de `lib/mock-data.ts` / `StoreProvider`.                                                                                           | Reutilizar el layout visual; conectar a datos reales en el **Bloque 7**. Quitar o condicionar el bloque de "Reto activo" (fuera de alcance). |
| `(user)/rutina`                      | Ejercicios de la rutina activa del usuario, con el peso ajustado si existe.                                                                                                                                | Reutilizar. Bloque 7.                                                                                                                        |
| `(user)/entrenar`                    | Registro de series (reps/carga) por ejercicio, guardado solo en memoria (`StoreProvider.sets`). Pantalla final con historial.                                                                              | Reutilizar la UI; pasar a Server Action + `workout_logs`/`workout_log_sets` en el Bloque 7.                                                  |
| `(user)/medidas`                     | Histórico y comparación "antes/ahora" de medidas, con fotos simuladas (`Photo`).                                                                                                                           | Reutilizar. Bloque 6: conectar a `measurements` + URLs firmadas del bucket `body-photos`.                                                    |
| `(user)/medidas/nueva`               | Formulario de medidas + foto. La foto solo se previsualiza con `URL.createObjectURL`; **no se sube a ningún lado**.                                                                                        | Reutilizar formulario; Bloque 6 agrega compresión en el navegador y subida real a Storage.                                                   |
| `(user)/calendario`                  | Calendario semanal de sesiones agendadas (`sessions` en mock-data).                                                                                                                                        | **Fuera de alcance de la Fase 1** (calendario). Ver sección siguiente.                                                                       |
| `(user)/retos`                       | Reto semanal + ranking entre atletas.                                                                                                                                                                      | **Fuera de alcance de la Fase 1** (retos semanales).                                                                                         |
| `(trainer)/entrenador`               | Lista de clientes con búsqueda, rutina asignada y progreso.                                                                                                                                                | Reutilizar. Bloque 7: datos reales + última medida/entreno.                                                                                  |
| `(trainer)/entrenador/agenda`        | Agenda semanal por hora para agendar atletas.                                                                                                                                                              | **Fuera de alcance de la Fase 1** (calendario).                                                                                              |
| `(trainer)/entrenador/asignar`       | Asignar una rutina existente a un cliente.                                                                                                                                                                 | Reutilizar. Bloque 7: `routine_assignments`.                                                                                                 |
| `(trainer)/entrenador/rutinas/nueva` | Crear una rutina con ejercicios (series, reps, carga).                                                                                                                                                     | Reutilizar. Bloque 7: `routines` + `routine_exercises`.                                                                                      |
| `(trainer)/entrenador/usuarios/[id]` | Ficha del cliente: perfil, medidas, rutina asignada y **ajuste de carga por atleta y ejercicio** (independiente de la carga base de la rutina).                                                            | Reutilizar la ficha. El ajuste de carga individual no tiene tabla en el esquema del Bloque 2 (ver "Qué no encaja" abajo).                    |

## Componentes reutilizables

- **`components/ui.tsx`**: `Logo`, `Card`, `Button`, `Field`, `Progress`, `PageHeader`, `Avatar`, `Photo`, `Sparkline`, `Stat`, `Tag`. Sistema visual completo y usable tal cual en todos los bloques siguientes.
- **`components/nav.tsx`**: `AppShell` + `userItems`/`trainerItems`. Reutilizable, pero los arreglos de items incluyen enlaces a `/calendario`, `/retos` y `/entrenador/agenda` (fuera de alcance) que hay que quitar o marcar "Próximamente".
- **`components/store.tsx`** (`StoreProvider`/`useStore`): todo el estado de la app (medidas, rutinas, usuarios, sesiones, cargas ajustadas, series) vive en memoria de React y se pierde al recargar. Es el mecanismo central que las pantallas usan hoy en vez de datos reales. Se debe ir retirando pantalla por pantalla a medida que cada bloque conecta Supabase; no se reutiliza como fuente de datos definitiva.

## Qué falta (no existe nada hoy)

- Autenticación real (Supabase Auth, correo + Google OAuth, confirmación de correo, recuperación de contraseña).
- Esquema de base de datos, RLS, bucket de Storage y tipos generados.
- Server Components por defecto y Server Actions validadas con Zod — toda la interfaz actual es `"use client"` y lee de `lib/mock-data.ts`.
- Roles (`client`/`trainer`/`admin`), protección de rutas, pantalla de bienvenida y consentimientos (Ley 1581).
- Subida real de fotos (hoy solo hay vista previa local) y URLs firmadas.
- Páginas legales (`/legal/privacidad`, `/legal/terminos`), manifest PWA, página 404/error, revisión de accesibilidad.

## Qué no encaja con el plan

- **`/calendario`, `/entrenador/agenda` y `/retos`** implementan funcionalidades explícitamente fuera de alcance (calendario, retos semanales). Quedan en el código pero se ocultan detrás de un flag o se marcan "Próximamente" antes de conectar datos reales (se resuelve en el Bloque 5, junto con la protección de rutas).
- **Ajuste de carga por atleta** (`useStore().loads`, usado en `/entrenar` y en la ficha del cliente): el esquema del Bloque 2 solo tiene `target_load_kg` a nivel de `routine_exercises` (compartido por todos los asignados a esa rutina), no por atleta individual. Si se quiere conservar esta función en la Fase 1 hay que decidirlo con el equipo antes del Bloque 7: o se descarta para esta fase, o se amplía el esquema (una tabla de overrides por `user_id` + `routine_exercise_id`).
- El login actual (`app/page.tsx`) tiene un atajo "Entrar como entrenador" sin ninguna autenticación — se elimina en el Bloque 3.

## Dependencias

**Ya instaladas (create-next-app inicial):** `next@16.3.6`, `react@19.2.8`, `react-dom@19.2.8`; dev: `@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint@9`, `eslint-config-next@16.3.6`, `tailwindcss@4`, `typescript@5`.

**Agregadas en este bloque:** `@supabase/supabase-js`, `@supabase/ssr`, `zod`, `server-only`; dev: `prettier`.

## Notas de configuración

- **TypeScript estricto**: ya estaba activo (`strict: true` en `tsconfig.json`); no fue necesario ningún cambio.
- **ESLint**: ya configurado con `eslint-config-next` (core-web-vitals + typescript); corre limpio (`pnpm lint`).
- **Prettier**: no existía. Se agregaron `.prettierrc.json`, `.prettierignore` y los scripts `pnpm format` / `pnpm format:check`.
- **`middleware.ts` → `proxy.ts`**: en la versión de Next.js instalada (16.3.6) el archivo `middleware.ts` está deprecado y renombrado a `proxy.ts` (export `proxy`, no `middleware`); ver `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`. Donde el plan de Fase 1 dice "middleware", en este repo se implementa en `proxy.ts`. Por ahora solo refresca la sesión de Supabase; la protección de rutas se agrega en el Bloque 5.
