-- SnippetHub v2.1 Database Schema & Row Level Security (PostgreSQL / Supabase)

-- 0. Bersihkan trigger lama agar tidak bentrok saat dijalankan ulang
drop trigger if exists on_auth_user_created on auth.users;
drop function if exists public.handle_new_user();

-- 1. Tabel Profiles (terhubung ke auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  full_name text,
  avatar_url text,
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profil publik dapat dibaca semua orang" on public.profiles;
create policy "Profil publik dapat dibaca semua orang"
  on public.profiles for select using (true);

drop policy if exists "User dapat memperbarui profil sendiri" on public.profiles;
create policy "User dapat memperbarui profil sendiri"
  on public.profiles for update using (auth.uid() = id);

-- Trigger otomatis membuat profil saat user baru mendaftar
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 2. Tabel Snippets (Code Vault & Workspace)
create table if not exists public.snippets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  slug text not null unique,
  language text not null default 'typescript',
  category text not null default 'Utility',
  description text,
  code_content text not null default '',
  tags text[] default '{}',
  is_public boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.snippets enable row level security;

drop policy if exists "Snippet publik atau milik sendiri dapat dibaca" on public.snippets;
create policy "Snippet publik atau milik sendiri dapat dibaca"
  on public.snippets for select
  using (is_public = true or auth.uid() = user_id);

drop policy if exists "User terautentikasi dapat membuat snippet" on public.snippets;
create policy "User terautentikasi dapat membuat snippet"
  on public.snippets for insert
  with check (auth.uid() = user_id);

drop policy if exists "User hanya bisa mengedit snippet miliknya" on public.snippets;
create policy "User hanya bisa mengedit snippet miliknya"
  on public.snippets for update
  using (auth.uid() = user_id);

drop policy if exists "User hanya bisa menghapus snippet miliknya" on public.snippets;
create policy "User hanya bisa menghapus snippet miliknya"
  on public.snippets for delete
  using (auth.uid() = user_id);

-- 3. Tabel Diagrams (Mermaid Flowchart, Stack Chain, & DBML ERD)
create table if not exists public.diagrams (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  module_type text not null check (module_type in ('algorithm', 'chain', 'database')),
  title text not null,
  slug text not null unique,
  definition_code text not null default '',
  associated_code text default '',
  is_public boolean not null default true,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.diagrams enable row level security;

drop policy if exists "Diagram publik atau milik sendiri dapat dibaca" on public.diagrams;
create policy "Diagram publik atau milik sendiri dapat dibaca"
  on public.diagrams for select
  using (is_public = true or auth.uid() = user_id);

drop policy if exists "User terautentikasi dapat membuat diagram" on public.diagrams;
create policy "User terautentikasi dapat membuat diagram"
  on public.diagrams for insert
  with check (auth.uid() = user_id);

drop policy if exists "User hanya bisa mengedit diagram miliknya" on public.diagrams;
create policy "User hanya bisa mengedit diagram miliknya"
  on public.diagrams for update
  using (auth.uid() = user_id);

drop policy if exists "User hanya bisa menghapus diagram miliknya" on public.diagrams;
create policy "User hanya bisa menghapus diagram miliknya"
  on public.diagrams for delete
  using (auth.uid() = user_id);
-- 4. Tabel Quiz Progress (Riwayat Poin & Penyelesaian Kuis Per Akun)
create table if not exists public.quiz_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  question_id text not null,
  track text not null,
  language text not null,
  level text not null,
  selected_option integer not null,
  is_correct boolean not null default false,
  points_earned integer not null default 0,
  updated_at timestamptz default now(),
  unique (user_id, question_id)
);

alter table public.quiz_progress enable row level security;

drop policy if exists "User dapat membaca progres kuis sendiri" on public.quiz_progress;
create policy "User dapat membaca progres kuis sendiri"
  on public.quiz_progress for select
  using (auth.uid() = user_id);

drop policy if exists "User dapat menyimpan progres kuis sendiri" on public.quiz_progress;
create policy "User dapat menyimpan progres kuis sendiri"
  on public.quiz_progress for insert
  with check (auth.uid() = user_id);

drop policy if exists "User dapat memperbarui progres kuis sendiri" on public.quiz_progress;
create policy "User dapat memperbarui progres kuis sendiri"
  on public.quiz_progress for update
  using (auth.uid() = user_id);
