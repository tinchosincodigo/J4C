begin;

insert into public.clients (id, name, email)
values ('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Familia de prueba', 'invitacion@example.test');

insert into auth.users (
  id, instance_id, aud, role, email, raw_app_meta_data, raw_user_meta_data, created_at, updated_at
) values (
  '33333333-3333-3333-3333-333333333333', '00000000-0000-0000-0000-000000000000',
  'authenticated', 'authenticated', 'invitacion@example.test',
  '{"provider":"email","providers":["email"]}', '{"name":"Familia de prueba"}', now(), now()
);

do $$
begin
  if (select status from public.clients where id = 'cccccccc-cccc-cccc-cccc-cccccccccccc') <> 'invited' then
    raise exception 'An unconfirmed invitation must not activate a client';
  end if;
end;
$$;

update auth.users set email_confirmed_at = now()
where id = '33333333-3333-3333-3333-333333333333';

do $$
begin
  if (select status from public.clients where id = 'cccccccc-cccc-cccc-cccc-cccccccccccc') <> 'active' then
    raise exception 'Confirming the invitation must activate the client';
  end if;
end;
$$;

rollback;
