-- Phase 10 launch closure.
-- Apply after phase8_launch_hardening.sql to enable the requested member-only listing data
-- and lock Firm Pulse publishing to the designated principal address.

alter table public.profiles
  add column if not exists avatar_url text;

alter table public.member_listing_intelligence
  add column if not exists papers_status text,
  add column if not exists previous_owner_count integer,
  add column if not exists vin text,
  add column if not exists accident_history text,
  add column if not exists service_record text,
  add column if not exists internal_allocation_margin numeric,
  add column if not exists trim_recommendation_note text;

create unique index if not exists favorites_account_item_unique
  on public.favorites(account_id, item_id);

drop policy if exists "Operations manage firm updates" on public.firm_updates;
drop policy if exists "Designated principal manages firm updates" on public.firm_updates;
create policy "Designated principal manages firm updates" on public.firm_updates
  for all
  using (lower(coalesce(auth.jwt()->>'email', '')) = 'dwaricawill@gmail.com')
  with check (lower(coalesce(auth.jwt()->>'email', '')) = 'dwaricawill@gmail.com');
