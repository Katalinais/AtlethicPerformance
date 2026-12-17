"use client";

import { useParams } from "next/navigation";
import { useStore } from "@/components/store";
import {
  Avatar,
  Button,
  Card,
  PageHeader,
  Photo,
  Sparkline,
  Stat,
} from "@/components/ui";
import { fmtDate, fmtMonth, fmtShortDate } from "@/lib/mock-data";

export default function PerfilUsuario() {
  const { id } = useParams<{ id: string }>();
  const { users, routines, loadFor, setLoad } = useStore();
  const u = users.find((x) => x.id === id);
  if (!u)
    return <PageHeader title="Usuario no encontrado" back="/entrenador" />;
  const last = u.measurements[u.measurements.length - 1];
  const routine = routines.find((r) => r.id === u.routineId);

  return (
    <div className="space-y-4">
      <PageHeader title="Perfil" back="/entrenador" />
      <Card className="flex items-center gap-4">
        <Avatar name={u.name} size={60} />
        <div>
          <h2 className="font-display text-2xl font-bold uppercase leading-none">
            {u.name}
          </h2>
          <p className="mt-1 text-sm text-muted">
            {u.age} años · desde {fmtMonth(u.since)}
          </p>
          <p className="text-sm">Objetivo: {u.goal}</p>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
        <Card>
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-[15px] font-semibold">Medidas</h3>
            <span className="text-xs text-muted">{fmtDate(last.date)}</span>
          </div>
          <div className="grid grid-cols-4 gap-2">
            <Stat label="Peso" value={last.weight} unit="kg" />
            <Stat label="Cintura" value={last.waist} unit="cm" />
            <Stat label="Pecho" value={last.chest} unit="cm" />
            <Stat label="Brazo" value={last.arm} unit="cm" />
          </div>
          <Sparkline
            data={u.measurements.map((m) => m.weight)}
            className="mt-3 h-14 w-full"
          />
          <div className="mt-3 flex gap-2 overflow-x-auto">
            {u.measurements.map((m) => (
              <Photo
                key={m.id}
                tone={m.tone}
                label={fmtShortDate(m.date)}
                className="h-32 w-24 shrink-0"
              />
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="mb-2 text-[15px] font-semibold">Rutina asignada</h3>
          {routine ? (
            <>
              <p className="font-semibold">{routine.name}</p>
              <p className="mt-1 text-xs text-muted">
                Ajusta el peso de cada ejercicio para {u.name.split(" ")[0]}.
                Los cambios solo aplican a este atleta.
              </p>
              <ul className="mt-2 divide-y divide-line text-sm">
                {routine.exercises.map((e) => {
                  const kg = loadFor(u.id, e);
                  const step = (d: number) =>
                    setLoad(u.id, e.id, Math.max(0, kg + d));
                  return (
                    <li key={e.id} className="flex items-center gap-3 py-2.5">
                      <div className="min-w-0 flex-1">
                        <p className="truncate">{e.name}</p>
                        <p className="text-xs text-muted">
                          {e.sets}×{e.reps}
                          {kg !== e.load && (
                            <>
                              {" "}
                              · base {e.load ? `${e.load} kg` : "PC"}{" "}
                              <button
                                onClick={() => setLoad(u.id, e.id, null)}
                                className="text-brand"
                              >
                                restablecer
                              </button>
                            </>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          aria-label="Bajar 2.5 kg"
                          onClick={() => step(-2.5)}
                          className="grid h-10 w-10 place-items-center border border-line text-lg hover:bg-ink-3"
                        >
                          −
                        </button>
                        <input
                          type="number"
                          inputMode="decimal"
                          min={0}
                          step={2.5}
                          value={kg}
                          onChange={(ev) =>
                            setLoad(u.id, e.id, Math.max(0, +ev.target.value))
                          }
                          aria-label={`Peso de ${e.name} en kg`}
                          className={`h-10 w-16 border border-line text-center outline-none focus:border-paper ${kg !== e.load ? "font-semibold text-brand" : ""}`}
                        />
                        <button
                          aria-label="Subir 2.5 kg"
                          onClick={() => step(2.5)}
                          className="grid h-10 w-10 place-items-center border border-line text-lg hover:bg-ink-3"
                        >
                          +
                        </button>
                        <span className="w-6 text-xs text-muted">kg</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted">Aún no tiene rutina.</p>
          )}
          <Button
            href="/entrenador/asignar"
            variant="soft"
            className="mt-3 w-full"
          >
            {routine ? "Cambiar rutina" : "Asignar rutina"}
          </Button>
        </Card>
      </div>
    </div>
  );
}
