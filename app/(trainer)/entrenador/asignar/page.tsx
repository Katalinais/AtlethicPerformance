"use client";

import { useState } from "react";
import { useStore } from "@/components/store";
import { Avatar, Button, Card, PageHeader } from "@/components/ui";

export default function Asignar() {
  const { users, routines, assign } = useStore();
  const [uid, setUid] = useState(users[3].id);
  const [rid, setRid] = useState(routines[0].id);
  const [ok, setOk] = useState(false);
  const pick = (sel: boolean) =>
    `w-full text-left transition border-l-2 ${sel ? "border-l-brand bg-ink-3" : "border-l-transparent hover:bg-ink-3/60"}`;

  return (
    <div className="max-w-xl lg:max-w-5xl">
      <PageHeader
        title="Asignar rutina"
        sub="Elige un usuario y una rutina"
        back="/entrenador"
      />
      <div className="grid gap-6 lg:grid-cols-2">
        <div>
          <p className="kicker mb-2">1 · Usuario</p>
          <div className="space-y-2">
            {users.map((u) => (
              <button
                key={u.id}
                className="block w-full"
                onClick={() => {
                  setUid(u.id);
                  setOk(false);
                }}
              >
                <Card
                  cut={false}
                  className={`flex items-center gap-3 !py-3 ${pick(uid === u.id)}`}
                >
                  <Avatar name={u.name} size={38} />
                  <span className="flex-1 text-sm font-medium">{u.name}</span>
                  {uid === u.id && <span className="text-brand">✓</span>}
                </Card>
              </button>
            ))}
          </div>
        </div>
        <div>
          <p className="kicker mb-2">2 · Rutina</p>
          <div className="space-y-2">
            {routines.map((r) => (
              <button
                key={r.id}
                className="block w-full"
                onClick={() => {
                  setRid(r.id);
                  setOk(false);
                }}
              >
                <Card cut={false} className={`!py-3 ${pick(rid === r.id)}`}>
                  <p className="text-sm font-semibold">{r.name}</p>
                  <p className="text-xs text-muted">
                    {r.focus} · {r.exercises.length} ejercicios
                  </p>
                </Card>
              </button>
            ))}
          </div>
        </div>
      </div>
      <Button
        onClick={() => {
          assign(uid, rid);
          setOk(true);
        }}
        className="mt-6 w-full lg:w-auto lg:px-10"
      >
        Asignar rutina
      </Button>
      {ok && (
        <p className="mt-3 border-l-2 border-l-ok bg-ok/10 p-3 text-sm text-ok">
          ✓ Rutina asignada a {users.find((u) => u.id === uid)?.name}
        </p>
      )}
    </div>
  );
}
