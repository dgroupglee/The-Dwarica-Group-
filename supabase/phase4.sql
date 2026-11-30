-- Phase 4 House View, Track Record, and LP inventory support.
create table if not exists public.house_view_posts (
  id uuid primary key default gen_random_uuid(), title text not null, body text not null,
  category text check (category in ('macro', 'acquisition', 'trade', 'asset')),
  published boolean not null default false, created_at timestamptz not null default now()
);
alter table public.house_view_posts enable row level security;
drop policy if exists "Authenticated users can read published posts" on public.house_view_posts;
create policy "Authenticated users can read published posts" on public.house_view_posts for select using (auth.role() = 'authenticated' and published = true);

create table if not exists public.track_record (
  id uuid primary key default gen_random_uuid(), date text not null, category text,
  description text not null, return_label text, published boolean not null default true, created_at timestamptz not null default now()
);
alter table public.track_record enable row level security;
drop policy if exists "Published track record is public" on public.track_record;
create policy "Published track record is public" on public.track_record for select using (published = true);

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(), brand text not null, model text not null, reference text,
  price numeric, category text not null, listing_type text, available boolean not null default true,
  ship_days integer, condition text, created_at timestamptz not null default now()
);
alter table public.listings enable row level security;
drop policy if exists "Available listings are public" on public.listings;
create policy "Available listings are public" on public.listings for select using (available = true);
