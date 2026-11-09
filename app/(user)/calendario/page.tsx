"use client";

import { useState } from "react";
import { useStore } from "@/components/store";
import { Card, PageHeader, Tag } from "@/components/ui";
import {
  DAY_NAMES,
  TODAY,
  addDays,
  currentUser,
  dayNum,
  fmtHour,
  fmtWeek,
  weekDays,
  weekStart,
} from "@/lib/mock-data";

export default function Calendario() {
  const { sessions, routines } = useStore();
  const [start, setStart] = useState(weekStart(TODAY));
  const days = weekDays(start);
  const mine = sessions
    .filter((s) => s.userId === currentUser.id && days.includes(s.date))
    .sort((a, b) => a.hour - b.hour);
  const on = (d: string) => mine.filter((s) => s.date === d);
  const guided = mine.filter((s) => s.mode === "guided").length;

  return (
    <div>
      <PageHeader
        title="Mi semana"
        sub={fmtWeek(start)}
        action={
          <div className="flex gap-1.5">
            <button
              onClick={() => setStart(addDays(start, -7))}
              aria-label="Semana anterior"
              className="grid h-10 w-10 place-items-center bg-ink-3 hover:bg-line"
            >
              ‹
            </button>
            <button
              onClick={() => setStart(addDays(start, 7))}
              aria-label="Semana siguiente"
              className="grid h-10 w-10 place-items-center bg-ink-3 hover:bg-line"
            >
              ›
            </button>
          </div>
        }
      />

      <div className="mb-4 flex gap-5 text-xs text-muted">
        <span className="flex items-center gap-1.5">
          <i className="h-1.5 w-1.5 bg-brand" />
          Con tu entrenador · {guided}
        </span>
        <span className="flex items-center gap-1.5">
          <i className="h-1.5 w-1.5 bg-paper" />
          Por tu cuenta · {mine.length - guided}
        </span>
      </div>

      <div className="mb-5 grid grid-cols-7 gap-1">
        {days.map((d, i) => (
          <div
            key={d}
            className={`corner-cut-sm py-2 text-center ${d === TODAY ? "bg-paper text-white" : "bg-ink-2"}`}
          >
            <p
              className={`text-[10px] uppercase ${d === TODAY ? "text-white/50" : "text-muted"}`}
            >
              {DAY_NAMES[i]}
            </p>
            <p className="font-display text-xl font-bold">{dayNum(d)}</p>
            <span className="mt-0.5 flex h-1.5 justify-center gap-0.5">
              {on(d).map((s) => (
                <i
                  key={s.id}
                  className={`h-1 w-1 ${s.mode === "guided" ? "bg-brand" : d === TODAY ? "bg-white" : "bg-paper"}`}
                />
              ))}
            </span>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {days.map((d, i) => {
          const list = on(d);
          if (!list.length) {
            return (
              <Card
                key={d}
                cut={false}
                className="flex items-center gap-3 !py-3 opacity-60"
              >
                <span className="font-display w-10 text-lg font-bold text-muted">
                  {DAY_NAMES[i]}
                </span>
                <span className="flex-1 text-sm">Descanso</span>
              </Card>
            );
          }
          return list.map((s) => (
            <Card
              key={s.id}
              cut={false}
              className={`flex items-center gap-3 !py-3 border-l-2 ${s.mode === "guided" ? "border-l-brand" : "border-l-paper"}`}
            >
              <span className="font-display w-10 text-lg font-bold text-muted">
                {DAY_NAMES[i]}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">
                  {routines.find((r) => r.id === s.routineId)?.name ??
                    "Entrenamiento"}
                </p>
                <p className="text-xs text-muted">{fmtHour(s.hour)}</p>
              </div>
              <Tag>
                {s.mode === "guided" ? "Con entrenador" : "Por tu cuenta"}
              </Tag>
              {d === TODAY && <Tag tone="brand">Hoy</Tag>}
            </Card>
          ));
        })}
      </div>
    </div>
  );
}
