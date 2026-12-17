"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Logo } from "./ui";

type Item = { href: string; label: string; icon: ReactNode };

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
  badge,
}: {
  items: Item[];
  children: ReactNode;
  badge?: string;
}) {
  const path = usePathname();
  const active = (h: string) =>
    h === "/entrenador"
      ? path === h || path.startsWith("/entrenador/usuarios")
      : path === h || path.startsWith(h + "/");
  return (
    <div className="mx-auto min-h-dvh max-w-md md:max-w-5xl md:pl-56">
      {/* Escritorio: menú lateral */}
      <aside className="fixed inset-y-0 left-0 hidden w-56 flex-col border-r border-line bg-ink-2 p-4 md:flex">
        <Link href={items[0].href} className="mb-8 flex items-center gap-3">
          <Logo size={30} />
        </Link>
        <nav className="space-y-0.5">
          {items.map((i) => (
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
        <Link href="/" className="mt-auto text-xs text-muted hover:text-paper">
          Cerrar sesión
        </Link>
      </aside>
      <div className="flex items-center justify-between px-4 pt-4 md:hidden">
        <Link href={items[0].href} className="flex items-center gap-2">
          <Logo size={24} />
        </Link>
        {badge && <span className="kicker">{badge}</span>}
      </div>
      <main className="px-4 pb-28 pt-5 md:px-8 md:pb-10">{children}</main>
      {/* Móvil: menú inferior */}
      <nav className="pb-safe fixed inset-x-0 bottom-0 z-20 border-t border-line bg-ink-2 md:hidden">
        <div className="mx-auto flex max-w-md justify-around">
          {items.map((i) => (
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
