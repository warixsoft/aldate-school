-- Aldate: notices and absences for a small primary school.

create extension if not exists "pgcrypto";

create table public.profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null,
  email text,
  role text not null default 'parent' check (role in ('parent', 'staff')),
  created_at timestamptz not null default now()
);

create table public.notices (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  posted_at timestamptz not null default now()
);

create table public.absences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  child_name text not null,
  day date not null,
  reason text not null,
  created_at timestamptz not null default now()
);

create index absences_day_idx on public.absences (day);
create index absences_user_idx on public.absences (user_id);

alter table public.profiles enable row level security;
alter table public.notices enable row level security;
alter table public.absences enable row level security;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'staff');
$$;

create policy "profiles self or staff" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "profiles self update" on public.profiles for update using (id = auth.uid());
create policy "notices readable" on public.notices for select using (true);
create policy "absences self or staff" on public.absences for select
  using (user_id = auth.uid() or public.is_staff());
create policy "absences insert self" on public.absences for insert
  with check (user_id = auth.uid());

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, email, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'parent')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute procedure public.handle_new_user();

create or replace function public.report_absence(
  child text,
  day date,
  reason text
) returns uuid language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  aid uuid;
begin
  if uid is null then raise exception 'Not signed in'; end if;
  if length(trim(child)) < 2 then raise exception 'Child name is missing'; end if;
  insert into public.absences (user_id, child_name, day, reason)
  values (uid, trim(child), day, trim(reason))
  returning id into aid;
  return aid;
end;
$$;

grant execute on function public.report_absence(text, date, text) to authenticated;
grant execute on function public.is_staff() to authenticated;
