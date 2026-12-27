create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (user_id, name, role)
  values (
    new.id,
    coalesce(nullif(btrim(new.raw_user_meta_data ->> 'name'), ''), ''),
    'client'
  )
  on conflict (user_id) do nothing;

  update public.clients
  set
    user_id = new.id,
    status = case when new.email_confirmed_at is null then 'invited' else 'active' end,
    name = case
      when btrim(name) = '' then coalesce(nullif(btrim(new.raw_user_meta_data ->> 'name'), ''), name)
      else name
    end
  where lower(email) = lower(coalesce(new.email, ''))
    and (user_id is null or user_id = new.id);

  return new;
end;
$$;
