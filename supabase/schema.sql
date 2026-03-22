create table if not exists public.products (
  id text primary key,
  title text not null,
  category text not null,
  price numeric(10, 2) not null,
  old_price numeric(10, 2),
  rating numeric(2, 1) default 4.7,
  reviews_count integer default 0,
  badge text,
  short_description text,
  description text not null,
  images text[] default '{}',
  availability text default 'In Stock',
  customizable boolean default false,
  popularity integer default 50,
  is_new boolean default false,
  material text,
  featured boolean default false,
  best_seller boolean default false,
  created_at timestamptz default now()
);

alter table public.products enable row level security;

create policy "Public read access for products"
on public.products
for select
using (true);
