create or replace function public.activate_confirmed_client()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  update public.clients
  set status = 'active'
  where user_id = new.id and status = 'invited';
  return new;
end;
$$;

revoke all on function public.activate_confirmed_client() from public, anon, authenticated;

create trigger activate_confirmed_client
after update of email_confirmed_at on auth.users
for each row
when (old.email_confirmed_at is null and new.email_confirmed_at is not null)
execute function public.activate_confirmed_client();
