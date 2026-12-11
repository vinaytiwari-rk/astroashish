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
  is_visible boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.store_products (
  id text primary key,
  name text not null,
  collection text not null,
  price integer not null,
  price_formatted text not null,
  image text not null,
  specs text default '',
  care_and_origin text default '',
  is_visible boolean default true,
  created_at timestamptz default now()
);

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
  is_visible boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text default '',
  topic text default '',
  quote text not null,
  created_at timestamptz default now()
);

create table if not exists public.site_settings (
  id text primary key,
  settings jsonb not null default '{}'::jsonb,
  updated_at timestamptz default now()
);

create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  image text not null,
  caption text default '',
  category text default 'Sacred Moments',
  is_visible boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.social_posts (
  id uuid primary key default gen_random_uuid(),
  platform text not null,
  title text default '',
  url text not null,
  is_visible boolean default true,
  created_at timestamptz default now()
);

create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  type text not null default 'consultation',
  name text not null,
  phone text default '',
  topic text default '',
  details jsonb not null default '{}'::jsonb,
  image_url text default '',
  status text default 'New',
  created_at timestamptz default now()
);

create table if not exists public.articles (
  id text primary key,
  title text not null,
  category text default 'Jyotish',
  read_time text default '4 min read',
  image text default '',
  summary text default '',
  content text[] default '{}',
  links jsonb default '[]'::jsonb,
  is_visible boolean default true,
  created_at timestamptz default now()
);

alter table public.paintings add column if not exists is_visible boolean default true;
alter table public.store_products add column if not exists is_visible boolean default true;
alter table public.services add column if not exists is_visible boolean default true;

alter table public.paintings enable row level security;
alter table public.store_products enable row level security;
alter table public.services enable row level security;
alter table public.testimonials enable row level security;
alter table public.site_settings enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.social_posts enable row level security;
alter table public.enquiries enable row level security;
alter table public.articles enable row level security;

drop policy if exists "Public read paintings" on public.paintings;
drop policy if exists "Public read store_products" on public.store_products;
drop policy if exists "Public read services" on public.services;
drop policy if exists "Public read testimonials" on public.testimonials;
drop policy if exists "Public read site_settings" on public.site_settings;
drop policy if exists "Public read gallery_photos" on public.gallery_photos;
drop policy if exists "Public read social_posts" on public.social_posts;

drop policy if exists "Admin write paintings" on public.paintings;
drop policy if exists "Admin write store_products" on public.store_products;
drop policy if exists "Admin write services" on public.services;
drop policy if exists "Admin write testimonials" on public.testimonials;
drop policy if exists "Admin write site_settings" on public.site_settings;
drop policy if exists "Admin write gallery_photos" on public.gallery_photos;
drop policy if exists "Admin write social_posts" on public.social_posts;
drop policy if exists "Public insert enquiries" on public.enquiries;
drop policy if exists "Admin manage enquiries" on public.enquiries;
drop policy if exists "Public read articles" on public.articles;
drop policy if exists "Admin write articles" on public.articles;

create policy "Public read paintings" on public.paintings for select using (true);
create policy "Public read store_products" on public.store_products for select using (true);
create policy "Public read services" on public.services for select using (true);
create policy "Public read testimonials" on public.testimonials for select using (true);
create policy "Public read site_settings" on public.site_settings for select using (true);
create policy "Public read gallery_photos" on public.gallery_photos for select using (true);
create policy "Public read social_posts" on public.social_posts for select using (true);

create policy "Admin write paintings" on public.paintings for all to authenticated using (true) with check (true);
create policy "Admin write store_products" on public.store_products for all to authenticated using (true) with check (true);
create policy "Admin write services" on public.services for all to authenticated using (true) with check (true);
create policy "Admin write testimonials" on public.testimonials for all to authenticated using (true) with check (true);
create policy "Admin write site_settings" on public.site_settings for all to authenticated using (true) with check (true);
create policy "Admin write gallery_photos" on public.gallery_photos for all to authenticated using (true) with check (true);
create policy "Admin write social_posts" on public.social_posts for all to authenticated using (true) with check (true);
create policy "Public insert enquiries" on public.enquiries for insert to anon, authenticated with check (true);
create policy "Admin manage enquiries" on public.enquiries for all to authenticated using (true) with check (true);
create policy "Public read articles" on public.articles for select using (true);
create policy "Admin write articles" on public.articles for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public)
values ('astro-media', 'astro-media', true)
on conflict (id) do nothing;

drop policy if exists "Public read astro-media" on storage.objects;
drop policy if exists "Admin upload astro-media" on storage.objects;
drop policy if exists "Admin delete astro-media" on storage.objects;

create policy "Public read astro-media"
on storage.objects for select
using (bucket_id = 'astro-media');

create policy "Admin upload astro-media"
on storage.objects for insert to authenticated
with check (bucket_id = 'astro-media');

create policy "Admin delete astro-media"
on storage.objects for delete to authenticated
using (bucket_id = 'astro-media');
