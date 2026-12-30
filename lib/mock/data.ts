// Datos de ejemplo: nada de esto se guarda; todo vive en el código.
// TEMPORAL: se retira pantalla por pantalla a medida que cada bloque conecta
// Supabase (ver docs/auditoria-interfaz.md). No agregar dependencias nuevas aquí.

export type Measurement = {
  id: string;
  date: string;
  weight: number;
  waist: number;
  chest: number;
  hip: number;
  arm: number;
  note?: string;
  tone: number; // matiz del placeholder de foto
};

export type Exercise = {
  id: string;
  name: string;
  muscle: string;
  sets: number;
  reps: number;
  load: number; // kg sugeridos
};

export type Routine = {
  id: string;
  name: string;
  focus: string;
  exercises: Exercise[];
};

export type User = {
  id: string;
  name: string;
  goal: string;
  since: string; // fecha ISO de inicio
  age: number;
  routineId: string | null;
  lastSeen: string;
  progress: number;
  measurements: Measurement[];
};

const measurements: Measurement[] = [
  {
    id: "m1",
    date: "2026-06-02",
    weight: 78.4,
    waist: 88,
    chest: 100,
    hip: 99,
    arm: 33,
    note: "Inicio del proceso",
    tone: 20,
  },
  {
    id: "m2",
    date: "2026-07-07",
    weight: 76.9,
    waist: 86,
    chest: 100.5,
    hip: 98,
    arm: 33.5,
    tone: 25,
  },
  {
    id: "m3",
    date: "2026-08-11",
    weight: 75.2,
    waist: 84,
    chest: 101,
    hip: 97,
    arm: 34,
    note: "Buen ritmo, subir cargas",
    tone: 30,
  },
  {
    id: "m4",
    date: "2026-09-15",
    weight: 73.8,
    waist: 82,
    chest: 102,
    hip: 96,
    arm: 34.5,
    note: "−4.6 kg desde el inicio",
    tone: 35,
  },
];

export const routine: Routine = {
  id: "r1",
  name: "Fuerza total · Día A",
  focus: "Pierna y empuje",
  exercises: [
    {
      id: "e1",
      name: "Sentadilla trasera",
      muscle: "Piernas",
      sets: 4,
      reps: 8,
      load: 60,
    },
    {
      id: "e2",
      name: "Press de banca",
      muscle: "Pecho",
      sets: 4,
      reps: 8,
      load: 45,
    },
    {
      id: "e3",
      name: "Peso muerto rumano",
      muscle: "Femoral",
      sets: 3,
      reps: 10,
      load: 50,
    },
    {
      id: "e4",
      name: "Press militar con mancuernas",
      muscle: "Hombro",
      sets: 3,
      reps: 10,
      load: 14,
    },
    {
      id: "e5",
      name: "Remo con barra",
      muscle: "Espalda",
      sets: 3,
      reps: 12,
      load: 35,
    },
    {
      id: "e6",
      name: "Plancha abdominal",
      muscle: "Core",
      sets: 3,
      reps: 45,
      load: 0,
    },
  ],
};

export const routines: Routine[] = [
  routine,
  {
    id: "r2",
    name: "Hipertrofia · Tren superior",
    focus: "Pecho, espalda y brazos",
    exercises: [
      {
        id: "x1",
        name: "Press inclinado",
        muscle: "Pecho",
        sets: 4,
        reps: 10,
        load: 40,
      },
      {
        id: "x2",
        name: "Jalón al pecho",
        muscle: "Espalda",
        sets: 4,
        reps: 10,
        load: 45,
      },
      {
        id: "x3",
        name: "Curl con barra",
        muscle: "Bíceps",
        sets: 3,
        reps: 12,
        load: 20,
      },
    ],
  },
  {
    id: "r3",
    name: "Cardio + core",
    focus: "Resistencia",
    exercises: [
      {
        id: "y1",
        name: "Remo en máquina",
        muscle: "Full body",
        sets: 5,
        reps: 3,
        load: 0,
      },
      {
        id: "y2",
        name: "Elevación de piernas",
        muscle: "Core",
        sets: 4,
        reps: 15,
        load: 0,
      },
    ],
  },
];

const workoutHistory = [
  {
    id: "w1",
    date: "2026-09-21",
    routine: "Fuerza total · Día A",
    volume: 5240,
    sets: 20,
  },
  {
    id: "w2",
    date: "2026-09-18",
    routine: "Hipertrofia · Tren superior",
    volume: 4680,
    sets: 18,
  },
  {
    id: "w3",
    date: "2026-09-16",
    routine: "Fuerza total · Día A",
    volume: 5010,
    sets: 20,
  },
];

export const currentUser: User = {
  id: "u1",
  name: "Laura Torres",
  goal: "Ganar fuerza y reducir grasa corporal",
  since: "2026-06-02",
  age: 29,
  routineId: "r1",
  lastSeen: "Hoy",
  progress: 72,
  measurements,
};

const users: User[] = [
  currentUser,
  {
    id: "u2",
    name: "Andrés Rojas",
    goal: "Hipertrofia",
    since: "2026-05-12",
    age: 33,
    routineId: "r2",
    lastSeen: "Ayer",
    progress: 58,
    measurements: measurements.map((m, i) => ({
      ...m,
      weight: 82 + i * 0.9,
      waist: 90 - i,
      arm: 36 + i * 0.4,
    })),
  },
  {
    id: "u3",
    name: "Camila Pérez",
    goal: "Tonificar y resistencia",
    since: "2026-08-11",
    age: 26,
    routineId: "r3",
    lastSeen: "Hace 3 días",
    progress: 34,
    measurements: measurements
      .slice(1)
      .map((m, i) => ({ ...m, weight: 62 - i * 0.6, waist: 72 - i })),
  },
  {
    id: "u4",
    name: "Julián Gómez",
    goal: "Preparación para media maratón",
    since: "2026-07-07",
    age: 38,
    routineId: null,
    lastSeen: "Hace 1 semana",
    progress: 15,
    measurements: measurements
      .slice(2)
      .map((m, i) => ({ ...m, weight: 70 - i * 0.5, waist: 80 - i })),
  },
];

export const challenge = {
  title: "Reto de la semana: 4 entrenamientos",
  desc: "Completa 4 sesiones antes del domingo y gana la insignia Constancia M.",
  done: 3,
  total: 4,
  endsIn: "4 días",
  ranking: [
    { name: "Andrés R.", score: 4 },
    { name: "Laura T.", score: 3, me: true },
    { name: "Camila P.", score: 2 },
  ],
};

// Fecha de hoy (YYYY-MM-DD) en Colombia, sin importar la zona horaria del servidor.
export const todayISO = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

export const fmtMonth = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("es-CO", {
    month: "long",
    year: "numeric",
  });

export const fmtShortDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("es-CO", {
    day: "numeric",
    month: "short",
  });

export const fmtDate = (iso: string) =>
  new Date(iso + "T12:00:00").toLocaleDateString("es-CO", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

// ---------- Agenda ----------
// "guided" = entrena con el profesor (ocupa su hora); "solo" = entrena por su cuenta.
export type Session = {
  id: string;
  userId: string;
  date: string;
  hour: number;
  mode: "guided" | "solo";
  routineId: string | null;
};

// Los datos de ejemplo se escribieron para la semana del 21 de septiembre de 2026;
// `seedData` los corre semanas completas para que siempre caigan en la semana actual.
const SEED_WEEK = "2026-09-21";
export const HOURS = Array.from({ length: 15 }, (_, i) => i + 6); // 6:00 – 20:00
export const DAY_NAMES = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"];

const sessions: Session[] = [
  {
    id: "s1",
    userId: "u1",
    date: "2026-09-21",
    hour: 7,
    mode: "guided",
    routineId: "r1",
  },
  {
    id: "s2",
    userId: "u1",
    date: "2026-09-23",
    hour: 7,
    mode: "guided",
    routineId: "r1",
  },
  {
    id: "s3",
    userId: "u1",
    date: "2026-09-25",
    hour: 18,
    mode: "solo",
    routineId: "r1",
  },
  {
    id: "s4",
    userId: "u1",
    date: "2026-09-26",
    hour: 8,
    mode: "solo",
    routineId: "r1",
  },
  {
    id: "s5",
    userId: "u1",
    date: "2026-09-28",
    hour: 7,
    mode: "guided",
    routineId: "r1",
  },
  {
    id: "s6",
    userId: "u1",
    date: "2026-09-30",
    hour: 7,
    mode: "guided",
    routineId: "r1",
  },
  {
    id: "s7",
    userId: "u2",
    date: "2026-09-21",
    hour: 18,
    mode: "guided",
    routineId: "r2",
  },
  {
    id: "s8",
    userId: "u2",
    date: "2026-09-23",
    hour: 18,
    mode: "guided",
    routineId: "r2",
  },
  {
    id: "s9",
    userId: "u2",
    date: "2026-09-25",
    hour: 18,
    mode: "guided",
    routineId: "r2",
  },
  {
    id: "s10",
    userId: "u3",
    date: "2026-09-22",
    hour: 7,
    mode: "guided",
    routineId: "r3",
  },
  {
    id: "s11",
    userId: "u3",
    date: "2026-09-24",
    hour: 7,
    mode: "guided",
    routineId: "r3",
  },
];

export const addDays = (iso: string, n: number) => {
  const d = new Date(iso + "T12:00:00");
  d.setDate(d.getDate() + n);
  return d.toISOString().slice(0, 10);
};
export const weekStart = (iso: string) =>
  addDays(iso, -((new Date(iso + "T12:00:00").getDay() + 6) % 7));
export const weekDays = (start: string) =>
  Array.from({ length: 7 }, (_, i) => addDays(start, i));
export const dayNum = (iso: string) => +iso.slice(8);
export const fmtHour = (h: number) =>
  `${h % 12 || 12}:00 ${h < 12 ? "am" : "pm"}`;
export const fmtWeek = (start: string) => {
  const a = new Date(start + "T12:00:00"),
    b = new Date(addDays(start, 6) + "T12:00:00");
  const m = (d: Date) => d.toLocaleDateString("es-CO", { month: "long" });
  return a.getMonth() === b.getMonth()
    ? `${a.getDate()} – ${b.getDate()} de ${m(b)}`
    : `${a.getDate()} de ${m(a)} – ${b.getDate()} de ${m(b)}`;
};

export function seedData(today: string) {
  const offset = Math.round(
    (Date.parse(weekStart(today)) - Date.parse(SEED_WEEK)) / 86_400_000,
  );
  const shift = <T extends { date: string }>(x: T): T => ({
    ...x,
    date: addDays(x.date, offset),
  });
  return {
    users: users.map((u) => ({
      ...u,
      since: addDays(u.since, offset),
      measurements: u.measurements.map(shift),
    })),
    sessions: sessions.map(shift),
    workoutHistory: workoutHistory.map(shift),
  };
}
