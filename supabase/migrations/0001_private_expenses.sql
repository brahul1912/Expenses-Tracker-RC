-- Private account data. Admins can manage profiles but cannot read financial rows.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  avatar_path text,
  role text not null default 'member' check (role in ('admin', 'member')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  kind text not null check (kind in ('income', 'expense')),
  amount numeric(12,2) not null check (amount > 0),
  category text not null,
  payment_method text not null default 'Other',
  occurred_on date not null default current_date,
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.vehicles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null default 'My vehicle',
  model text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(user_id)
);

create table if not exists public.fuel_logs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  vehicle_id uuid not null references public.vehicles(id) on delete cascade,
  occurred_on date not null default current_date,
  odometer numeric(12,1) not null check (odometer >= 0),
  litres numeric(10,3) not null check (litres >= 0),
  amount numeric(12,2) not null check (amount >= 0),
  is_full boolean not null default false,
  note text not null default '',
  created_at timestamptz not null default now()
);

create index if not exists expenses_user_date_idx on public.expenses(user_id, occurred_on desc);
create index if not exists fuel_logs_user_date_idx on public.fuel_logs(user_id, occurred_on desc);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'admin');
$$;

create or replace function public.create_profile_for_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles(id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1)));
  insert into public.vehicles(user_id, name, model)
  values (new.id, 'My vehicle', '');
  return new;
end;
$$;
drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile after insert on auth.users
for each row execute procedure public.create_profile_for_new_user();

alter table public.profiles enable row level security;
alter table public.expenses enable row level security;
alter table public.vehicles enable row level security;
alter table public.fuel_logs enable row level security;

drop policy if exists "profiles own or admin read" on public.profiles;
create policy "profiles own or admin read" on public.profiles for select to authenticated
using (id = auth.uid() or public.is_admin());
drop policy if exists "profile owner edits safe fields" on public.profiles;
create policy "profile owner edits safe fields" on public.profiles for update to authenticated
using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists "expenses private to owner" on public.expenses;
create policy "expenses private to owner" on public.expenses for all to authenticated
using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "vehicles private to owner" on public.vehicles;
create policy "vehicles private to owner" on public.vehicles for all to authenticated
using (user_id = auth.uid()) with check (user_id = auth.uid());
drop policy if exists "fuel private to owner" on public.fuel_logs;
create policy "fuel private to owner" on public.fuel_logs for all to authenticated
using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Users may edit display_name/avatar_path only through the application; role is never sent from the UI.
revoke update on public.profiles from authenticated;
grant update (display_name, avatar_path, updated_at) on public.profiles to authenticated;

insert into storage.buckets(id, name, public, file_size_limit, allowed_mime_types)
values ('avatars', 'avatars', false, 5242880, array['image/jpeg','image/png','image/webp'])
on conflict (id) do nothing;
drop policy if exists "avatar owner reads" on storage.objects;
create policy "avatar owner reads" on storage.objects for select to authenticated
using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatar owner uploads" on storage.objects;
create policy "avatar owner uploads" on storage.objects for insert to authenticated
with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatar owner updates" on storage.objects;
create policy "avatar owner updates" on storage.objects for update to authenticated
using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text)
with check (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "avatar owner deletes" on storage.objects;
create policy "avatar owner deletes" on storage.objects for delete to authenticated
using (bucket_id = 'avatars' and (storage.foldername(name))[1] = auth.uid()::text);
