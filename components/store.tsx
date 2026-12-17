"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import {
  currentUser,
  routines as seedRoutines,
  seedData,
  type Exercise,
  type Measurement,
  type Routine,
  type Session,
  type User,
} from "@/lib/mock-data";

// Estado solo en memoria: se reinicia al recargar (prototipo, sin persistencia).
type Store = {
  today: string;
  // Mediciones del cliente actual; viven en `users` para que el entrenador vea las mismas.
  measurements: Measurement[];
  addMeasurement: (m: Measurement) => void;
  routines: Routine[];
  addRoutine: (r: Routine) => void;
  users: User[];
  assign: (userId: string, routineId: string) => void;
  workoutHistory: ReturnType<typeof seedData>["workoutHistory"];
  sessions: Session[];
  saveSession: (s: Session) => void;
  removeSession: (id: string) => void;
  // Peso personalizado por atleta: userId -> exerciseId -> kg
  loads: Record<string, Record<string, number>>;
  setLoad: (userId: string, exerciseId: string, kg: number | null) => void;
  loadFor: (userId: string, e: Exercise) => number;
  sets: Record<string, { done: boolean; reps: number; load: number }[]>;
  setSets: (s: Store["sets"]) => void;
};

const Ctx = createContext<Store | null>(null);

export function StoreProvider({
  today,
  children,
}: {
  today: string;
  children: ReactNode;
}) {
  const [seed] = useState(() => seedData(today));
  const [routines, setRoutines] = useState(seedRoutines);
  const [users, setUsers] = useState(seed.users);
  const [sessions, setSessions] = useState(seed.sessions);
  const [loads, setLoads] = useState<Store["loads"]>({});
  const [sets, setSets] = useState<Store["sets"]>({});

  const value: Store = {
    today,
    measurements: users.find((u) => u.id === currentUser.id)!.measurements,
    addMeasurement: (m) =>
      setUsers((p) =>
        p.map((u) =>
          u.id === currentUser.id
            ? { ...u, measurements: [...u.measurements, m] }
            : u,
        ),
      ),
    workoutHistory: seed.workoutHistory,
    routines,
    addRoutine: (r) => setRoutines((p) => [...p, r]),
    users,
    assign: (userId, routineId) =>
      setUsers((p) =>
        p.map((u) => (u.id === userId ? { ...u, routineId } : u)),
      ),
    sessions,
    saveSession: (s) =>
      setSessions((p) =>
        p.some((x) => x.id === s.id)
          ? p.map((x) => (x.id === s.id ? s : x))
          : [...p, s],
      ),
    removeSession: (id) => setSessions((p) => p.filter((x) => x.id !== id)),
    loads,
    // kg = null quita el ajuste y vuelve al peso base de la rutina
    setLoad: (userId, exerciseId, kg) =>
      setLoads((p) => {
        const mine = { ...p[userId] };
        if (kg === null) delete mine[exerciseId];
        else mine[exerciseId] = kg;
        return { ...p, [userId]: mine };
      }),
    loadFor: (userId, e) => loads[userId]?.[e.id] ?? e.load,
    sets,
    setSets,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useStore fuera de StoreProvider");
  return s;
}
