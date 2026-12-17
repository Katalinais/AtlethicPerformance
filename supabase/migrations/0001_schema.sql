-- Perfil ligado a auth.users
create table public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  email text,
  avatar_url text,
  role text not null default 'client' check (role in ('client','trainer','admin')),
  trainer_id uuid references public.users(id),      -- entrenador asignado al cliente
  onboarding_completed boolean not null default false,
  created_at timestamptz not null default now()
);

-- Consentimientos (Ley 1581 de 2012). Se guarda cada aceptación con su versión.
create table public.consents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  kind text not null check (kind in ('privacy_policy','sensitive_data')),
  version text not null,
  accepted_at timestamptz not null default now()
);

create table public.measurements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  recorded_by uuid references public.users(id),
  recorded_at timestamptz not null default now(),
  weight_kg numeric(5,2),
  height_cm numeric(5,1),
  body_fat_pct numeric(4,1),
  chest_cm numeric(5,1),
  waist_cm numeric(5,1),
  hip_cm numeric(5,1),
  arm_cm numeric(5,1),
  thigh_cm numeric(5,1),
  photo_path text,               -- ruta en el bucket privado, NO una URL pública
  notes text
);

create table public.routines (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  created_by uuid not null references public.users(id),
  created_at timestamptz not null default now()
);

create table public.routine_exercises (
  id uuid primary key default gen_random_uuid(),
  routine_id uuid not null references public.routines(id) on delete cascade,
  exercise_name text not null,
  target_sets int not null check (target_sets > 0),
  target_reps text not null,     -- permite "8-12"
  target_load_kg numeric(6,2),
  rest_seconds int,
  notes text,
  order_index int not null default 0
);

create table public.routine_assignments (
  id uuid primary key default gen_random_uuid(),
  routine_id uuid not null references public.routines(id) on delete cascade,
  user_id uuid not null references public.users(id) on delete cascade,
  assigned_by uuid references public.users(id),
  assigned_at timestamptz not null default now(),
  active boolean not null default true
);

create table public.workout_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  routine_id uuid references public.routines(id) on delete set null,
  performed_at timestamptz not null default now(),
  notes text
);

create table public.workout_log_sets (
  id uuid primary key default gen_random_uuid(),
  workout_log_id uuid not null references public.workout_logs(id) on delete cascade,
  routine_exercise_id uuid references public.routine_exercises(id) on delete set null,
  set_number int not null,
  reps_done int,
  load_kg_done numeric(6,2)
);

-- Índices para los patrones de lectura más comunes (ficha de cliente, históricos).
create index measurements_user_id_recorded_at_idx on public.measurements (user_id, recorded_at desc);
create index routine_exercises_routine_id_idx on public.routine_exercises (routine_id, order_index);
create index routine_assignments_user_id_idx on public.routine_assignments (user_id);
create index routine_assignments_routine_id_idx on public.routine_assignments (routine_id);
create index workout_logs_user_id_performed_at_idx on public.workout_logs (user_id, performed_at desc);
create index workout_log_sets_workout_log_id_idx on public.workout_log_sets (workout_log_id);
create index users_trainer_id_idx on public.users (trainer_id);
