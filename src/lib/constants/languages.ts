export interface LanguageConfig {
  id: string;
  label: string;
  extension: string;
  pistonLanguage?: string;
  pistonVersion?: string;
  badgeColor: string;
}

export const SUPPORTED_LANGUAGES: Record<string, LanguageConfig> = {
  html: {
    id: 'html',
    label: 'HTML + Tailwind',
    extension: '.html',
    badgeColor: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  },
  tsx: {
    id: 'tsx',
    label: 'React (TSX)',
    extension: '.tsx',
    pistonLanguage: 'typescript',
    pistonVersion: '5.0.3',
    badgeColor: 'text-sky-400 bg-sky-500/10 border-sky-500/30',
  },
  python: {
    id: 'python',
    label: 'Python 3',
    extension: '.py',
    pistonLanguage: 'python',
    pistonVersion: '3.10.0',
    badgeColor: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/30',
  },
  go: {
    id: 'go',
    label: 'Go (Golang)',
    extension: '.go',
    pistonLanguage: 'go',
    pistonVersion: '1.16.2',
    badgeColor: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  },
  cpp: {
    id: 'cpp',
    label: 'C++',
    extension: '.cpp',
    pistonLanguage: 'c++',
    pistonVersion: '10.2.0',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  },
  bash: {
    id: 'bash',
    label: 'Bash / CLI',
    extension: '.sh',
    pistonLanguage: 'bash',
    pistonVersion: '5.2.0',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  },
  sql: {
    id: 'sql',
    label: 'PostgreSQL / SQL',
    extension: '.sql',
    badgeColor: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/30',
  },
  dbml: {
    id: 'dbml',
    label: 'DBML Schema',
    extension: '.dbml',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
  },
  mermaid: {
    id: 'mermaid',
    label: 'Mermaid Diagram',
    extension: '.mmd',
    badgeColor: 'text-pink-400 bg-pink-500/10 border-pink-500/30',
  },
};