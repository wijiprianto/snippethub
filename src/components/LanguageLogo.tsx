'use client';

import React from 'react';
import { Code2, Terminal } from 'lucide-react';

interface LanguageLogoProps {
  language: string;
  className?: string;
}

function resolveLanguageKey(language: string): string {
  const key = language.trim().toLowerCase();
  const map: Record<string, string> = {
    golang: 'go',
    py: 'python',
    ts: 'typescript',
    js: 'javascript',
    'c++': 'cpp',
    'c plus plus': 'cpp',
    rs: 'rust',
    sh: 'bash',
    shell: 'bash',
    zsh: 'bash',
    htm: 'html',
    mmd: 'mermaid',
    postgres: 'sql',
    postgresql: 'sql',
    mysql: 'sql',
    sqlite: 'sql',
  };
  return map[key] ?? key;
}

export function LanguageLogo({ language, className = 'w-4 h-4' }: LanguageLogoProps) {
  const key = resolveLanguageKey(language);
  const cls = `${className} shrink-0`;

  switch (key) {
    case 'go':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path d="M4.2 12.2c0-3.6 2.8-6.4 6.6-6.4h2.5c3.5 0 6.5 2.4 6.5 5.8 0 3.7-2.8 6.6-6.7 6.6H10.8c-3.7 0-6.6-2.5-6.6-6z" fill="#00ADD8" />
          <circle cx="10.2" cy="11.6" r="2.5" fill="#FFFFFF" />
          <circle cx="10.8" cy="11.6" r="1.1" fill="#0F172A" />
          <circle cx="15.8" cy="11.6" r="2.5" fill="#FFFFFF" />
          <circle cx="16.4" cy="11.6" r="1.1" fill="#0F172A" />
          <ellipse cx="13.2" cy="14.2" rx="1.3" ry="0.9" fill="#0F172A" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path d="M11.9 2c-4 0-3.8 1.7-3.8 1.7v2h3.9v.6H6.7C4.1 6.3 2 8.2 2 11.9s1.9 5.5 4.3 5.5h1.6v-2.6c0-2.4 2-4.4 4.4-4.4h4.2c2.1 0 3.8-1.7 3.8-3.8V4.6C20.2 2.9 17.7 2 11.9 2zm-2.1 1.4a.85.85 0 1 1 0 1.7.85.85 0 0 1 0-1.7z" fill="#3776AB" />
          <path d="M12.1 22c4 0 3.8-1.7 3.8-1.7v-2h-3.9v-.6h5.3c2.6 0 4.7-1.9 4.7-5.6s-1.9-5.5-4.3-5.5h-1.6v2.6c0 2.4-2 4.4-4.4 4.4H7.9c-2.1 0-3.8 1.7-3.8 3.8v5.7c0 1.7 2.5 2.6 8 2.6zm2.1-1.4a.85.85 0 1 1 0-1.7.85.85 0 0 1 0 1.7z" fill="#FFD43B" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#3178C6" />
          <text x="12.2" y="16.6" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">TS</text>
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.2" fill="#F7DF1E" />
          <text x="14.2" y="17.8" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">JS</text>
        </svg>
      );
    case 'html':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path d="M4 2.5h16l-1.5 16.5L12 21.5 5.5 19 4 2.5z" fill="#E34F26" />
          <path d="M12 4.2v15.4l5-1.4L18.2 4.2H12z" fill="#EF652A" />
          <path d="M8.2 8.2h7.8l-.2 2.2H10l.2 2.2h5.4l-.5 5.3-3.1.9-3.1-.9-.2-2.3h2.1l.1 1 1.2.3 1.2-.3.1-1.6H8.5l-.3-5.9z" fill="#FFFFFF" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="12" rx="10.2" ry="6.8" fill="#777BB4" />
          <text x="12" y="14.6" textAnchor="middle" fill="#FFFFFF" fontSize="6.8" fontWeight="800" fontStyle="italic" fontFamily="ui-sans-serif, system-ui, sans-serif">php</text>
        </svg>
      );
    case 'rust':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <circle cx="12" cy="12" r="6.8" fill="none" stroke="#B7410E" strokeWidth="2.4" />
          <circle cx="12" cy="12" r="2.7" fill="#B7410E" />
          <path d="M12 2.2v2.4M12 19.4v2.4M2.2 12h2.4M19.4 12h2.4M5.1 5.1l1.7 1.7M17.2 17.2l1.7 1.7M18.9 5.1l-1.7 1.7M6.8 17.2l-1.7 1.7" stroke="#B7410E" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'cpp':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#00599C" />
          <text x="12" y="14.6" textAnchor="middle" fill="#FFFFFF" fontSize="6.3" fontWeight="800" fontFamily="ui-sans-serif, system-ui, sans-serif">C++</text>
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <path d="M10.5 3.2c1.4 1.6-1.2 2.8.2 4.5" stroke="#E76F00" strokeWidth="1.7" strokeLinecap="round" fill="none" />
          <path d="M14 4.2c1 1.2-.8 2.2.2 3.5" stroke="#E76F00" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          <path d="M6.5 10.5h10v4.4a3.2 3.2 0 0 1-3.2 3.2H9.7a3.2 3.2 0 0 1-3.2-3.2v-4.4z" fill="#5382A1" />
          <path d="M16.5 11.4h1.6a2 2 0 0 1 0 4h-1.6" stroke="#5382A1" strokeWidth="1.8" fill="none" />
          <path d="M5.5 20.2h12" stroke="#E76F00" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'dart':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <polygon points="12,3 20,11 20,18 13,18 5,10" fill="#0175C2" />
          <polygon points="12,3 12,11 20,11" fill="#13B9FD" opacity="0.85" />
          <polygon points="5,10 12,11 13,18" fill="#02569B" />
        </svg>
      );
    case 'kotlin':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <defs>
            <linearGradient id="ktGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E44857" />
              <stop offset="50%" stopColor="#C711E1" />
              <stop offset="100%" stopColor="#7F52FF" />
            </linearGradient>
          </defs>
          <polygon points="3.5,3.5 20.5,3.5 12,12 20.5,20.5 3.5,20.5" fill="url(#ktGrad)" />
        </svg>
      );
    case 'swift':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#F05138" />
          <path d="M7 15.8c3.4 2 7.9 1.6 10.6-1.7-2 .5-4 .2-5.8-.7 2.4-.3 4.6-1.7 5.9-3.9-1.7.8-3.5 1.1-5.3.7 1.5-1.3 2.5-3.1 2.9-5.1-1.8 1.9-4.3 3.5-7.2 4.1 1.1 1.3 2.3 2.4 3.7 3.3-2.3-.2-4.4-1.1-6.1-2.6.8 1.6 2.1 2.9 3.6 3.8z" fill="#FFFFFF" />
        </svg>
      );
    case 'sql':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <ellipse cx="12" cy="6.2" rx="7.2" ry="3.2" fill="#336791" />
          <path d="M4.8 6.2v4.6c0 1.8 3.2 3.2 7.2 3.2s7.2-1.4 7.2-3.2V6.2" fill="#4A89B8" />
          <path d="M4.8 10.8v6.8c0 1.8 3.2 3.2 7.2 3.2s7.2-1.4 7.2-3.2v-6.8" fill="#2B5B84" />
          <ellipse cx="12" cy="10.8" rx="7.2" ry="2.4" fill="#69A2CE" opacity="0.55" />
        </svg>
      );
    case 'dbml':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="3" y="3.5" width="18" height="17" rx="3.5" fill="#0EA5E9" />
          <rect x="6.5" y="7.5" width="11" height="3.2" rx="1" fill="#FFFFFF" />
          <rect x="6.5" y="13" width="6.5" height="3.2" rx="1" fill="#E0F2FE" />
          <path d="M13.8 14.6h3.7" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'mermaid':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-hidden="true">
          <rect x="3" y="4.5" width="6.5" height="5" rx="1.5" fill="#EC4899" />
          <rect x="14.5" y="4.5" width="6.5" height="5" rx="1.5" fill="#8B5CF6" />
          <rect x="8.7" y="14.5" width="6.6" height="5" rx="1.5" fill="#06B6D4" />
          <path d="M9.5 7h5M17.8 9.5v2.5c0 1-.8 1.8-1.8 1.8h-.7M6.2 9.5v2.5c0 1 .8 1.8 1.8 1.8h.7" stroke="#64748B" strokeWidth="1.5" fill="none" />
        </svg>
      );
    case 'bash':
      return <Terminal className={`${cls} text-zinc-700`} aria-hidden="true" />;
    default:
      return <Code2 className={`${cls} text-zinc-500`} aria-hidden="true" />;
  }
}
