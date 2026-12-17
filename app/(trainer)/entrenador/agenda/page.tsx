"use client";

import { useState } from "react";
import { useStore } from "@/components/store";
import { Avatar, Button, Card, PageHeader, Tag } from "@/components/ui";
import {
  DAY_NAMES,
  HOURS,
  addDays,
  dayNum,
  fmtHour,
  fmtWeek,
  weekDays,
  weekStart,
  type Session,
} from "@/lib/mock-data";

type Draft = {
  id?: string;
  date: string;
  hour: number;
  userId: string;
  mode: Session["mode"];
  routineId: string | null;
};

export default function Agenda() {
  const { today, users, routines, sessions, saveSession, removeSession } =
    useStore();
  const [start, setStart] = useState(weekStart(today));
  const [day, setDay] = useState(today);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [error, setError] = useState("");

  const days = weekDays(start);
  const userName = (id: string) => users.find((u) => u.id === id)?.name ?? "—";
  const at = (date: string, hour: number) =>
    sessions.filter((s) => s.date === date && s.hour === hour);
  const guidedCount = (date: string) =>
    sessions.filter((s) => s.date === date && s.mode === "guided").length;

  const go = (n: number) => {
    const next = addDays(start, n * 7);
    setStart(next);
    setDay(next <= today && today < addDays(next, 7) ? today : next);
  };

  const open = (d: Partial<Draft> & { date: string; hour: number }) => {
    const userId = d.userId ?? users[0].id;
    setError("");
    setDraft({
      mode: "guided",
      routineId: users.find((u) => u.id === userId)?.routineId ?? null,
      userId,
      ...d,
    });
  };

  const save = () => {
    if (!draft) return;
    const clash = sessions.find(
      (s) =>
        s.mode === "guided" &&
        s.date === draft.date &&
        s.hour === draft.hour &&
        s.id !== draft.id,
    );
    if (draft.mode === "guided" && clash)
      return setError(`A esa hora ya estás con ${userName(clash.userId)}.`);
    saveSession({
      id: draft.id ?? `s${Date.now()}`,
      userId: draft.userId,
      date: draft.date,
      hour: draft.hour,
      mode: draft.mode,
      routineId: draft.routineId,
    });
    setDraft(null);
  };

  return (
    <div className="max-w-2xl">
      <PageHeader title="Agenda" sub="Agenda a tus atletas por hora" />

      <div className="mb-3 flex items-center justify-between">
        <button
          onClick={() => go(-1)}
          aria-label="Semana anterior"
          className="grid h-10 w-10 place-items-center bg-ink-3 hover:bg-line"
        >
          ‹
        </button>
        <div className="text-center">
          <p className="text-sm font-semibold capitalize">{fmtWeek(start)}</p>
          {start !== weekStart(today) && (
            <button
              onClick={() => {
                setStart(weekStart(today));
                setDay(today);
              }}
              className="text-xs text-brand"
            >
              Ir a esta semana
            </button>
          )}
        </div>
        <button
          onClick={() => go(1)}
          aria-label="Semana siguiente"
          className="grid h-10 w-10 place-items-center bg-ink-3 hover:bg-line"
        >
          ›
        </button>
      </div>

      <div className="mb-5 grid grid-cols-7 gap-1">
        {days.map((d, i) => {
          const sel = d === day;
          return (
            <button
              key={d}
              onClick={() => setDay(d)}
              className={`corner-cut-sm py-2 text-center transition ${sel ? "bg-paper text-white" : "border border-line bg-ink-2"}`}
            >
              <p
                className={`text-[10px] uppercase ${sel ? "text-white/50" : "text-muted"}`}
              >
                {DAY_NAMES[i]}
              </p>
              <p className="font-display text-xl font-bold">{dayNum(d)}</p>
              <span
                className={`mx-auto mt-0.5 block text-[10px] ${sel ? "text-white/60" : "text-muted"}`}
              >
                {guidedCount(d) || "·"}
              </span>
              {d === today && (
                <span className="mx-auto mt-0.5 block h-1 w-1 bg-brand" />
              )}
            </button>
          );
        })}
      </div>

      <div className="space-y-1.5">
        {HOURS.map((h) => {
          const list = at(day, h);
          return (
            <div key={h} className="flex items-stretch gap-3">
              <span className="w-[4.5rem] shrink-0 pt-3 text-right text-xs text-muted">
                {fmtHour(h)}
              </span>
              <div className="min-w-0 flex-1 space-y-1.5">
                {list.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => open(s)}
                    className="block w-full text-left"
                  >
                    <Card
                      cut={false}
                      className={`flex items-center gap-3 !py-2.5 border-l-2 transition hover:bg-ink-3 ${s.mode === "guided" ? "border-l-brand" : "border-l-line"}`}
                    >
                      <Avatar name={userName(s.userId)} size={32} />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold">
                          {userName(s.userId)}
                        </p>
                        <p className="truncate text-xs text-muted">
                          {routines.find((r) => r.id === s.routineId)?.name ??
                            "Sin rutina"}
                        </p>
                      </div>
                      <Tag tone={s.mode === "guided" ? "brand" : "muted"}>
                        {s.mode === "guided" ? "Contigo" : "Solo/a"}
                      </Tag>
                    </Card>
                  </button>
                ))}
                {!list.some((s) => s.mode === "guided") && (
                  <button
                    onClick={() => open({ date: day, hour: h })}
                    className="flex h-11 w-full items-center border border-dashed border-line px-3 text-xs text-muted transition hover:border-paper hover:text-paper"
                  >
                    + Agendar
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {draft && (
        <div
          className="fixed inset-0 z-30 flex items-end justify-center bg-black/40 md:items-center"
          onClick={() => setDraft(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90dvh] w-full max-w-md overflow-y-auto bg-ink-2 p-5"
          >
            <h2 className="font-display text-2xl font-bold uppercase">
              {draft.id ? "Editar sesión" : "Nueva sesión"}
            </h2>
            <p className="mb-4 text-sm capitalize text-muted">
              {new Date(draft.date + "T12:00:00").toLocaleDateString("es-CO", {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}
            </p>

            <p className="kicker mb-1.5">Atleta</p>
            <div className="mb-4 grid grid-cols-2 gap-2">
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() =>
                    setDraft({ ...draft, userId: u.id, routineId: u.routineId })
                  }
                  className={`flex items-center gap-2 border-l-2 px-2.5 py-2 text-left text-sm ${draft.userId === u.id ? "border-l-brand bg-ink-3" : "border-l-transparent border-y border-r border-line"}`}
                >
                  <Avatar name={u.name} size={28} />
                  <span className="truncate">{u.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>

            <p className="kicker mb-1.5">Hora</p>
            <select
              value={draft.hour}
              onChange={(e) => {
                setDraft({ ...draft, hour: +e.target.value });
                setError("");
              }}
              className="mb-4 h-12 w-full border border-line bg-ink-2 px-3 outline-none focus:border-paper"
            >
              {HOURS.map((h) => (
                <option key={h} value={h}>
                  {fmtHour(h)}
                </option>
              ))}
            </select>

            <p className="kicker mb-1.5">Modalidad</p>
            <div className="mb-4 grid grid-cols-2 gap-2">
              {(
                [
                  ["guided", "Con el profesor"],
                  ["solo", "Por su cuenta"],
                ] as const
              ).map(([m, label]) => (
                <button
                  key={m}
                  onClick={() => {
                    setDraft({ ...draft, mode: m });
                    setError("");
                  }}
                  className={`h-11 border text-sm font-medium ${draft.mode === m ? "border-paper bg-ink-3" : "border-line"}`}
                >
                  {label}
                </button>
              ))}
            </div>

            <p className="kicker mb-1.5">Rutina</p>
            <select
              value={draft.routineId ?? ""}
              onChange={(e) =>
                setDraft({ ...draft, routineId: e.target.value || null })
              }
              className="mb-4 h-12 w-full border border-line bg-ink-2 px-3 outline-none focus:border-paper"
            >
              <option value="">Sin rutina</option>
              {routines.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>

            {error && (
              <p className="mb-3 border-l-2 border-l-brand bg-brand/5 p-3 text-sm text-brand">
                {error}
              </p>
            )}
            <div className="flex gap-2">
              {draft.id && (
                <Button
                  variant="ghost"
                  onClick={() => {
                    removeSession(draft.id!);
                    setDraft(null);
                  }}
                  className="!text-brand"
                >
                  Eliminar
                </Button>
              )}
              <Button
                variant="soft"
                onClick={() => setDraft(null)}
                className="flex-1"
              >
                Cancelar
              </Button>
              <Button onClick={save} className="flex-1">
                Guardar
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
