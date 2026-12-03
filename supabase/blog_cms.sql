-- Dinner Productivity CMS schema and security policies.
-- Run the complete script in Supabase SQL Editor. Safe to re-run.

create table if not exists public.cms_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.authors (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  bio text,
  avatar_url text,
  website text,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content text not null default '',
  featured_image text,
  category text,
  category_id uuid references public.categories(id) on delete set null,
  author_id uuid references public.authors(id) on delete set null,
  author_name text,
  tags text[] not null default '{}',
  seo_title text,
  meta_description text,
  focus_keyword text,
  status text not null default 'draft' check (status in ('draft','published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Add new fields to an existing installation without removing existing article data.
alter table public.articles add column if not exists category_id uuid references public.categories(id) on delete set null;
alter table public.articles add column if not exists author_id uuid references public.authors(id) on delete set null;
alter table public.articles add column if not exists author_name text;
alter table public.articles add column if not exists created_at timestamptz not null default now();

create index if not exists articles_status_published_at_idx on public.articles(status, published_at desc);
create index if not exists articles_category_id_idx on public.articles(category_id);
create index if not exists articles_author_id_idx on public.articles(author_id);

alter table public.cms_admins enable row level security;
alter table public.articles enable row level security;
alter table public.categories enable row level security;
alter table public.authors enable row level security;

-- Admin identity is visible only to its owner, enabling the client-side admin gate.
drop policy if exists "Admins can read their admin record" on public.cms_admins;
create policy "Admins can read their admin record" on public.cms_admins
for select to authenticated using (user_id = auth.uid());

-- Articles: published content is public; all article management is admin-only.
drop policy if exists "Anyone can read published articles" on public.articles;
create policy "Anyone can read published articles" on public.articles
for select to anon, authenticated using (status = 'published' or exists (select 1 from public.cms_admins where user_id = auth.uid()));
drop policy if exists "Admins can insert articles" on public.articles;
create policy "Admins can insert articles" on public.articles
for insert to authenticated with check (exists (select 1 from public.cms_admins where user_id = auth.uid()));
drop policy if exists "Admins can update articles" on public.articles;
create policy "Admins can update articles" on public.articles
for update to authenticated using (exists (select 1 from public.cms_admins where user_id = auth.uid()))
with check (exists (select 1 from public.cms_admins where user_id = auth.uid()));
drop policy if exists "Admins can delete articles" on public.articles;
create policy "Admins can delete articles" on public.articles
for delete to authenticated using (exists (select 1 from public.cms_admins where user_id = auth.uid()));

-- Categories: public can read active labels; only admins can manage them.
drop policy if exists "Public can read active categories" on public.categories;
create policy "Public can read active categories" on public.categories
for select to anon, authenticated using (is_active or exists (select 1 from public.cms_admins where user_id = auth.uid()));
drop policy if exists "Admins can manage categories" on public.categories;
create policy "Admins can manage categories" on public.categories
for all to authenticated using (exists (select 1 from public.cms_admins where user_id = auth.uid()))
with check (exists (select 1 from public.cms_admins where user_id = auth.uid()));

-- Authors: public can read active author profiles; only admins can manage them.
drop policy if exists "Public can read active authors" on public.authors;
create policy "Public can read active authors" on public.authors
for select to anon, authenticated using (is_active or exists (select 1 from public.cms_admins where user_id = auth.uid()));
drop policy if exists "Admins can manage authors" on public.authors;
create policy "Admins can manage authors" on public.authors
for all to authenticated using (exists (select 1 from public.cms_admins where user_id = auth.uid()))
with check (exists (select 1 from public.cms_admins where user_id = auth.uid()));

-- Public image bucket. Only authenticated CMS admins can upload, update or delete.
insert into storage.buckets (id, name, public)
values ('article-images', 'article-images', true)
on conflict (id) do update set public = true;
drop policy if exists "Public can view article images" on storage.objects;
create policy "Public can view article images" on storage.objects
for select to anon, authenticated using (bucket_id = 'article-images');
drop policy if exists "CMS admins can upload article images" on storage.objects;
create policy "CMS admins can upload article images" on storage.objects
for insert to authenticated with check (bucket_id = 'article-images' and exists (select 1 from public.cms_admins where user_id = auth.uid()));
drop policy if exists "CMS admins can update article images" on storage.objects;
create policy "CMS admins can update article images" on storage.objects
for update to authenticated using (bucket_id = 'article-images' and exists (select 1 from public.cms_admins where user_id = auth.uid()))
with check (bucket_id = 'article-images' and exists (select 1 from public.cms_admins where user_id = auth.uid()));
drop policy if exists "CMS admins can delete article images" on storage.objects;
create policy "CMS admins can delete article images" on storage.objects
for delete to authenticated using (bucket_id = 'article-images' and exists (select 1 from public.cms_admins where user_id = auth.uid()));

-- After creating your admin user in Supabase Authentication > Users, run this separately.
-- Replace the email with your own admin login email:
-- insert into public.cms_admins (user_id)
-- select id from auth.users where email = 'YOUR_ADMIN_LOGIN_EMAIL'
-- on conflict (user_id) do nothing;
