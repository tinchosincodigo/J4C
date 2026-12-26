begin;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table public.profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'client' check (role in ('admin', 'client')),
  name text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contact_requests (
  id uuid primary key default gen_random_uuid(),
  channel text not null default 'website' check (channel in ('website', 'email', 'whatsapp')),
  name text not null check (char_length(btrim(name)) between 2 and 120),
  email text,
  phone text,
  message text not null default '' check (char_length(message) <= 3000),
  status text not null default 'new' check (status in ('new', 'approved', 'discarded')),
  reviewed_at timestamptz,
  reviewed_by uuid references public.profiles (user_id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint contact_requests_has_contact check (
    nullif(btrim(coalesce(email, '')), '') is not null
    or nullif(btrim(coalesce(phone, '')), '') is not null
  )
);

create table public.clients (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references public.profiles (user_id) on delete set null,
  source_request_id uuid unique references public.contact_requests (id) on delete set null,
  name text not null check (char_length(btrim(name)) between 2 and 160),
  email text,
  phone text,
  address text not null default '',
  agenda_enabled boolean not null default false,
  status text not null default 'pending_invitation'
    check (status in ('pending_invitation', 'invited', 'active', 'inactive')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.client_private (
  client_id uuid primary key references public.clients (id) on delete cascade,
  instructions text not null default '',
  emergency_contacts jsonb not null default '[]'::jsonb
    check (jsonb_typeof(emergency_contacts) = 'array'),
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.tags (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 60),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.client_tags (
  client_id uuid not null references public.clients (id) on delete cascade,
  tag_id uuid not null references public.tags (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (client_id, tag_id)
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  duration_minutes integer not null check (duration_minutes between 5 and 1440),
  travel_buffer_minutes integer not null default 0 check (travel_buffer_minutes between 0 and 1440),
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.checklist_items (
  id uuid primary key default gen_random_uuid(),
  client_id uuid references public.clients (id) on delete cascade,
  label text not null check (char_length(btrim(label)) between 1 and 200),
  position integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table private.contact_request_rate_limits (
  key_hash text primary key check (key_hash ~ '^[a-f0-9]{64}$'),
  window_started_at timestamptz not null,
  request_count integer not null check (request_count > 0)
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.profiles as profile
    where profile.user_id = (select auth.uid())
      and profile.role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated, service_role;

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := pg_catalog.now();
  return new;
end;
$$;

revoke all on function public.set_updated_at() from public, anon, authenticated;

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
    status = 'active',
    name = case
      when btrim(name) = '' then coalesce(nullif(btrim(new.raw_user_meta_data ->> 'name'), ''), name)
      else name
    end
  where lower(email) = lower(coalesce(new.email, ''))
    and (user_id is null or user_id = new.id);

  return new;
end;
$$;

revoke all on function public.handle_new_auth_user() from public, anon, authenticated;

create trigger set_profiles_updated_at before update on public.profiles
for each row execute function public.set_updated_at();
create trigger set_contact_requests_updated_at before update on public.contact_requests
for each row execute function public.set_updated_at();
create trigger set_clients_updated_at before update on public.clients
for each row execute function public.set_updated_at();
create trigger set_client_private_updated_at before update on public.client_private
for each row execute function public.set_updated_at();
create trigger set_tags_updated_at before update on public.tags
for each row execute function public.set_updated_at();
create trigger set_services_updated_at before update on public.services
for each row execute function public.set_updated_at();
create trigger set_checklist_items_updated_at before update on public.checklist_items
for each row execute function public.set_updated_at();
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_auth_user();

create or replace function public.consume_contact_request_rate_limit(
  p_key_hash text,
  p_limit integer default 5,
  p_window_seconds integer default 3600
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_count integer;
  v_expired boolean;
begin
  if p_key_hash !~ '^[a-f0-9]{64}$' or p_limit < 1 or p_window_seconds < 1 then
    raise exception 'Invalid rate limit parameters';
  end if;

  insert into private.contact_request_rate_limits as limits (
    key_hash, window_started_at, request_count
  ) values (p_key_hash, pg_catalog.now(), 1)
  on conflict (key_hash) do update
  set window_started_at = case
        when limits.window_started_at <= pg_catalog.now()
          - pg_catalog.make_interval(secs => p_window_seconds)
        then pg_catalog.now()
        else limits.window_started_at
      end,
      request_count = case
        when limits.window_started_at <= pg_catalog.now()
          - pg_catalog.make_interval(secs => p_window_seconds)
        then 1
        else limits.request_count + 1
      end
  returning request_count into v_count;

  return v_count <= p_limit;
end;
$$;

revoke all on function public.consume_contact_request_rate_limit(text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.consume_contact_request_rate_limit(text, integer, integer)
  to service_role;

alter table public.profiles enable row level security;
alter table public.contact_requests enable row level security;
alter table public.clients enable row level security;
alter table public.client_private enable row level security;
alter table public.tags enable row level security;
alter table public.client_tags enable row level security;
alter table public.services enable row level security;
alter table public.checklist_items enable row level security;
alter table private.contact_request_rate_limits enable row level security;

create policy profiles_select_own_or_admin on public.profiles
for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_admin()));

create policy contact_requests_admin_select on public.contact_requests
for select to authenticated
using ((select public.is_admin()));
create policy contact_requests_admin_update on public.contact_requests
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

create policy clients_select_own_or_admin on public.clients
for select to authenticated
using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy clients_admin_insert on public.clients
for insert to authenticated
with check ((select public.is_admin()));
create policy clients_admin_update on public.clients
for update to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));
create policy clients_admin_delete on public.clients
for delete to authenticated
using ((select public.is_admin()));

create policy client_private_admin_all on public.client_private
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));
create policy tags_admin_all on public.tags
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));
create policy client_tags_admin_all on public.client_tags
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));
create policy services_admin_all on public.services
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));
create policy checklist_items_admin_all on public.checklist_items
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

revoke all on all tables in schema public from anon, authenticated;
grant usage on schema public to anon, authenticated, service_role;
grant select on public.profiles to authenticated;
grant select, update on public.contact_requests to authenticated;
grant select, insert, update, delete on public.clients to authenticated;
grant select, insert, update, delete on public.client_private, public.tags,
  public.client_tags, public.services, public.checklist_items to authenticated;
grant all on all tables in schema public to service_role;
grant all on table private.contact_request_rate_limits to service_role;

create or replace function public.approve_contact_request(p_request_id uuid)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_request public.contact_requests%rowtype;
  v_client_id uuid;
begin
  if not (select public.is_admin()) then
    raise exception 'Only administrators can approve requests';
  end if;

  select * into v_request
  from public.contact_requests
  where id = p_request_id
  for update;

  if not found then
    raise exception 'Request not found';
  end if;

  if v_request.status = 'approved' then
    select id into v_client_id
    from public.clients
    where source_request_id = p_request_id;

    if v_client_id is null then
      raise exception 'Approved request has no client';
    end if;
    return v_client_id;
  end if;

  if v_request.status = 'discarded' then
    raise exception 'Discarded requests cannot be approved';
  end if;

  insert into public.clients (
    source_request_id, name, email, phone, status
  ) values (
    v_request.id, v_request.name, v_request.email, v_request.phone,
    'pending_invitation'
  )
  returning id into v_client_id;

  update public.contact_requests
  set status = 'approved', reviewed_at = pg_catalog.now(), reviewed_by = (select auth.uid())
  where id = p_request_id;

  insert into public.client_private (client_id)
  values (v_client_id);

  return v_client_id;
end;
$$;

revoke all on function public.approve_contact_request(uuid) from public, anon;
grant execute on function public.approve_contact_request(uuid) to authenticated, service_role;

create or replace function public.update_own_client_contact(
  p_name text,
  p_email text,
  p_phone text,
  p_address text
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_client_id uuid;
begin
  if (select auth.uid()) is null then
    raise exception 'Authentication required';
  end if;

  if char_length(btrim(p_name)) between 2 and 160
     and char_length(btrim(p_address)) <= 500
     and (p_email is null or char_length(p_email) <= 254)
     and (p_phone is null or char_length(p_phone) <= 40) then
    null;
  else
    raise exception 'Invalid contact data';
  end if;

  update public.clients
  set
    name = btrim(p_name),
    email = nullif(lower(btrim(p_email)), ''),
    phone = nullif(btrim(p_phone), ''),
    address = btrim(p_address)
  where user_id = (select auth.uid())
  returning id into v_client_id;

  if v_client_id is null then
    raise exception 'Client profile not found';
  end if;

  return v_client_id;
end;
$$;

revoke all on function public.update_own_client_contact(text, text, text, text)
  from public, anon;
grant execute on function public.update_own_client_contact(text, text, text, text)
  to authenticated;

commit;