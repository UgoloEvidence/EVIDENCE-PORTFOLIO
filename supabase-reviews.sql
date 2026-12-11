-- Run this script in Supabase SQL Editor.
create table if not exists public.customer_reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null check (char_length(customer_name) between 2 and 80),
  rating int not null check (rating between 1 and 5),
  review_text text not null check (char_length(review_text) between 10 and 1200),
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  created_at timestamptz not null default now()
);
alter table public.customer_reviews enable row level security;
grant usage on schema public to anon, authenticated;
grant insert on public.customer_reviews to anon, authenticated;
grant select on public.customer_reviews to anon, authenticated;
grant update on public.customer_reviews to authenticated;
drop policy if exists "Anyone can submit a pending review" on public.customer_reviews;
create policy "Anyone can submit a pending review" on public.customer_reviews
for insert to anon, authenticated with check (status = 'pending');
drop policy if exists "Public can read approved reviews" on public.customer_reviews;
create policy "Public can read approved reviews" on public.customer_reviews
for select to anon, authenticated using (status = 'approved');
drop policy if exists "Admins can read all reviews" on public.customer_reviews;
create policy "Admins can read all reviews" on public.customer_reviews
for select to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
drop policy if exists "Admins can update reviews" on public.customer_reviews;
create policy "Admins can update reviews" on public.customer_reviews
for update to authenticated using ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin')
with check ((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin');
