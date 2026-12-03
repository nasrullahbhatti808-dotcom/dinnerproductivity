-- Run this SQL in Supabase Dashboard > SQL Editor.
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) <= 100),
  email text not null check (char_length(email) <= 254),
  subject text not null check (char_length(subject) <= 150),
  message text not null check (char_length(message) between 10 and 4000),
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;

-- The API route uses the public anon key server-side. This policy allows
-- submissions only; it does not allow visitors to read saved messages.
grant insert on public.contact_messages to anon;
create policy "Public contact form can submit"
  on public.contact_messages
  for insert
  to anon
  with check (
    char_length(name) between 1 and 100
    and char_length(email) between 3 and 254
    and char_length(subject) between 1 and 150
    and char_length(message) between 10 and 4000
  );

-- Add rate limiting or CAPTCHA before production to mitigate spam.
