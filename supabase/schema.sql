-- =====================================================================
-- GAME PROGRESSION, DAILY TASKS, LEADERBOARDS & FLOCKS SCHEMA
-- Run this inside the Supabase SQL Editor
-- =====================================================================

-- 1. Player Profiles & Progression
create table if not exists public.profiles (
  id uuid references auth.users on delete cascade primary key,
  username text unique not null default ('Player_' || substr(md5(random()::text), 1, 6)),
  tier integer default 1,
  currency integer default 0,
  score bigint default 0,
  high_score bigint default 0,
  flock_id uuid,
  stage_flags jsonb default '{"seen_welcome": false, "seen_tier2": false, "seen_dailies": false, "seen_social": false}'::jsonb,
  last_login_date date default current_date,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

-- 2. Flocks (Clans / Groups)
create table if not exists public.flocks (
  id uuid default gen_random_uuid() primary key,
  name text unique not null,
  description text default 'Working together to climb the ranks!',
  total_flock_score bigint default 0,
  member_count integer default 1,
  created_at timestamp with time zone default timezone('utc'::text, now())
);

alter table public.profiles
  drop constraint if exists fk_flock,
  add constraint fk_flock
  foreign key (flock_id) references public.flocks(id) on delete set null;

-- 3. Flock Group Tasks
create table if not exists public.flock_tasks (
  id uuid default gen_random_uuid() primary key,
  flock_id uuid references public.flocks(id) on delete cascade,
  task_type text not null,
  target_value integer not null,
  current_value integer default 0,
  expires_at timestamp with time zone not null,
  completed boolean default false
);

-- 4. Daily Tasks Progress per Player
create table if not exists public.daily_tasks (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade,
  task_date date default current_date,
  task_key text not null,
  label text not null,
  progress integer default 0,
  goal integer not null,
  reward integer not null default 25,
  claimed boolean default false,
  unique(user_id, task_date, task_key)
);

-- 5. Global Leaderboard View (Fast & Indexed)
create index if not exists idx_profiles_high_score on public.profiles(high_score desc);

create or replace view public.global_leaderboard as
  select id, username, tier, high_score, flock_id
  from public.profiles
  order by high_score desc
  limit 100;

-- 6. Safe RPC to increment Flock Score (prevents client-side tampering)
create or replace function public.contribute_flock_score(p_flock_id uuid, p_amount bigint)
returns void
language plpgsql
security definer
as $$
begin
  update public.flocks
  set total_flock_score = total_flock_score + greatest(p_amount, 0)
  where id = p_flock_id;

  update public.flock_tasks
  set current_value = current_value + greatest(p_amount, 0),
      completed = (current_value + greatest(p_amount, 0) >= target_value)
  where flock_id = p_flock_id and completed = false and expires_at > now();
end;
$$;

-- 7. Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.flocks enable row level security;
alter table public.flock_tasks enable row level security;
alter table public.daily_tasks enable row level security;

create policy "Profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can insert own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

create policy "Flocks are viewable by everyone" on public.flocks for select using (true);
create policy "Authenticated users can create flocks" on public.flocks for insert with check (auth.role() = 'authenticated');

create policy "Flock tasks viewable by everyone" on public.flock_tasks for select using (true);

create policy "Users can view own daily tasks" on public.daily_tasks for select using (auth.uid() = user_id);
create policy "Users can insert own daily tasks" on public.daily_tasks for insert with check (auth.uid() = user_id);
create policy "Users can update own daily tasks" on public.daily_tasks for update using (auth.uid() = user_id);
