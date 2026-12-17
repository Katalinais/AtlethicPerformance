-- ---------- Funciones auxiliares ----------
-- `security definer` + `search_path = ''` para que puedan leer public.users sin
-- quedar atrapadas por las propias políticas de RLS que ayudan a evaluar.

create function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1 from public.users where id = auth.uid() and role = 'admin'
  );
$$;

create function public.is_trainer()
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1 from public.users where id = auth.uid() and role = 'trainer'
  );
$$;

-- ¿El usuario autenticado es el entrenador asignado de `target_user_id`?
create function public.is_trainer_of(target_user_id uuid)
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1 from public.users
    where id = target_user_id and trainer_id = auth.uid()
  );
$$;

-- Dueño del dato, su entrenador, o admin. Se repite igual en measurements,
-- consents, workout_logs y workout_log_sets.
create function public.owns_or_trains(target_user_id uuid)
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select target_user_id = auth.uid()
    or public.is_admin()
    or public.is_trainer_of(target_user_id);
$$;

create function public.is_routine_owner(target_routine_id uuid)
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1 from public.routines
    where id = target_routine_id and created_by = auth.uid()
  );
$$;

-- ¿El cliente autenticado tiene (o tuvo) esta rutina asignada?
create function public.has_routine_assigned(target_routine_id uuid)
returns boolean
language sql
security definer
stable
set search_path = ''
as $$
  select exists (
    select 1 from public.routine_assignments
    where routine_id = target_routine_id and user_id = auth.uid()
  );
$$;

-- ---------- Bloqueo de escalada de rol ----------
-- Nadie puede cambiar su propio `role` o `trainer_id` por su cuenta; solo un admin.
create function public.prevent_role_escalation()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if (new.role is distinct from old.role or new.trainer_id is distinct from old.trainer_id)
     and not public.is_admin() then
    raise exception 'No tienes permiso para cambiar el rol o el entrenador asignado.';
  end if;
  return new;
end;
$$;

create trigger prevent_role_escalation_trigger
  before update on public.users
  for each row execute function public.prevent_role_escalation();

-- ---------- RLS ----------
alter table public.users enable row level security;
alter table public.consents enable row level security;
alter table public.measurements enable row level security;
alter table public.routines enable row level security;
alter table public.routine_exercises enable row level security;
alter table public.routine_assignments enable row level security;
alter table public.workout_logs enable row level security;
alter table public.workout_log_sets enable row level security;

-- users: cada quien lee/actualiza su fila; el entrenador lee a sus clientes; admin todo.
-- El propio UPDATE no permite cambiar role/trainer_id salvo admin (trigger de arriba).
create policy "users_select" on public.users
  for select to authenticated
  using (
    id = auth.uid()
    or public.is_admin()
    or (public.is_trainer() and trainer_id = auth.uid())
  );

create policy "users_update_own_or_admin" on public.users
  for update to authenticated
  using (id = auth.uid() or public.is_admin())
  with check (id = auth.uid() or public.is_admin());

-- consents: registro de aceptación, solo lectura + inserción (nunca se edita ni se borra).
-- El entrenador puede quedar fuera de este flujo por diseño: el consentimiento lo da
-- siempre el titular de los datos, aunque la lectura sí se comparte con su entrenador
-- (por ejemplo para verificar que ya aceptó el tratamiento de datos sensibles).
create policy "consents_select" on public.consents
  for select to authenticated
  using (public.owns_or_trains(user_id));

create policy "consents_insert_own" on public.consents
  for insert to authenticated
  with check (user_id = auth.uid() or public.is_admin());

-- measurements: el dueño lee/escribe lo suyo; el entrenador lee y escribe las de sus clientes.
create policy "measurements_select" on public.measurements
  for select to authenticated
  using (public.owns_or_trains(user_id));

create policy "measurements_insert" on public.measurements
  for insert to authenticated
  with check (public.owns_or_trains(user_id));

create policy "measurements_update" on public.measurements
  for update to authenticated
  using (public.owns_or_trains(user_id))
  with check (public.owns_or_trains(user_id));

-- workout_logs: igual que measurements.
create policy "workout_logs_select" on public.workout_logs
  for select to authenticated
  using (public.owns_or_trains(user_id));

create policy "workout_logs_insert" on public.workout_logs
  for insert to authenticated
  with check (public.owns_or_trains(user_id));

create policy "workout_logs_update" on public.workout_logs
  for update to authenticated
  using (public.owns_or_trains(user_id))
  with check (public.owns_or_trains(user_id));

-- workout_log_sets: no tiene user_id propio, se resuelve por su workout_log.
create policy "workout_log_sets_select" on public.workout_log_sets
  for select to authenticated
  using (
    exists (
      select 1 from public.workout_logs wl
      where wl.id = workout_log_sets.workout_log_id
        and public.owns_or_trains(wl.user_id)
    )
  );

create policy "workout_log_sets_insert" on public.workout_log_sets
  for insert to authenticated
  with check (
    exists (
      select 1 from public.workout_logs wl
      where wl.id = workout_log_sets.workout_log_id
        and public.owns_or_trains(wl.user_id)
    )
  );

create policy "workout_log_sets_update" on public.workout_log_sets
  for update to authenticated
  using (
    exists (
      select 1 from public.workout_logs wl
      where wl.id = workout_log_sets.workout_log_id
        and public.owns_or_trains(wl.user_id)
    )
  )
  with check (
    exists (
      select 1 from public.workout_logs wl
      where wl.id = workout_log_sets.workout_log_id
        and public.owns_or_trains(wl.user_id)
    )
  );

-- routines: el entrenador crea/edita las suyas; el cliente solo lee las que tiene asignadas.
create policy "routines_select" on public.routines
  for select to authenticated
  using (
    public.is_admin()
    or created_by = auth.uid()
    or public.has_routine_assigned(id)
  );

create policy "routines_insert" on public.routines
  for insert to authenticated
  with check (public.is_admin() or (public.is_trainer() and created_by = auth.uid()));

create policy "routines_update" on public.routines
  for update to authenticated
  using (public.is_admin() or (public.is_trainer() and created_by = auth.uid()))
  with check (public.is_admin() or (public.is_trainer() and created_by = auth.uid()));

-- routine_exercises: hereda el permiso de su rutina.
create policy "routine_exercises_select" on public.routine_exercises
  for select to authenticated
  using (
    public.is_admin()
    or public.is_routine_owner(routine_id)
    or public.has_routine_assigned(routine_id)
  );

create policy "routine_exercises_insert" on public.routine_exercises
  for insert to authenticated
  with check (public.is_admin() or (public.is_trainer() and public.is_routine_owner(routine_id)));

create policy "routine_exercises_update" on public.routine_exercises
  for update to authenticated
  using (public.is_admin() or (public.is_trainer() and public.is_routine_owner(routine_id)))
  with check (public.is_admin() or (public.is_trainer() and public.is_routine_owner(routine_id)));

create policy "routine_exercises_delete" on public.routine_exercises
  for delete to authenticated
  using (public.is_admin() or (public.is_trainer() and public.is_routine_owner(routine_id)));

-- routine_assignments: el entrenador gestiona las de sus clientes; el cliente lee las suyas.
create policy "routine_assignments_select" on public.routine_assignments
  for select to authenticated
  using (
    public.is_admin()
    or user_id = auth.uid()
    or (public.is_trainer() and public.is_trainer_of(user_id))
  );

create policy "routine_assignments_insert" on public.routine_assignments
  for insert to authenticated
  with check (
    public.is_admin()
    or (public.is_trainer() and public.is_trainer_of(user_id) and public.is_routine_owner(routine_id))
  );

create policy "routine_assignments_update" on public.routine_assignments
  for update to authenticated
  using (
    public.is_admin()
    or (public.is_trainer() and public.is_trainer_of(user_id) and public.is_routine_owner(routine_id))
  )
  with check (
    public.is_admin()
    or (public.is_trainer() and public.is_trainer_of(user_id) and public.is_routine_owner(routine_id))
  );
