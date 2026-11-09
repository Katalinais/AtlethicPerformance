import { createBrowserClient } from "@supabase/ssr";

// El genérico `Database` (generado con `supabase gen types`) se añade en el Bloque 2,
// una vez exista el esquema real en Supabase.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
  );
}
