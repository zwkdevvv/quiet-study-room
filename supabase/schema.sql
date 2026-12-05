-- Supabase schema for 조용한 나만의 공부방 (Quiet Study Room)
-- Run this SQL in your Supabase project's SQL Editor.

create table if not exists public.study_profiles (
  user_id uuid primary key references auth.users (id) on delete cascade,
  nickname text not null default '공부하는 다람쥐',
  gender text not null default 'female' check (gender in ('female', 'male')),
  coins integer not null default 10 check (coins >= 0),
  ad_date text not null default '',
  ad_count_today integer not null default 0 check (ad_count_today >= 0 and ad_count_today <= 5),
  sound_enabled boolean not null default true,
  lang text not null default 'ko' check (lang in ('ko', 'en')),
  rented_booth_id text null,
  rented_until bigint null,
  preferred_seat_id text null default 'O1',
  updated_at bigint not null default 0
);

alter table public.study_profiles enable row level security;

drop policy if exists "Users can read own study profile" on public.study_profiles;
create policy "Users can read own study profile"
  on public.study_profiles
  for select
  using (auth.uid() = user_id);

drop policy if exists "Users can insert own study profile" on public.study_profiles;
create policy "Users can insert own study profile"
  on public.study_profiles
  for insert
  with check (auth.uid() = user_id);

drop policy if exists "Users can update own study profile" on public.study_profiles;
create policy "Users can update own study profile"
  on public.study_profiles
  for update
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
