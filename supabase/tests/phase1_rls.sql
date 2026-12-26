-- Fase 1: aislamiento ficticio de perfiles, agenda y fichas.
-- Ejecutar tras supabase db reset.

begin;

insert into auth.users (
  id, instance_id, aud, role, email, encrypted_password,
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) values
  ('11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'cliente-a@example.test', 'test', now(), '{"provider":"email","providers":["email"]}', '{"name":"Cliente A"}', now(), now()),
  ('22222222-2222-2222-2222-222222222222', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'cliente-b@example.test', 'test', now(), '{"provider":"email","providers":["email"]}', '{"name":"Cliente B"}', now(), now());

insert into public.clients (id, user_id, name, email, status)
values
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Cliente A', 'cliente-a@example.test', 'active'),
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '22222222-2222-2222-2222-222222222222', 'Cliente B', 'cliente-b@example.test', 'active');

set role authenticated;
select set_config('request.jwt.claim.sub', '22222222-2222-2222-2222-222222222222', false);

do $$
declare
  visible_count integer;
begin
  select count(*) into visible_count
  from public.clients
  where id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
  if visible_count <> 0 then
    raise exception 'RLS failure: client B can see client A';
  end if;
end;
$$;

reset role;
set role authenticated;
select set_config('request.jwt.claim.sub', '11111111-1111-1111-1111-111111111111', false);

update public.clients
set agenda_enabled = true
where id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

select public.update_own_client_contact(
  'Cliente A Actualizado',
  'cliente-a@example.test',
  '600111111',
  'Calle Ficticia 1'
);

reset role;

select count(*) as agenda_values_left_true
from public.clients
where id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
  and agenda_enabled = true;

rollback;
