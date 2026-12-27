export type ExecutionMode =
  | 'ui_preview'
  | 'terminal_run'
  | 'diagram_mermaid'
  | 'diagram_erd'
  | 'api_tester'
  | 'static';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Profile {
  id: string;
  username: string;
  full_name: string | null;
  avatar_url: string | null;
  preferred_track: 'frontend' | 'backend' | 'algorithm' | 'system_design';
  default_language: string;
  xp_points: number;
  created_at: string;
}

export interface Collection {
  id: string;
  user_id: string;
  title: string;
  slug: string;
  category_type:
    | 'frontend_ui'
    | 'backend_api'
    | 'cli_devops'
    | 'algorithm'
    | 'database'
    | 'architecture';
  icon: string;
  is_public: boolean;
  created_at: string;
}

export interface CodeAnnotation {
  id: string;
  block_id: string;
  line_number: number;
  note_title: string;
  explanation: string;
}

export interface CodeBlock {
  id: string;
  snippet_id: string;
  step_order: number;
  language: string;
  filename: string;
  code_content: string;
  execution_mode: ExecutionMode;
  default_stdin: string | null;
  annotations?: CodeAnnotation[];
}

export interface SnippetChallenge {
  id: string;
  snippet_id: string;
  task_instruction: string;
  template_code: string;
  expected_answers: Record<string, string>;
  xp_reward: number;
}

export interface Snippet {
  id: string;
  collection_id: string;
  author_id: string | null;
  title: string;
  slug: string;
  description: string | null;
  difficulty: DifficultyLevel;
  cli_install_cmd: string | null;
  tags: string[];
  saves_count: number;
  forks_count: number;
  is_public: boolean;
  created_at: string;
  updated_at: string;
  code_blocks?: CodeBlock[];
  challenges?: SnippetChallenge[];
}