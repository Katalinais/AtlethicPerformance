import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// Cliente para Server Components y Server Actions.
// `cookies()` es async en esta versión de Next.js; ver node_modules/next/dist/docs.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            for (const { name, value, options } of cookiesToSet) {
              cookieStore.set(name, value, options);
            }
          } catch {
            // `setAll` se llama desde un Server Component cuando se refresca la sesión.
            // Se puede ignorar si hay un proxy (proxy.ts) que también refresca la sesión.
          }
        },
      },
    },
  );
}
