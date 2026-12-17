"use client";

import { useStore } from "@/components/store";
import { Button, Card, PageHeader } from "@/components/ui";
import { currentUser } from "@/lib/mock-data";

export default function Rutina() {
  const { users, routines, loadFor } = useStore();
  const me = users.find((u) => u.id === currentUser.id)!;
  const routine = routines.find((r) => r.id === me.routineId);
  if (!routine)
    return (
      <PageHeader
        title="Rutina"
        sub="Tu entrenador aún no te asigna una rutina"
      />
    );

  return (
    <div>
      <PageHeader
        title={routine.name}
        sub={`${routine.focus} · asignada por tu entrenador`}
      />
      <div className="grid gap-3 lg:grid-cols-2">
        {routine.exercises.map((e, i) => {
          const kg = loadFor(me.id, e);
          return (
            <Card key={e.id} cut={false} className="flex items-center gap-4">
              <span className="font-display corner-cut-sm grid h-10 w-10 shrink-0 place-items-center bg-ink-3 text-xl font-bold">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{e.name}</p>
                <p className="text-xs text-muted">{e.muscle}</p>
              </div>
              <div className="text-right text-sm">
                <p className="font-display text-lg font-bold">
                  {e.sets} × {e.reps}
                  {e.muscle === "Core" ? "s" : ""}
                </p>
                <p className="text-xs text-muted">
                  {kg ? `${kg} kg` : "Peso corporal"}
                  {kg !== e.load && (
                    <span className="text-brand"> · ajustado</span>
                  )}
                </p>
              </div>
            </Card>
          );
        })}
      </div>
      <Button href="/entrenar" className="mt-6 w-full lg:w-auto lg:px-10">
        Registrar entrenamiento
      </Button>
    </div>
  );
}
