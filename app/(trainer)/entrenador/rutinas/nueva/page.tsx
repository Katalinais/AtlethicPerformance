"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useStore } from "@/components/store";
import { Button, Card, Field, PageHeader } from "@/components/ui";
import type { Exercise } from "@/lib/mock-data";
import { parseDecimal } from "@/lib/parse";

type Row = { name: string; sets: string; reps: string; load: string };
const blank = (): Row => ({ name: "", sets: "3", reps: "10", load: "" });

export default function CrearRutina() {
  const router = useRouter();
  const { addRoutine } = useStore();
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [focus, setFocus] = useState("");
  const [rows, setRows] = useState<Row[]>([blank(), blank()]);
  const edit = (i: number, k: keyof Row, v: string) =>
    setRows(rows.map((r, j) => (j === i ? { ...r, [k]: v } : r)));

  function save(e: React.FormEvent) {
    e.preventDefault();
    const filled = rows
      .filter((r) => r.name.trim())
      .map((r) => ({
        name: r.name.trim(),
        sets: parseDecimal(r.sets),
        reps: parseDecimal(r.reps),
        load: r.load.trim() ? parseDecimal(r.load) : 0, // vacío = peso corporal
      }));
    if (!filled.length) return setError("Agrega al menos un ejercicio.");
    const exercises: Exercise[] = [];
    // El id incluye el de la rutina: pesos y series se guardan por id de ejercicio.
    const id = `r${Date.now()}`;
    for (const [i, { name, sets, reps, load }] of filled.entries()) {
      if (
        !sets ||
        !reps ||
        load === null ||
        !Number.isInteger(sets) ||
        !Number.isInteger(reps)
      )
        return setError(`Revisa las series, reps y kg de "${name}".`);
      exercises.push({ id: `${id}-${i}`, name, muscle: "—", sets, reps, load });
    }
    addRoutine({
      id,
      name: name || "Rutina sin nombre",
      focus: focus || "General",
      exercises,
    });
    router.push("/entrenador/asignar");
  }

  return (
    <form onSubmit={save} className="max-w-xl">
      <PageHeader
        title="Crear rutina"
        sub="Arma una rutina con sus ejercicios"
        back="/entrenador"
      />
      <div className="space-y-3">
        <Field
          label="Nombre de la rutina"
          placeholder="Ej. Fuerza · Día B"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Field
          label="Enfoque"
          placeholder="Ej. Espalda y bíceps"
          value={focus}
          onChange={(e) => setFocus(e.target.value)}
        />
      </div>
      <p className="kicker mb-2 mt-6">Ejercicios</p>
      <div className="space-y-3">
        {rows.map((r, i) => (
          <Card key={i} cut={false} className="space-y-3">
            <div className="flex items-end gap-2">
              <div className="flex-1">
                <Field
                  label={`Ejercicio ${i + 1}`}
                  placeholder="Nombre del ejercicio"
                  value={r.name}
                  onChange={(e) => edit(i, "name", e.target.value)}
                />
              </div>
              {rows.length > 1 && (
                <button
                  type="button"
                  aria-label="Quitar"
                  onClick={() => setRows(rows.filter((_, j) => j !== i))}
                  className="h-12 w-12 bg-ink-3 text-muted hover:text-paper"
                >
                  ✕
                </button>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <Field
                label="Series"
                inputMode="numeric"
                value={r.sets}
                onChange={(e) => edit(i, "sets", e.target.value)}
              />
              <Field
                label="Reps"
                inputMode="numeric"
                value={r.reps}
                onChange={(e) => edit(i, "reps", e.target.value)}
              />
              <Field
                label="Kg"
                inputMode="decimal"
                value={r.load}
                onChange={(e) => edit(i, "load", e.target.value)}
              />
            </div>
          </Card>
        ))}
      </div>
      <Button
        type="button"
        variant="ghost"
        onClick={() => setRows([...rows, blank()])}
        className="mt-3 w-full"
      >
        + Añadir ejercicio
      </Button>
      {error && (
        <p
          role="alert"
          className="mt-3 border-l-2 border-l-brand bg-brand/5 p-3 text-sm text-brand"
        >
          {error}
        </p>
      )}
      <Button type="submit" className="mt-3 w-full">
        Guardar rutina
      </Button>
    </form>
  );
}
