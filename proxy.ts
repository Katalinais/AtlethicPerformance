import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { disabledRoutes } from "@/lib/features";

// En esta versión de Next.js `middleware.ts` está deprecado y pasó a llamarse
// `proxy.ts` (ver node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md).
// Por ahora solo refresca la sesión de Supabase en cada request; la protección
// de rutas (sesión obligatoria, onboarding, roles) se agrega en el Bloque 5.
export async function proxy(request: NextRequest) {
  // Rutas apagadas por flag (lib/features.ts): se reescriben a una ruta inexistente → 404.
  const { pathname } = request.nextUrl;
  if (
    disabledRoutes.some((r) => pathname === r || pathname.startsWith(r + "/"))
  ) {
    return NextResponse.rewrite(new URL("/404", request.url));
  }

  // Sin credenciales de Supabase (antes del paso [MANUAL] del Bloque 1) no hay sesión
  // que refrescar: seguimos de largo en vez de tumbar cada request.
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value } of cookiesToSet) {
            request.cookies.set(name, value);
          }
          response = NextResponse.next({ request });
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
        },
      },
    },
  );

  // Refresca el token si venció; esto también actualiza las cookies de sesión.
  await supabase.auth.getUser();

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
