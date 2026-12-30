"use client";

import Link from "next/link";
import { useStore } from "@/components/store";
import { Avatar, Card, Progress, Sparkline, Stat } from "@/components/ui";
import { features } from "@/lib/features";
import { challenge, currentUser, fmtDate } from "@/lib/mock/data";

export default function Inicio() {
  const { measurements, users, routines } = useStore();
  const me = users.find((u) => u.id === currentUser.id)!;
  const routine = routines.find((r) => r.id === me.routineId);
  const last = measurements[measurements.length - 1];
  const first = measurements[0];
  const diff = last.weight - first.weight;
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Avatar name={currentUser.name} size={48} />
        <div>
          <p className="text-sm text-muted">Buen día,</p>
          <h1 className="font-display text-3xl font-bold uppercase leading-none">
            {currentUser.name.split(" ")[0]}
          </h1>
        </div>
      </div>

      <Card tone="dark">
        <p className="kicker text-white/50">Próxima rutina · hoy</p>
        <h2 className="mt-1.5 text-xl font-semibold">
          {routine?.name ?? "Sin rutina asignada"}
        </h2>
        <p className="text-sm text-white/60">
          {routine
            ? `${routine.focus} · ${routine.exercises.length} ejercicios · ~55 min`
            : "Tu entrenador aún no te asigna una rutina"}
        </p>
        <div className="mt-4 flex items-center gap-4">
          <Link
            href="/entrenar"
            className="corner-cut-sm inline-flex h-11 items-center bg-white px-5 text-sm font-semibold text-paper hover:bg-white/90"
          >
            Empezar
          </Link>
          <Link
            href="/rutina"
            className="border-b border-white/30 pb-0.5 text-sm text-white/80 hover:border-white hover:text-white"
          >
            Ver rutina
          </Link>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Link href="/medidas" className="block">
          <Card className="h-full">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-[15px] font-semibold">Última medición</h3>
              <span className="text-xs text-muted">{fmtDate(last.date)}</span>
            </div>
            <div className="flex items-end gap-4">
              <div className="grid flex-1 grid-cols-3 gap-2">
                <Stat label="Peso" value={last.weight} unit="kg" />
                <Stat label="Cintura" value={last.waist} unit="cm" />
                <Stat label="Brazo" value={last.arm} unit="cm" />
              </div>
              <Sparkline
                data={measurements.map((m) => m.weight)}
                className="h-10 w-24"
              />
            </div>
            <p className="mt-3 text-xs text-ok">
              {diff > 0 ? "▲" : diff < 0 ? "▼" : "="}{" "}
              {Math.abs(diff).toFixed(1)} kg desde el inicio
            </p>
          </Card>
        </Link>

        {features.challenges && (
          <Link href="/retos" className="block">
            <Card className="h-full">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-[15px] font-semibold">Reto activo</h3>
                <span className="text-xs text-muted">
                  Termina en {challenge.endsIn}
                </span>
              </div>
              <p className="text-sm text-muted">{challenge.title}</p>
              <Progress
                value={(challenge.done / challenge.total) * 100}
                className="mt-3"
              />
              <p className="mt-1.5 text-xs text-muted">
                {challenge.done} de {challenge.total} sesiones
              </p>
            </Card>
          </Link>
        )}
      </div>
    </div>
  );
}
