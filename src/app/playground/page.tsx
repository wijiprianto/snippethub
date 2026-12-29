'use client';

import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Lightbulb,
  Trophy,
  SlidersHorizontal,
  ArrowRight,
  FileCode2,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '@/lib/csVaultData';

const TRACK_OPTIONS = [
  'Semua Bidang',
  'Web Development',
  'Mobile App Dev',
  'Cyber Security',
  'Backend & Cloud',
  'Logic & Algorithms',
  'Database & System',
];

const LEVEL_OPTIONS = ['Semua Level', 'Pemula', 'Menengah', 'Mahir'];

export default function QuizArenaPage() {
  const [selectedTrack, setSelectedTrack] = useState<string>('Semua Bidang');
  const [selectedLang, setSelectedLang] = useState<string>('Semua Bahasa');
  const [selectedLevel, setSelectedLevel] = useState<string>('Semua Level');

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [totalPoints, setTotalPoints] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const availableLanguages = useMemo(() => {
    const base =
      selectedTrack === 'Semua Bidang'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.track === selectedTrack);
    const unique = Array.from(new Set(base.map((q) => q.language)));
    return ['Semua Bahasa', ...unique];
  }, [selectedTrack]);

  const filteredQuestions = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      const matchTrack = selectedTrack === 'Semua Bidang' || q.track === selectedTrack;
      const matchLang = selectedLang === 'Semua Bahasa' || q.language === selectedLang;
      const matchLevel = selectedLevel === 'Semua Level' || q.level === selectedLevel;
      return matchTrack && matchLang && matchLevel;
    });
  }, [selectedTrack, selectedLang, selectedLevel]);

  const maxPossiblePoints = useMemo(
    () => filteredQuestions.reduce((acc, q) => acc + q.points, 0),
    [filteredQuestions]
  );

  const resetProgress = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setTotalPoints(0);
    setCorrectCount(0);
    setFinished(false);
  };

  const handleTrackChange = (val: string) => {
    setSelectedTrack(val);
    setSelectedLang('Semua Bahasa');
    resetProgress();
  };

  const handleLangChange = (val: string) => {
    setSelectedLang(val);
    resetProgress();
  };

  const handleLevelChange = (val: string) => {
    setSelectedLevel(val);
    resetProgress();
  };

  const currentQuestion = filteredQuestions[currentIdx];

  const handleChooseOption = (idx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(idx);
    if (idx === currentQuestion.correctIndex) {
      setTotalPoints((p) => p + currentQuestion.points);
      setCorrectCount((c) => c + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < filteredQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row min-h-[calc(100vh-56px)]">
      {/* Left Sidebar: Quiz List & Filter Controls */}
      <aside className="w-full lg:w-[270px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-zinc-200 p-4 space-y-6">
        <div className="space-y-2">
          <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Quiz Challenges ({filteredQuestions.length})
          </p>
          <div className="max-h-60 overflow-y-auto space-y-0.5 pr-1">
            {filteredQuestions.map((q, idx) => {
              const active = idx === currentIdx && !finished;
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setCurrentIdx(idx);
                    setSelectedOption(null);
                    setFinished(false);
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-r-lg border-l-2 transition cursor-pointer ${
                    active
                      ? 'border-blue-600 bg-blue-50/70 text-blue-950'
                      : 'border-transparent text-zinc-600 hover:bg-zinc-50'
                  }`}
                >
                  <span
                    className={`block text-[11px] font-semibold ${
                      active ? 'text-blue-700' : 'text-zinc-800'
                    }`}
                  >
                    Quiz {String(idx + 1).padStart(2, '0')} • +{q.points} XP
                  </span>
                  <span className="block text-[11px] text-zinc-500 truncate">{q.question}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filter Controls */}
        <div className="pt-4 border-t border-zinc-200 space-y-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filter Evaluasi
          </p>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-zinc-700">Bidang Spesialisasi</span>
            <select
              value={selectedTrack}
              onChange={(e) => handleTrackChange(e.target.value)}
              className="w-full h-8 rounded-lg bg-zinc-50 border border-zinc-200 px-2.5 text-xs text-zinc-800 focus:border-blue-500 focus:outline-none"
            >
              {TRACK_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-zinc-700">Bahasa / Teknologi</span>
            <select
              value={selectedLang}
              onChange={(e) => handleLangChange(e.target.value)}
              className="w-full h-8 rounded-lg bg-zinc-50 border border-zinc-200 px-2.5 text-xs text-zinc-800 focus:border-blue-500 focus:outline-none"
            >
              {availableLanguages.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-medium text-zinc-700">Tingkat Kesulitan</span>
            <select
              value={selectedLevel}
              onChange={(e) => handleLevelChange(e.target.value)}
              className="w-full h-8 rounded-lg bg-zinc-50 border border-zinc-200 px-2.5 text-xs text-zinc-800 focus:border-blue-500 focus:outline-none"
            >
              {LEVEL_OPTIONS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv === 'Pemula'
                    ? 'Pemula (+10 XP)'
                    : lv === 'Menengah'
                    ? 'Menengah (+20 XP)'
                    : lv === 'Mahir'
                    ? 'Mahir (+30 XP)'
                    : lv}
                </option>
              ))}
            </select>
          </label>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-5 sm:p-8 space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-200">
          <div className="space-y-1">
            <nav className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span>Playground</span>
              <span>/</span>
              <span>Interactive Challenges</span>
              {currentQuestion && !finished && (
                <>
                  <span>/</span>
                  <span className="text-zinc-700 font-medium">
                    Quiz #{String(currentIdx + 1).padStart(2, '0')}
                  </span>
                </>
              )}
            </nav>

            <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
              Quiz &amp; Interactive Evaluation
            </h1>

            <p className="text-xs text-zinc-500">
              Pemula (+10 XP) • Menengah (+20 XP) • Mahir (+30 XP)
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-600" />
              <div className="text-xs">
                <span className="text-amber-800 font-medium">Score: </span>
                <strong className="font-mono text-amber-950">
                  {totalPoints} / {maxPossiblePoints} XP
                </strong>
              </div>
            </div>

            <button
              onClick={resetProgress}
              className="h-9 px-3 rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 inline-flex items-center gap-1.5 transition cursor-pointer shrink-0 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5 text-zinc-500" />
              Reset
            </button>
          </div>
        </header>

        {filteredQuestions.length === 0 ? (
          <div className="bg-white rounded-xl border border-zinc-200 p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-zinc-900">
              Tidak ada soal untuk kombinasi filter tersebut
            </p>
            <p className="text-xs text-zinc-500">
              Ubah pilihan bahasa atau tingkat kesulitan di panel kiri untuk menampilkan soal.
            </p>
            <button
              onClick={() => {
                setSelectedLang('Semua Bahasa');
                setSelectedLevel('Semua Level');
                resetProgress();
              }}
              className="h-9 px-4 rounded-lg bg-zinc-900 text-white text-xs font-medium cursor-pointer"
            >
              Atur Ulang Filter
            </button>
          </div>
        ) : finished ? (
          <div className="bg-white rounded-xl border border-zinc-200 p-10 text-center space-y-4 max-w-xl mx-auto shadow-2xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Evaluasi Selesai
            </span>

            <h2 className="text-2xl font-bold text-zinc-950">
              Perolehan Skor: {totalPoints} / {maxPossiblePoints} XP
            </h2>

            <p className="text-xs text-zinc-600">
              Anda menjawab benar <strong>{correctCount}</strong> dari{' '}
              <strong>{filteredQuestions.length}</strong> pertanyaan.
            </p>

            <button
              onClick={resetProgress}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium transition cursor-pointer shrink-0 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Ulangi Sesi Kuis
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Left Question Card */}
            <article className="xl:col-span-7 bg-white rounded-xl border border-zinc-200 p-6 shadow-2xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-blue-600">
                  Challenge #{String(currentIdx + 1).padStart(2, '0')} of {filteredQuestions.length}
                </span>

                <div className="flex items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-700 text-[11px] font-medium">
                    {currentQuestion.track}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-sky-50 text-sky-700 font-mono text-[11px] font-medium">
                    {currentQuestion.language}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 text-[11px] font-medium">
                    {currentQuestion.level} (+{currentQuestion.points} XP)
                  </span>
                </div>
              </div>

              <h2 className="text-base sm:text-lg font-semibold text-zinc-950 leading-snug">
                {currentQuestion.question}
              </h2>

              <div className="space-y-2.5">
                {currentQuestion.options.map((opt: string, idx: number) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const isSelected = idx === selectedOption;

                  let cardStyle =
                    'bg-white text-zinc-800 border-zinc-200 hover:border-zinc-300 hover:bg-zinc-50';
                  if (isAnswered) {
                    if (isCorrect) {
                      cardStyle =
                        'bg-emerald-50/80 text-emerald-950 border-emerald-500 font-medium';
                    } else if (isSelected) {
                      cardStyle = 'bg-rose-50/80 text-rose-950 border-rose-400 font-medium';
                    } else {
                      cardStyle = 'bg-zinc-50/50 text-zinc-400 border-zinc-200';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleChooseOption(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-[13px] transition flex items-center justify-between gap-3 cursor-pointer ${cardStyle}`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="font-mono font-semibold text-zinc-500">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{opt}</span>
                      </span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      )}
                      {isAnswered && isSelected && !isCorrect && (
                        <XCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-xl bg-blue-50/60 border border-blue-200 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-900">
                    <Lightbulb className="w-4 h-4 text-blue-600" />
                    Pembahasan Konsep (
                    {selectedOption === currentQuestion.correctIndex
                      ? `+${currentQuestion.points} XP`
                      : '+0 XP'}
                    )
                  </div>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    {currentQuestion.simpleExplanation}
                  </p>
                  <div className="flex justify-end">
                    <button
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-1.5 h-8 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition cursor-pointer shrink-0 whitespace-nowrap"
                    >
                      {currentIdx + 1 < filteredQuestions.length
                        ? 'Pertanyaan Berikutnya'
                        : 'Lihat Rekap Skor'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </article>

            {/* Right Code Reference Card */}
            <aside className="xl:col-span-5 rounded-xl bg-[#0F172A] border border-slate-800 shadow-sm overflow-hidden">
              <div className="h-10 px-3.5 bg-[#1E293B]/70 border-b border-slate-800 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-200">
                  <FileCode2 className="w-3.5 h-3.5 text-sky-400" />
                  snippet_context.{currentQuestion.language.toLowerCase()}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-[10px]">
                  ● Context Ready
                </span>
              </div>

              <div className="p-4 font-mono text-xs text-slate-200 leading-6 overflow-x-auto">
                {currentQuestion.codeSnippet ? (
                  <pre className="whitespace-pre">{currentQuestion.codeSnippet}</pre>
                ) : (
                  <p className="text-slate-400">
                    // Pertanyaan konseptual untuk {currentQuestion.track} ({currentQuestion.language}).
                    {'\n'}// Pilih jawaban pada kartu di sebelah kiri untuk melihat penjelasan detail.
                  </p>
                )}
              </div>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}