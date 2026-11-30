-- Co-principal material is isolated from client-facing tables and routes.
create table if not exists public.principal_operations (
  id uuid primary key default gen_random_uuid(),
  created_by uuid not null references public.profiles(id) on delete cascade,
  deal_notes text,
  seller_finance_structure jsonb,
  wholesale_baseline numeric,
  created_at timestamptz not null default now()
);

alter table public.principal_operations enable row level security;
drop policy if exists "Co-principals only" on public.principal_operations;
create policy "Co-principals only" on public.principal_operations
  for all using (
    (auth.jwt()->'app_metadata'->>'role') = 'co_principal'
    or lower(auth.jwt()->>'email') in ('dwaricawill@gmail.com', 'diondwarica@gmail.com')
  )
  with check (
    (auth.jwt()->'app_metadata'->>'role') = 'co_principal'
    or lower(auth.jwt()->>'email') in ('dwaricawill@gmail.com', 'diondwarica@gmail.com')
  );
