-- Add optional social-sharing overrides without changing existing SEO fields or records.
alter table public.blog
  add column if not exists social_image text,
  add column if not exists social_title text,
  add column if not exists social_description text;

alter table public.project
  add column if not exists social_image text,
  add column if not exists social_title text,
  add column if not exists social_description text;
