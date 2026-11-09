## MC Athletic Performance

Aplicación web para que un entrenador personal haga seguimiento a sus clientes: medidas antropométricas con foto, rutinas asignadas y registro de cargas/repeticiones. Mobile-first, interfaz en español.

Ver el plan de ejecución de la Fase 1 y la auditoría de la interfaz base en `docs/`.

### Stack

- Next.js (App Router) + TypeScript estricto
- Tailwind CSS
- Supabase (Auth, Postgres, Storage) vía `@supabase/ssr`
- Zod para validación
- Vercel para despliegue

> Nota: esta versión de Next.js renombró `middleware.ts` a `proxy.ts` (ver
> `node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md`).
> El refresco de sesión de Supabase vive en `proxy.ts`, no en `middleware.ts`.

### Requisitos

- Node.js 20+
- pnpm (`corepack enable` si no lo tienes)
- Un proyecto de Supabase (URL, anon key y service role key)

### Arrancar en local

1. Instala dependencias:

   ```bash
   pnpm install
   ```

2. Copia las variables de entorno y complétalas con los datos de tu proyecto de Supabase (Settings → API):

   ```bash
   cp .env.example .env.local
   ```

   ```
   NEXT_PUBLIC_SUPABASE_URL=
   NEXT_PUBLIC_SUPABASE_ANON_KEY=
   SUPABASE_SERVICE_ROLE_KEY=
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

   `SUPABASE_SERVICE_ROLE_KEY` es secreta: solo se usa en `lib/supabase/admin.ts` (código de servidor) y nunca debe llegar al navegador.

3. Levanta el servidor de desarrollo:

   ```bash
   pnpm dev
   ```

   Abre [http://localhost:3000](http://localhost:3000).

### Scripts

| Script              | Qué hace                               |
| ------------------- | -------------------------------------- |
| `pnpm dev`          | Servidor de desarrollo                 |
| `pnpm build`        | Build de producción                    |
| `pnpm start`        | Sirve el build de producción           |
| `pnpm lint`         | ESLint                                 |
| `pnpm format`       | Formatea el repo con Prettier          |
| `pnpm format:check` | Verifica formato sin escribir archivos |

### Despliegue

Pensado para Vercel: conecta el repositorio y carga las mismas variables de entorno de `.env.example` (con los valores reales de producción) en la configuración del proyecto.
