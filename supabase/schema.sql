-- chabu-board: 초기 스키마
-- Supabase Dashboard → SQL Editor 에서 한 번에 실행

-- =============================================================
-- 1. profiles (auth.users 와 1:1, 공개 프로필 정보)
-- =============================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text not null,
  avatar_url text,
  bio text default '',
  twitter text,
  pixiv text,
  postype text,
  created_at timestamptz default now() not null
);

-- 새로운 auth.users 행이 생기면 자동으로 빈 profile 생성
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    coalesce(
      new.raw_user_meta_data->>'username',
      'user_' || substr(new.id::text, 1, 8)
    ),
    coalesce(
      new.raw_user_meta_data->>'display_name',
      new.raw_user_meta_data->>'username',
      'Anonymous'
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =============================================================
-- 2. posts
-- =============================================================
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  category text not null check (category in ('bunyang', 'request', 'commission')),
  title text not null,
  body text not null default '',
  images text[] not null default '{}',
  tags text[] not null default '{}',
  price_type text not null default 'paid' check (price_type in ('free','paid','negotiable')),
  price integer,
  status text not null default 'open' check (status in ('open','closed')),
  character_meta jsonb,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

create index if not exists posts_category_created_idx
  on public.posts (category, created_at desc);
create index if not exists posts_author_idx
  on public.posts (author_id, created_at desc);

-- =============================================================
-- 3. comments
-- =============================================================
create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz default now() not null
);

create index if not exists comments_post_idx
  on public.comments (post_id, created_at);

-- =============================================================
-- 4. likes (사용자×게시글 unique)
-- =============================================================
create table if not exists public.likes (
  user_id uuid not null references public.profiles(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz default now() not null,
  primary key (user_id, post_id)
);

-- =============================================================
-- 5. RLS
-- =============================================================
alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;

-- profiles: 누구나 조회, 본인만 수정
drop policy if exists "profiles_select_all" on public.profiles;
create policy "profiles_select_all" on public.profiles
  for select using (true);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- posts: 누구나 조회, 로그인 사용자만 작성/본인만 수정·삭제
drop policy if exists "posts_select_all" on public.posts;
create policy "posts_select_all" on public.posts
  for select using (true);

drop policy if exists "posts_insert_auth" on public.posts;
create policy "posts_insert_auth" on public.posts
  for insert with check (auth.uid() = author_id);

drop policy if exists "posts_update_own" on public.posts;
create policy "posts_update_own" on public.posts
  for update using (auth.uid() = author_id);

drop policy if exists "posts_delete_own" on public.posts;
create policy "posts_delete_own" on public.posts
  for delete using (auth.uid() = author_id);

-- comments: 누구나 조회, 로그인 사용자만 작성/본인만 삭제
drop policy if exists "comments_select_all" on public.comments;
create policy "comments_select_all" on public.comments
  for select using (true);

drop policy if exists "comments_insert_auth" on public.comments;
create policy "comments_insert_auth" on public.comments
  for insert with check (auth.uid() = author_id);

drop policy if exists "comments_delete_own" on public.comments;
create policy "comments_delete_own" on public.comments
  for delete using (auth.uid() = author_id);

-- likes: 누구나 조회, 본인만 추가/삭제
drop policy if exists "likes_select_all" on public.likes;
create policy "likes_select_all" on public.likes
  for select using (true);

drop policy if exists "likes_insert_own" on public.likes;
create policy "likes_insert_own" on public.likes
  for insert with check (auth.uid() = user_id);

drop policy if exists "likes_delete_own" on public.likes;
create policy "likes_delete_own" on public.likes
  for delete using (auth.uid() = user_id);

-- =============================================================
-- 6. Storage 버킷: post-images (Dashboard에서 생성 권장)
--    SQL로도 가능하지만 Storage 권한이 다르니 Dashboard 안내 참고
-- =============================================================
insert into storage.buckets (id, name, public)
values ('post-images', 'post-images', true)
on conflict (id) do nothing;

drop policy if exists "post_images_read" on storage.objects;
create policy "post_images_read" on storage.objects
  for select using (bucket_id = 'post-images');

drop policy if exists "post_images_insert" on storage.objects;
create policy "post_images_insert" on storage.objects
  for insert with check (
    bucket_id = 'post-images' and auth.role() = 'authenticated'
  );

drop policy if exists "post_images_delete_own" on storage.objects;
create policy "post_images_delete_own" on storage.objects
  for delete using (
    bucket_id = 'post-images' and owner = auth.uid()
  );
