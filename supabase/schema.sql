-- Run this in the Supabase SQL editor after creating your project.
-- Create the admin account in Supabase Auth first, then insert its auth user id
-- into public.users with role = 'admin'.

create extension if not exists pgcrypto;

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  role text not null default 'user' check (role in ('admin', 'user')),
  created_at timestamptz not null default now()
);

create table if not exists public.responses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  section text not null check (section in ('activity', 'meeting')),
  activity_type text,
  meeting_type text,
  community_info jsonb not null default '{}'::jsonb,
  form_data jsonb not null default '{}'::jsonb,
  files jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists responses_created_at_idx on public.responses(created_at desc);
create index if not exists responses_section_idx on public.responses(section);
create index if not exists responses_activity_type_idx on public.responses(activity_type);
create index if not exists responses_meeting_type_idx on public.responses(meeting_type);
create index if not exists responses_community_name_idx
  on public.responses ((community_info->>'communityName'));

alter table public.users enable row level security;
alter table public.responses enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.users
    where id = auth.uid()
      and role = 'admin'
  );
$$;

drop policy if exists "Users can read their own profile" on public.users;
create policy "Users can read their own profile"
on public.users
for select
to authenticated
using (id = auth.uid());

drop policy if exists "Admins can read users" on public.users;
create policy "Admins can read users"
on public.users
for select
to authenticated
using (public.is_admin());

drop policy if exists "Public can submit responses" on public.responses;
create policy "Public can submit responses"
on public.responses
for insert
to anon
with check (true);

drop policy if exists "Admins can read responses" on public.responses;
create policy "Admins can read responses"
on public.responses
for select
to authenticated
using (public.is_admin());

drop policy if exists "Admins can update responses" on public.responses;
create policy "Admins can update responses"
on public.responses
for update
to authenticated
using (public.is_admin())
with check (public.is_admin());

insert into storage.buckets (id, name, public)
values ('uploads', 'uploads', true)
on conflict (id) do update set public = excluded.public;

drop policy if exists "Public can upload files" on storage.objects;
create policy "Public can upload files"
on storage.objects
for insert
to anon
with check (
  bucket_id = 'uploads'
  and lower(storage.extension(name)) in ('pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png', 'webp', 'gif')
);

drop policy if exists "Public can read uploaded files" on storage.objects;
create policy "Public can read uploaded files"
on storage.objects
for select
to anon, authenticated
using (bucket_id = 'uploads');

drop policy if exists "Admins can manage uploaded files" on storage.objects;
create policy "Admins can manage uploaded files"
on storage.objects
for all
to authenticated
using (bucket_id = 'uploads' and public.is_admin())
with check (bucket_id = 'uploads' and public.is_admin());

-- After creating an admin in Authentication > Users, connect it to RBAC:
-- insert into public.users (id, email, role)
-- values ('AUTH_USER_UUID_HERE', 'admin@example.com', 'admin')
-- on conflict (id) do update set role = 'admin', email = excluded.email;
