-- ============================================================================
-- Lumen — database schema
-- ----------------------------------------------------------------------------
-- HOW TO RUN: Supabase dashboard → SQL Editor → New query → paste this whole
-- file → Run. Safe to re-run (uses "if not exists" / "drop policy if exists").
-- Every table is protected by Row Level Security so each user only ever sees
-- their own rows.
-- ============================================================================

-- ---------- profiles (1:1 with auth.users) ----------
create table if not exists public.profiles (
  id          uuid primary key references auth.users on delete cascade,
  full_name   text,
  target_role text,
  plan        text default 'free',
  created_at  timestamptz default now()
);

-- ---------- resumes ----------
create table if not exists public.resumes (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users on delete cascade,
  title      text,
  content    text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- ---------- job descriptions ----------
create table if not exists public.job_descriptions (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references auth.users on delete cascade,
  company    text,
  role       text,
  content    text,
  created_at timestamptz default now()
);

-- ---------- scans (ATS X-Ray results) ----------
create table if not exists public.scans (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users on delete cascade,
  resume_id   uuid references public.resumes on delete set null,
  jd_id       uuid references public.job_descriptions on delete set null,
  company     text,
  role        text,
  match_score int,
  keywords    jsonb default '[]'::jsonb,
  fixes       jsonb default '[]'::jsonb,
  created_at  timestamptz default now()
);

-- ---------- applications (tracker) ----------
create table if not exists public.applications (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references auth.users on delete cascade,
  company     text not null,
  role        text,
  match_score int,
  status      text default 'Applied',
  applied_on  date default current_date,
  created_at  timestamptz default now()
);

create index if not exists applications_user_idx on public.applications (user_id, applied_on desc);
create index if not exists scans_user_idx on public.scans (user_id, created_at desc);

-- ============================================================================
-- Row Level Security — each user can only touch their own rows
-- ============================================================================
alter table public.profiles          enable row level security;
alter table public.resumes           enable row level security;
alter table public.job_descriptions  enable row level security;
alter table public.scans             enable row level security;
alter table public.applications      enable row level security;

-- profiles: keyed by id (= auth.uid())
drop policy if exists "own profile" on public.profiles;
create policy "own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

-- helper: same owner-only policy for the user_id-keyed tables
drop policy if exists "own rows" on public.resumes;
create policy "own rows" on public.resumes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own rows" on public.job_descriptions;
create policy "own rows" on public.job_descriptions
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own rows" on public.scans;
create policy "own rows" on public.scans
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own rows" on public.applications;
create policy "own rows" on public.applications
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================================
-- Auto-create a profile row when a new user signs up
-- ============================================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============================================================================
-- keep resumes.updated_at fresh
-- ============================================================================
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists resumes_touch on public.resumes;
create trigger resumes_touch
  before update on public.resumes
  for each row execute function public.touch_updated_at();

-- ============================================================================
-- Campus / career-center demo leads (public form submissions)
-- ============================================================================
create table if not exists public.leads (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  work_email  text not null,
  institution text not null,
  role        text,
  cohort_size text,
  message     text,
  created_at  timestamptz default now()
);

alter table public.leads enable row level security;

-- Anyone (even logged-out visitors) may submit a lead, but nobody can read them
-- back through the public anon key — there is intentionally no SELECT policy.
drop policy if exists "anyone can submit a lead" on public.leads;
create policy "anyone can submit a lead" on public.leads
  for insert with check (true);
