-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. Tabel Profil & Preferensi Onboarding
CREATE TABLE profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  username TEXT UNIQUE NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  preferred_track TEXT DEFAULT 'frontend', -- frontend | backend | algorithm | system_design
  default_language TEXT DEFAULT 'tsx',
  xp_points INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Tabel Kategori / Koleksi Repositori
CREATE TABLE collections (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  category_type TEXT NOT NULL, -- frontend_ui | backend_api | cli_devops | algorithm | database | architecture
  icon TEXT DEFAULT 'folder',
  is_public BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Tabel Materi / Snippet Utama
CREATE TABLE snippets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  collection_id UUID REFERENCES collections(id) ON DELETE CASCADE,
  author_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  difficulty TEXT CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')) DEFAULT 'Beginner',
  cli_install_cmd TEXT, -- Contoh: npm install lucide-react
  tags TEXT[] DEFAULT '{}',
  saves_count INTEGER DEFAULT 0,
  forks_count INTEGER DEFAULT 0,
  is_public BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Tabel Blok Kode Multi-Bahasa & Mode Visualisasi
CREATE TABLE code_blocks (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  snippet_id UUID REFERENCES snippets(id) ON DELETE CASCADE,
  step_order INTEGER DEFAULT 1,
  language TEXT NOT NULL, -- tsx | html | python | go | bash | sql | dbml | mermaid
  filename TEXT NOT NULL,
  code_content TEXT NOT NULL,
  execution_mode TEXT CHECK (
    execution_mode IN ('ui_preview', 'terminal_run', 'diagram_mermaid', 'diagram_erd', 'api_tester', 'static')
  ) NOT NULL,
  default_stdin TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Tabel Catatan Belajar per Baris (Inline Annotations)
CREATE TABLE code_annotations (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  block_id UUID REFERENCES code_blocks(id) ON DELETE CASCADE,
  line_number INTEGER NOT NULL,
  note_title TEXT NOT NULL,
  explanation TEXT NOT NULL
);

-- 6. Tabel Tantangan Kuis (Fill-in-the-Blank)
CREATE TABLE snippet_challenges (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  snippet_id UUID REFERENCES snippets(id) ON DELETE CASCADE,
  task_instruction TEXT NOT NULL,
  template_code TEXT NOT NULL, -- Gunakan placeholder seperti {{BLANK_1}}
  expected_answers JSONB NOT NULL, -- {"BLANK_1": "backdrop-blur-md"}
  xp_reward INTEGER DEFAULT 150
);

-- Aktifkan Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE collections ENABLE ROW LEVEL SECURITY;
ALTER TABLE snippets ENABLE ROW LEVEL SECURITY;
ALTER TABLE code_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE code_annotations ENABLE ROW LEVEL SECURITY;

-- Policy baca publik untuk konten yang ditandai is_public = true
CREATE POLICY "Public snippets are viewable by everyone"
  ON snippets FOR SELECT USING (is_public = TRUE OR auth.uid() = author_id);

CREATE POLICY "Code blocks follow snippet visibility"
  ON code_blocks FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM snippets
      WHERE snippets.id = code_blocks.snippet_id
      AND (snippets.is_public = TRUE OR snippets.author_id = auth.uid())
    )
  );