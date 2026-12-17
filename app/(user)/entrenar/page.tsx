"use client";

import { useState } from "react";
import { useStore } from "@/components/store";
import { Button, Card, PageHeader, Progress } from "@/components/ui";
import { currentUser, fmtDate } from "@/lib/mock-data";

export default function Entrenar() {
  const {
    sets: saved,
    setSets,
    users,
    routines,
    loadFor,
    workoutHistory,
  } = useStore();
  const routine =
    routines.find(
      (r) => r.id === users.find((u) => u.id === currentUser.id)?.routineId,
    ) ?? routines[0];
  const init = () =>
    Object.fromEntries(
      routine.exercises.map((e) => [
        e.id,
        saved[e.id] ??
          Array.from({ length: e.sets }, () => ({
            done: false,
            reps: e.reps,
            load: loadFor(currentUser.id, e),
          })),
      ]),
    );
  const [sets, setLocal] = useState(init);
  const [finished, setFinished] = useState(false);

  const update = (
    id: string,
    i: number,
    patch: Partial<{ done: boolean; reps: number; load: number }>,
  ) => {
    const next = {
      ...sets,
      [id]: sets[id].map((s, j) => (j === i ? { ...s, ...patch } : s)),
    };
    setLocal(next);
    setSets(next);
  };
  const all = Object.values(sets).flat();
  const done = all.filter((s) => s.done).length;

  if (finished) {
    return (
      <div className="pt-10 text-center">
        <div className="mx-auto mb-4 grid h-20 w-20 place-items-center bg-ok/10 text-4xl text-ok">
          ✓
        </div>
        <h1 className="font-display text-4xl font-bold uppercase">
          ¡Entrenamiento listo!
        </h1>
        <p className="mt-2 text-sm text-muted">
          {done} series completadas · buen trabajo
        </p>
        <div className="mt-8 space-y-2 text-left">
          <p className="kicker">Historial reciente</p>
          {workoutHistory.map((w) => (
            <Card
              key={w.id}
              cut={false}
              className="flex justify-between text-sm"
            >
              <span>
                {w.routine}
                <br />
                <span className="text-xs text-muted">{fmtDate(w.date)}</span>
              </span>
              <span className="text-right font-semibold">
                {w.volume} kg
                <br />
                <span className="text-xs font-normal text-muted">
                  {w.sets} series
                </span>
              </span>
            </Card>
          ))}
        </div>
        <Button href="/inicio" className="mt-6 w-full">
          Volver al inicio
        </Button>
      </div>
    );
  }

  return (
    <div>
      <PageHeader title="Entrenando" sub={routine.name} back="/rutina" />
      <div className="sticky top-0 z-10 -mx-4 mb-4 bg-ink/95 px-4 py-2 backdrop-blur">
        <div className="mb-1 flex justify-between text-xs text-muted">
          <span>Progreso</span>
          <span>
            {done}/{all.length} series
          </span>
        </div>
        <Progress value={(done / all.length) * 100} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        {routine.exercises.map((e) => (
          <Card key={e.id}>
            <p className="font-semibold">{e.name}</p>
            <p className="mb-3 text-xs text-muted">
              Sugerido: {e.sets} × {e.reps} ·{" "}
              {loadFor(currentUser.id, e)
                ? `${loadFor(currentUser.id, e)} kg`
                : "peso corporal"}
            </p>
            <div className="mb-1 grid grid-cols-[2rem_1fr_1fr_2.75rem] gap-2 text-[11px] uppercase text-muted">
              <span>Set</span>
              <span>Reps</span>
              <span>Kg</span>
              <span />
            </div>
            <div className="space-y-2">
              {sets[e.id].map((s, i) => (
                <div
                  key={i}
                  className={`grid grid-cols-[2rem_1fr_1fr_2.75rem] items-center gap-2 ${s.done ? "opacity-60" : ""}`}
                >
                  <span className="font-display text-lg text-muted">
                    {i + 1}
                  </span>
                  <input
                    type="number"
                    inputMode="numeric"
                    value={s.reps}
                    onChange={(ev) =>
                      update(e.id, i, { reps: +ev.target.value })
                    }
                    className="h-11 border border-line bg-ink-2 px-3 outline-none focus:border-paper"
                  />
                  <input
                    type="number"
                    inputMode="decimal"
                    value={s.load}
                    onChange={(ev) =>
                      update(e.id, i, { load: +ev.target.value })
                    }
                    className="h-11 border border-line bg-ink-2 px-3 outline-none focus:border-paper"
                  />
                  <button
                    aria-label="Marcar serie"
                    onClick={() => update(e.id, i, { done: !s.done })}
                    className={`grid h-11 place-items-center text-lg ${s.done ? "bg-ok text-white" : "border border-line bg-ink-2 text-muted"}`}
                  >
                    ✓
                  </button>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
      <Button
        onClick={() => {
          setSets({}); // el próximo entrenamiento empieza en blanco
          setFinished(true);
        }}
        className="mt-6 w-full"
      >
        Finalizar entrenamiento
      </Button>
    </div>
  );
}
