-- Bucket privado para fotos corporales. Ruta de cada objeto: {user_id}/{uuid}.jpg
insert into storage.buckets (id, name, public)
values ('body-photos', 'body-photos', false)
on conflict (id) do nothing;

-- El dueño sube y lee su propia carpeta ({user_id}/...).
create policy "body_photos_owner_select" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'body-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

create policy "body_photos_owner_insert" on storage.objects
  for insert to authenticated
  with check (
    bucket_id = 'body-photos'
    and (storage.foldername(name))[1] = auth.uid()::text
  );

-- El entrenador lee (no sube) la carpeta de sus clientes.
create policy "body_photos_trainer_select" on storage.objects
  for select to authenticated
  using (
    bucket_id = 'body-photos'
    and public.is_trainer_of(((storage.foldername(name))[1])::uuid)
  );

create policy "body_photos_admin_select" on storage.objects
  for select to authenticated
  using (bucket_id = 'body-photos' and public.is_admin());
