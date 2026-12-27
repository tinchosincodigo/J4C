begin;

alter table public.profiles
  add column phone text,
  add column preferred_timezone text not null default 'Europe/Madrid';

alter table public.clients
  add column display_name text not null default '',
  add column address_approx text not null default '',
  add column zone text check (zone in ('zona_1', 'zona_2', 'zona_3', 'zona_4'));

update public.clients
set display_name = name
where display_name = '';

alter table public.clients drop constraint clients_status_check;
alter table public.clients
  add constraint clients_status_check
  check (status in (
    'pending_invitation', 'invited', 'active', 'inactive',
    'previsita', 'paused', 'archived'
  ));

alter table public.client_private
  add column exact_address text not null default '',
  add column key_status text not null default 'pendiente'
    check (key_status in ('pendiente', 'en_custodia', 'devueltas')),
  add column veterinary_clinic jsonb not null default '{}'::jsonb
    check (jsonb_typeof(veterinary_clinic) = 'object'),
  add column emergency_protocol text not null default '';

alter table public.contact_requests
  add column service text not null default '',
  add column subject text not null default '',
  add column privacy_consent_at timestamptz,
  add column privacy_policy_version text;

alter table public.contact_requests
  add constraint contact_requests_service_length
    check (char_length(service) <= 120),
  add constraint contact_requests_subject_length
    check (char_length(subject) <= 120),
  add constraint contact_requests_privacy_consent_pair
    check ((privacy_consent_at is null) = (privacy_policy_version is null));

create table public.cats (
  id uuid primary key default gen_random_uuid(),
  client_id uuid not null references public.clients (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 120),
  photo_path text,
  sex text check (sex in ('female', 'male', 'unknown')),
  neutered boolean,
  birth_date date,
  estimated_age text,
  breed_appearance text not null default '',
  microchip_number text not null default '',
  weight_kg numeric(6, 2) check (weight_kg is null or weight_kg > 0),
  vaccination_status text not null default '',
  next_vaccine_due date,
  deworming_status text not null default '',
  next_deworming_due date,
  conditions_allergies text not null default '',
  has_written_vet_pauta boolean not null default false,
  vet_pauta_storage_path text,
  vet_pauta_valid_until date,
  medications jsonb not null default '[]'::jsonb
    check (jsonb_typeof(medications) = 'array'),
  diet_notes text not null default '',
  litter_notes text not null default '',
  temperament_stress text not null default '',
  play_enrichment text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.cats_private (
  cat_id uuid primary key references public.cats (id) on delete cascade,
  internal_notes text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create trigger set_cats_updated_at before update on public.cats
for each row execute function public.set_updated_at();
create trigger set_cats_private_updated_at before update on public.cats_private
for each row execute function public.set_updated_at();

alter table public.cats enable row level security;
alter table public.cats_private enable row level security;

create policy cats_admin_all on public.cats
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));
create policy cats_client_select_own on public.cats
for select to authenticated
using (
  exists (
    select 1
    from public.clients as client
    where client.id = cats.client_id
      and client.user_id = (select auth.uid())
  )
);
create policy cats_private_admin_all on public.cats_private
for all to authenticated
using ((select public.is_admin()))
with check ((select public.is_admin()));

revoke all on public.cats, public.cats_private from anon, authenticated;
grant select, insert, update, delete on public.cats, public.cats_private to authenticated;
grant all on public.cats, public.cats_private to service_role;
grant select on public.cats to authenticated;
grant usage on schema public to anon, authenticated, service_role;

insert into storage.buckets (id, name, public)
values ('cat-photos', 'cat-photos', false), ('vet-pautas', 'vet-pautas', false)
on conflict (id) do update set public = false;

create policy cat_photos_admin_all on storage.objects
for all to authenticated
using (bucket_id = 'cat-photos' and (select public.is_admin()))
with check (bucket_id = 'cat-photos' and (select public.is_admin()));
create policy cat_photos_client_read_own on storage.objects
for select to authenticated
using (
  bucket_id = 'cat-photos'
  and exists (
    select 1
    from public.clients as client
    where client.id::text = (storage.foldername(name))[1]
      and client.user_id = (select auth.uid())
  )
);
create policy vet_pautas_admin_all on storage.objects
for all to authenticated
using (bucket_id = 'vet-pautas' and (select public.is_admin()))
with check (bucket_id = 'vet-pautas' and (select public.is_admin()));

commit;
