-- Phase 8 launch hardening.
-- Run after phase2.sql, phase3_security.sql, phase4.sql, and phase7_launch.sql.
-- Member rows are private by user id. Operations access uses the existing JWT role helper.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.vault_activity (
  user_id uuid primary key references auth.users(id) on delete cascade,
  saved_allocations jsonb not null default '[]'::jsonb,
  inquiries jsonb not null default '[]'::jsonb,
  consignments jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.user_affinity (
  user_id uuid primary key references auth.users(id) on delete cascade,
  target_budget numeric,
  brand_weights jsonb not null default '{}'::jsonb,
  telemetry_logs jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.member_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text,
  category text,
  price numeric,
  price_band text,
  action text not null check (action in ('view', 'click', 'dwell', 'favorite', 'inquiry', 'reserve')),
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.firm_updates (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  category text,
  published boolean not null default false,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.allocations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  item_id text,
  item_name text,
  status text not null default 'pending',
  amount numeric,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.member_listing_intelligence (
  listing_id text primary key,
  serial text,
  provenance text,
  service_history text,
  allocation_margin text,
  reserve_value numeric,
  sourcing_notes text,
  updated_at timestamptz not null default now()
);

create table if not exists public.auth_rate_limits (
  key text primary key,
  window_started timestamptz not null default now(),
  attempts integer not null default 0
);

alter table public.auth_rate_limits enable row level security;

create or replace function public.consume_auth_rate_limit(p_key text, p_limit integer default 5, p_window_seconds integer default 900)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare current_row public.auth_rate_limits%rowtype;
begin
  select * into current_row from public.auth_rate_limits where key = lower(trim(p_key)) for update;
  if current_row is null or current_row.window_started + make_interval(secs => p_window_seconds) < now() then
    insert into public.auth_rate_limits(key, window_started, attempts) values (lower(trim(p_key)), now(), 1)
    on conflict (key) do update set window_started = now(), attempts = 1;
    return true;
  end if;
  if current_row.attempts >= p_limit then return false; end if;
  update public.auth_rate_limits set attempts = attempts + 1 where key = current_row.key;
  return true;
end;
$$;

revoke all on function public.consume_auth_rate_limit(text, integer, integer) from public;
grant execute on function public.consume_auth_rate_limit(text, integer, integer) to anon, authenticated;

create index if not exists member_events_user_created_idx on public.member_events(user_id, created_at desc);
create index if not exists allocations_user_created_idx on public.allocations(user_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.vault_activity enable row level security;
alter table public.user_affinity enable row level security;
alter table public.member_events enable row level security;
alter table public.firm_updates enable row level security;
alter table public.allocations enable row level security;
alter table public.member_listing_intelligence enable row level security;

drop policy if exists "Members read own profile" on public.profiles;
create policy "Members read own profile" on public.profiles for select using (auth.uid() = id or public.is_operations_user());
drop policy if exists "Members manage own profile" on public.profiles;
create policy "Members manage own profile" on public.profiles for insert with check (auth.uid() = id);
drop policy if exists "Members update own profile" on public.profiles;
create policy "Members update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);

drop policy if exists "Members manage own vault" on public.vault_activity;
create policy "Members manage own vault" on public.vault_activity for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Members manage own affinity" on public.user_affinity;
create policy "Members manage own affinity" on public.user_affinity for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Members read own events" on public.member_events;
create policy "Members read own events" on public.member_events for select using (auth.uid() = user_id or public.is_operations_user());
drop policy if exists "Members create own events" on public.member_events;
create policy "Members create own events" on public.member_events for insert with check (auth.uid() = user_id);
drop policy if exists "Published firm updates are member-readable" on public.firm_updates;
create policy "Published firm updates are member-readable" on public.firm_updates for select using (published = true and auth.uid() is not null);
drop policy if exists "Operations manage firm updates" on public.firm_updates;
create policy "Operations manage firm updates" on public.firm_updates for all using (public.is_operations_user()) with check (public.is_operations_user());
drop policy if exists "Members read own allocations" on public.allocations;
create policy "Members read own allocations" on public.allocations for select using (auth.uid() = user_id or public.is_operations_user());
drop policy if exists "Operations manage allocations" on public.allocations;
create policy "Operations manage allocations" on public.allocations for all using (public.is_operations_user()) with check (public.is_operations_user());
drop policy if exists "Members read member listing intelligence" on public.member_listing_intelligence;
create policy "Members read member listing intelligence" on public.member_listing_intelligence for select using (auth.uid() is not null or public.is_operations_user());
drop policy if exists "Operations manage member listing intelligence" on public.member_listing_intelligence;
create policy "Operations manage member listing intelligence" on public.member_listing_intelligence for all using (public.is_operations_user()) with check (public.is_operations_user());

-- The principal's House View and Capital Markets copy stay empty until approved content is supplied.
delete from public.house_view_posts where id::text in ('hvac-acquisitions', 'capital-positioning', 'luxury-margins');
delete from public.firm_pulse where content ilike '%HVAC%' or content ilike '%prediction market positioning%' or content ilike '%Nassau and Suffolk%';
