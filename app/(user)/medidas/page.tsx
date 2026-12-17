"use client";

import { useState } from "react";
import { useStore } from "@/components/store";
import { Button, Card, PageHeader, Photo, Sparkline } from "@/components/ui";
import { fmtDate } from "@/lib/mock-data";

export default function Historial() {
  const { measurements } = useStore();
  const [mode, setMode] = useState<"compare" | "timeline">("compare");
  const first = measurements[0],
    last = measurements[measurements.length - 1];
  const rows = [
    ["Peso", "weight", "kg"],
    ["Cintura", "waist", "cm"],
    ["Pecho", "chest", "cm"],
    ["Cadera", "hip", "cm"],
    ["Brazo", "arm", "cm"],
  ] as const;

  return (
    <div>
      <PageHeader
        title="Mis medidas"
        sub={`${measurements.length} registros`}
        action={
          <Button href="/medidas/nueva" className="h-10 px-4">
            + Nueva
          </Button>
        }
      />
      <div className="mb-5 flex gap-6 border-b border-line text-sm">
        {(["compare", "timeline"] as const).map((m) => (
          <button
            key={m}
            onClick={() => setMode(m)}
            className={`-mb-px border-b-2 py-2.5 font-medium ${mode === m ? "border-paper text-paper" : "border-transparent text-muted"}`}
          >
            {m === "compare" ? "Antes / Ahora" : "Línea de tiempo"}
          </button>
        ))}
      </div>

      {mode === "compare" ? (
        <div className="grid gap-4 lg:grid-cols-2 lg:items-start">
          <div className="grid grid-cols-2 gap-3">
            <Photo
              tone={first.tone}
              label={`Antes · ${fmtDate(first.date)}`}
              className="aspect-[3/4]"
            />
            <Photo
              tone={last.tone}
              label={`Ahora · ${fmtDate(last.date)}`}
              className="aspect-[3/4]"
            />
          </div>
          <div className="space-y-4">
            <Card cut={false} className="divide-y divide-line !p-0">
              {rows.map(([label, key, unit]) => {
                const d = last[key] - first[key];
                return (
                  <div
                    key={key}
                    className="flex items-center justify-between px-4 py-3 text-sm"
                  >
                    <span className="text-muted">{label}</span>
                    <span>
                      {first[key]} → <b>{last[key]}</b> {unit}
                    </span>
                    <span
                      className={`w-16 text-right font-semibold ${d === 0 ? "text-muted" : "text-ok"}`}
                    >
                      {d > 0 ? "+" : ""}
                      {d.toFixed(1)}
                    </span>
                  </div>
                );
              })}
            </Card>
            <Card>
              <p className="kicker mb-2">Evolución del peso</p>
              <Sparkline
                data={measurements.map((m) => m.weight)}
                className="h-20 w-full"
              />
            </Card>
          </div>
        </div>
      ) : (
        <ol className="grid gap-3 lg:grid-cols-2">
          {[...measurements].reverse().map((m) => (
            <li key={m.id}>
              <Card cut={false} className="flex gap-3">
                <Photo tone={m.tone} className="h-24 w-[72px] shrink-0" />
                <div className="min-w-0 flex-1 text-sm">
                  <p className="font-semibold">{fmtDate(m.date)}</p>
                  <p className="text-muted">
                    {m.weight} kg · cintura {m.waist} · brazo {m.arm}
                  </p>
                  {m.note && (
                    <p className="mt-1.5 text-xs italic text-muted">
                      “{m.note}”
                    </p>
                  )}
                </div>
              </Card>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
