"use client";

import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/store";
import { Avatar, Card, PageHeader, Progress } from "@/components/ui";

export default function Usuarios() {
  const { users, routines } = useStore();
  const [q, setQ] = useState("");
  const list = users.filter((u) =>
    u.name.toLowerCase().includes(q.toLowerCase()),
  );
  return (
    <div>
      <PageHeader
        title="Usuarios"
        sub={`${users.length} activos en el gimnasio`}
      />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Buscar usuario…"
        className="mb-4 h-12 w-full border border-line bg-ink-2 px-4 outline-none focus:border-paper"
      />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {list.map((u) => (
          <Link key={u.id} href={`/entrenador/usuarios/${u.id}`}>
            <Card className="flex items-center gap-3 transition hover:bg-ink-3">
              <Avatar name={u.name} />
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{u.name}</p>
                <p className="truncate text-xs text-muted">
                  {routines.find((r) => r.id === u.routineId)?.name ??
                    "Sin rutina asignada"}
                </p>
                <Progress value={u.progress} className="mt-2" />
              </div>
              <span className="text-right text-[11px] text-muted">
                Última vez
                <br />
                {u.lastSeen}
              </span>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
