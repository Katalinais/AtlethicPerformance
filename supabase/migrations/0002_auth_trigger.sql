-- Crea la fila en public.users cuando se registra un usuario nuevo en auth.users.
-- Google llena raw_user_meta_data.full_name/name y avatar_url/picture;
-- el flujo de correo+contraseña no manda esos campos, quedan en null.
-- El rol siempre nace como 'client': nadie puede autoasignarse trainer/admin al registrarse.
create function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.users (id, email, full_name, avatar_url, role)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'name'),
    coalesce(new.raw_user_meta_data ->> 'avatar_url', new.raw_user_meta_data ->> 'picture'),
    'client'
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
