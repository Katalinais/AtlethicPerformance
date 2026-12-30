"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { disabledRoutes } from "@/lib/features";
import { Avatar, Logo } from "./ui";

// `profile`: en el celular va en el menú de perfil, no en la barra inferior.
type Item = { href: string; label: string; icon: ReactNode; profile?: boolean };

const ic = (d: string) => (
  <svg
    width="21"
    height="21"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d={d} />
  </svg>
);

export const userItems: Item[] = [
  {
    href: "/inicio",
    label: "Inicio",
    icon: ic("M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"),
  },
  {
    href: "/rutina",
    label: "Rutina",
    icon: ic("M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11"),
  },
  {
    href: "/medidas",
    label: "Medidas",
    icon: ic("M3 17l6-6 4 4 8-9M15 6h6v6"),
    profile: true,
  },
  {
    href: "/calendario",
    label: "Semana",
    icon: ic("M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"),
  },
  {
    href: "/retos",
    label: "Retos",
    icon: ic(
      "M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3",
    ),
  },
];

export const trainerItems: Item[] = [
  {
    href: "/entrenador",
    label: "Usuarios",
    icon: ic(
      "M16 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M9.5 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM21 20v-2a4 4 0 0 0-3-3.9M16 2.1a4 4 0 0 1 0 7.8",
    ),
  },
  {
    href: "/entrenador/agenda",
    label: "Agenda",
    icon: ic("M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"),
  },
  {
    href: "/entrenador/rutinas/nueva",
    label: "Crear",
    icon: ic("M12 5v14M5 12h14"),
  },
  { href: "/entrenador/asignar", label: "Asignar", icon: ic("M5 12l5 5L20 7") },
];

export function AppShell({
  items,
  children,
  account,
}: {
  items: Item[];
  children: ReactNode;
  account: { name: string; role: string };
}) {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const active = (h: string) =>
    h === "/entrenador"
      ? path === h || path.startsWith("/entrenador/usuarios")
      : path === h || path.startsWith(h + "/");
  const enabled = items.filter((i) => !disabledRoutes.includes(i.href));
  const tabs = enabled.filter((i) => !i.profile);
  const profileItems = enabled.filter((i) => i.profile);

  useEffect(() => {
    if (!menu) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menu]);

  return (
    <div className="mx-auto min-h-dvh max-w-md md:max-w-none md:pl-56">
      {/* Escritorio: menú lateral */}
      <aside className="fixed inset-y-0 left-0 hidden w-56 flex-col border-r border-line bg-ink-2 p-4 md:flex">
        <Link href={items[0].href} className="mb-8 flex items-center gap-3">
          <Logo size={30} />
        </Link>
        <nav className="space-y-0.5">
          {enabled.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className={`relative flex items-center gap-3 py-2.5 pl-4 pr-3 text-sm ${active(i.href) ? "font-semibold text-paper" : "text-muted hover:text-paper"}`}
            >
              {active(i.href) && (
                <span className="absolute left-0 top-1 h-6 w-[3px] bg-brand" />
              )}
              {i.icon}
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto flex items-center gap-2.5">
          <Avatar name={account.name} size={32} />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{account.name}</p>
            <Link href="/" className="text-xs text-muted hover:text-paper">
              Cerrar sesión
            </Link>
          </div>
        </div>
      </aside>

      {/* Móvil: encabezado con menú de perfil */}
      <div className="relative z-30 flex items-center justify-between px-4 pt-4 md:hidden">
        <Link href={items[0].href} className="flex items-center gap-2">
          <Logo size={24} />
        </Link>
        <button
          onClick={() => setMenu(!menu)}
          aria-label="Menú de perfil"
          aria-expanded={menu}
          aria-controls="menu-perfil"
          className={`p-0.5 ${menu || profileItems.some((i) => active(i.href)) ? "outline outline-2 outline-brand" : ""}`}
        >
          <Avatar name={account.name} size={34} />
        </button>
        {menu && (
          <>
            <div
              className="fixed inset-0 bg-black/20"
              onClick={() => setMenu(false)}
              aria-hidden
            />
            <div
              id="menu-perfil"
              className="corner-cut absolute right-4 top-full z-10 mt-2 w-60 bg-ink-2 shadow-lg"
            >
              <div className="flex items-center gap-3 border-b border-line p-4">
                <Avatar name={account.name} size={40} />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{account.name}</p>
                  <p className="kicker">{account.role}</p>
                </div>
              </div>
              <nav className="py-1">
                {profileItems.map((i) => (
                  <Link
                    key={i.href}
                    href={i.href}
                    onClick={() => setMenu(false)}
                    className={`flex items-center gap-3 px-4 py-3 text-sm hover:bg-ink-3 ${active(i.href) ? "font-semibold text-paper" : ""}`}
                  >
                    {i.icon}
                    {i.label}
                  </Link>
                ))}
                <Link
                  href="/"
                  onClick={() => setMenu(false)}
                  className="flex items-center gap-3 px-4 py-3 text-sm text-brand hover:bg-ink-3"
                >
                  {ic(
                    "M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h10",
                  )}
                  Cerrar sesión
                </Link>
              </nav>
            </div>
          </>
        )}
      </div>
      <main className="px-4 pb-28 pt-5 md:mx-auto md:max-w-6xl md:px-10 md:pb-10 md:pt-8">
        {children}
      </main>
      {/* Móvil: menú inferior */}
      <nav className="pb-safe fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ink-2 md:hidden">
        <div className="mx-auto flex max-w-md justify-around">
          {tabs.map((i) => (
            <Link
              key={i.href}
              href={i.href}
              className={`relative flex flex-1 flex-col items-center gap-1 py-2.5 text-[11px] ${active(i.href) ? "font-semibold text-paper" : "text-muted"}`}
            >
              {active(i.href) && (
                <span className="absolute top-0 h-[2px] w-6 bg-brand" />
              )}
              {i.icon}
              {i.label}
            </Link>
          ))}
        </div>
      </nav>
    </div>
  );
}
