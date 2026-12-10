-- Run this entire script once in Supabase Dashboard -> SQL Editor -> New Query -> Run

-- 1. Vastu Paintings Table
create table if not exists public.paintings (
  id text primary key,
  title text not null,
  subtitle text default '',
  category text default 'Vastu Painting',
  direction text default '',
  image text not null,
  benefit text default '',
  craft_type text default 'Original handmade & custom-made',
  medium text default 'Acrylic on Canvas',
  size_orientation text default '24" × 36" (Landscape)',
  price text not null,
  price_num integer default 5999,
  frame_option text default 'Available',
  customization text default 'Custom size & energy tuning available',
  vastu_placement text default '',
  care_instructions text default 'Dust gently with a dry microfiber cloth.',
  whatsapp_text text default '',
  created_at timestamptz default now()
);

-- 2. Spiritual Store Products Table
create table if not exists public.store_products (
  id text primary key,
  name text not null,
  collection text not null,
  price integer not null,
  price_formatted text not null,
  image text not null,
  specs text default '',
  care_and_origin text default '',
  created_at timestamptz default now()
);

-- 3. Services Table
create table if not exists public.services (
  id text primary key,
  title text not null,
  hindi_tag text default '',
  badge text default 'Consultation',
  category_group text default 'Vedic & Prashna',
  image text not null,
  description text not null,
  highlights text[] default '{}',
  booking_needs text default '',
  whatsapp_text text default '',
  created_at timestamptz default now()
);

-- 4. Testimonials Table
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text default '',
  topic text default '',
  quote text not null,
  created_at timestamptz default now()
);

-- Enable Row Level Security (RLS)
alter table public.paintings enable row level security;
alter table public.store_products enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;

-- Public Read Policies (Anyone visiting the website can view)
create policy "Public read paintings" on public.paintings for select using (true);
create policy "Public read store_products" on public.store_products for select using (true);
create policy "Public read services" on public.services for select using (true);
create policy "Public read testimonials" on public.testimonials for select using (true);

-- Authenticated Admin Write Policies (Only signed-in Admin can Add/Edit/Delete)
create policy "Admin write paintings" on public.paintings for all to authenticated using (true) with check (true);
create policy "Admin write store_products" on public.store_products for all to authenticated using (true) with check (true);
create policy "Admin write services" on public.services for all to authenticated using (true) with check (true);
create policy "Admin write testimonials" on public.testimonials for all to authenticated using (true) with check (true);

-- 5. Storage Bucket for Uploaded Paintings & Product Photos
insert into storage.buckets (id, name, public)
values ('astro-media', 'astro-media', true)
on conflict (id) do nothing;

create policy "Public read astro-media"
on storage.objects for select
using (bucket_id = 'astro-media');

create policy "Admin upload astro-media"
on storage.objects for insert to authenticated
with check (bucket_id = 'astro-media');

create policy "Admin delete astro-media"
on storage.objects for delete to authenticated
using (bucket_id = 'astro-media');
