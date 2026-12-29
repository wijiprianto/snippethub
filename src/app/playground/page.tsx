'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Lightbulb,
  Trophy,
  SlidersHorizontal,
  ArrowRight,
  FileCode2,
  History,
  BookOpenCheck,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '@/lib/csVaultData';
import { createClient } from '@/lib/supabase/client';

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

interface SavedAnswerRecord {
  question_id: string;
  track: string;
  language: string;
  level: string;
  selected_option: number;
  is_correct: boolean;
  points_earned: number;
  updated_at: string;
}

const LOCAL_STORAGE_KEY = 'snippethub_quiz_progress_v1';
const PAGE_SIZE = 50;

export default function QuizArenaPage() {
  const supabase = useMemo(() => createClient(), []);

  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(true);
  const [savedMap, setSavedMap] = useState<Record<string, SavedAnswerRecord>>({});

  const [activeTab, setActiveTab] = useState<'arena' | 'review'>('arena');
  const [selectedTrack, setSelectedTrack] = useState<string>('Semua Bidang');
  const [selectedLang, setSelectedLang] = useState<string>('Semua Bahasa');
  const [selectedLevel, setSelectedLevel] = useState<string>('Semua Level');
  const [onlyUnfinished, setOnlyUnfinished] = useState<boolean>(false);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [sessionPoints, setSessionPoints] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let mounted = true;

    const loadUserAndProgress = async () => {
      setLoadingProgress(true);
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!mounted) return;

      if (user) {
        setUserId(user.id);
        setUserEmail(user.email ?? null);

        const { data, error } = await supabase
          .from('quiz_progress')
          .select('*')
          .eq('user_id', user.id);

        if (!error && data && mounted) {
          const map: Record<string, SavedAnswerRecord> = {};
          for (const row of data) {
            map[row.question_id] = row as SavedAnswerRecord;
          }
          setSavedMap(map);
        }
      } else {
        setUserId(null);
        setUserEmail(null);
        try {
          const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
          if (raw) setSavedMap(JSON.parse(raw));
        } catch {
          // ignore localStorage error
        }
      }

      if (mounted) setLoadingProgress(false);
    };

    loadUserAndProgress();
    return () => {
      mounted = false;
    };
  }, [supabase]);

  const persistAnswer = async (record: SavedAnswerRecord) => {
    setSavedMap((prev) => {
      const next = { ...prev, [record.question_id]: record };
      if (!userId) {
        try {
          localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore quota error
        }
      }
      return next;
    });

    if (userId) {
      await supabase.from('quiz_progress').upsert(
        {
          user_id: userId,
          question_id: record.question_id,
          track: record.track,
          language: record.language,
          level: record.level,
          selected_option: record.selected_option,
          is_correct: record.is_correct,
          points_earned: record.points_earned,
          updated_at: record.updated_at,
        },
        { onConflict: 'user_id,question_id' }
      );
    }
  };

  const accountStats = useMemo(() => {
    const entries = Object.values(savedMap);
    const completedCount = entries.length;
    const correctTotal = entries.filter((e) => e.is_correct).length;
    const earnedXP = entries.reduce((sum, e) => sum + (e.points_earned || 0), 0);
    const maxBankXP = QUIZ_QUESTIONS.reduce((sum, q) => sum + q.points, 0);
    return {
      completedCount,
      correctTotal,
      earnedXP,
      maxBankXP,
      totalBank: QUIZ_QUESTIONS.length,
    };
  }, [savedMap]);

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
      const matchUnfinished = !onlyUnfinished || !savedMap[q.id];
      return matchTrack && matchLang && matchLevel && matchUnfinished;
    });
  }, [selectedTrack, selectedLang, selectedLevel, onlyUnfinished, savedMap]);

  const reviewedItems = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      const saved = savedMap[q.id];
      if (!saved) return false;
      const matchTrack = selectedTrack === 'Semua Bidang' || q.track === selectedTrack;
      const matchLang = selectedLang === 'Semua Bahasa' || q.language === selectedLang;
      const matchLevel = selectedLevel === 'Semua Level' || q.level === selectedLevel;
      return matchTrack && matchLang && matchLevel;
    }).map((q) => ({
      question: q,
      record: savedMap[q.id],
    }));
  }, [savedMap, selectedTrack, selectedLang, selectedLevel]);

  const maxSessionPoints = useMemo(
    () => filteredQuestions.reduce((acc, q) => acc + q.points, 0),
    [filteredQuestions]
  );

  const resetSession = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setSessionPoints(0);
    setSessionCorrect(0);
    setFinished(false);
  };

  const handleTrackChange = (val: string) => {
    setSelectedTrack(val);
    setSelectedLang('Semua Bahasa');
    resetSession();
  };

  const handleLangChange = (val: string) => {
    setSelectedLang(val);
    resetSession();
  };

  const handleLevelChange = (val: string) => {
    setSelectedLevel(val);
    resetSession();
  };

  const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
  const currentPage = Math.floor(currentIdx / PAGE_SIZE);
  const pageStart = currentPage * PAGE_SIZE;
  const paginatedSidebarQuestions = filteredQuestions.slice(pageStart, pageStart + PAGE_SIZE);
  const currentQuestion = filteredQuestions[currentIdx];

  const handleChooseOption = async (idx: number) => {
    if (selectedOption !== null || !currentQuestion) return;
    setSelectedOption(idx);

    const isCorrect = idx === currentQuestion.correctIndex;
    const earned = isCorrect ? currentQuestion.points : 0;

    if (isCorrect) {
      setSessionPoints((p) => p + earned);
      setSessionCorrect((c) => c + 1);
    }

    await persistAnswer({
      question_id: currentQuestion.id,
      track: currentQuestion.track,
      language: currentQuestion.language,
      level: currentQuestion.level,
      selected_option: idx,
      is_correct: isCorrect,
      points_earned: earned,
      updated_at: new Date().toISOString(),
    });
  };

  const handleNextQuestion = () => {
    if (currentIdx + 1 < filteredQuestions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  const jumpToQuestionForRetry = (questionId: string) => {
    setOnlyUnfinished(false);
    setSelectedTrack('Semua Bidang');
    setSelectedLang('Semua Bahasa');
    setSelectedLevel('Semua Level');
    const idx = QUIZ_QUESTIONS.findIndex((q) => q.id === questionId);
    if (idx !== -1) {
      setCurrentIdx(idx);
      setSelectedOption(null);
      setFinished(false);
      setActiveTab('arena');
    }
  };

  const progressPercent = Math.min(
    100,
    Math.round((accountStats.completedCount / Math.max(1, accountStats.totalBank)) * 100)
  );

  return (
    <div className="max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row min-h-[calc(100vh-56px)]">
      <aside className="w-full lg:w-[290px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-zinc-200 p-4 space-y-5">
        <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-800">
              <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
              {userId ? 'Tersinkron ke Akun' : 'Mode Tamu (Lokal)'}
            </span>
            <span className="font-mono font-semibold text-amber-700">
              {accountStats.earnedXP} XP
            </span>
          </div>

          <div className="w-full h-1.5 rounded-full bg-zinc-200 overflow-hidden">
            <div
              className="h-full bg-emerald-500 transition-all"
              style={{ width: progressPercent + '%' }}
            />
          </div>

          <p className="text-[11px] text-zinc-500 flex items-center justify-between">
            <span>
              Selesai: <strong>{accountStats.completedCount}</strong>/{accountStats.totalBank} soal
            </span>
            <span>Benar: {accountStats.correctTotal}</span>
          </p>

          {!userId && !loadingProgress && (
            <Link
              href="/login"
              className="block text-center text-[11px] font-medium text-blue-600 hover:underline pt-0.5"
            >
              Masuk akun agar poin tersimpan permanen
            </Link>
          )}
          {userEmail && (
            <p className="text-[10px] text-zinc-400 truncate">{userEmail}</p>
          )}
        </div>

        <div className="space-y-2">
          <div className="px-2 flex items-center justify-between">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Daftar Soal ({filteredQuestions.length})
            </p>
            <label className="inline-flex items-center gap-1.5 text-[11px] text-zinc-600 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyUnfinished}
                onChange={(e) => {
                  setOnlyUnfinished(e.target.checked);
                  resetSession();
                }}
                className="rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
              />
              Belum selesai
            </label>
          </div>

          {totalPages > 1 && (
            <div className="px-2 flex items-center justify-between text-[11px] text-zinc-500">
              <span>
                Hal {currentPage + 1}/{totalPages} ({pageStart + 1}-
                {Math.min(pageStart + PAGE_SIZE, filteredQuestions.length)})
              </span>
              <div className="inline-flex items-center gap-1">
                <button
                  type="button"
                  disabled={currentPage === 0}
                  onClick={() => {
                    setCurrentIdx(Math.max(0, (currentPage - 1) * PAGE_SIZE));
                    setSelectedOption(null);
                    setFinished(false);
                  }}
                  className="px-1.5 py-0.5 rounded border border-zinc-200 bg-zinc-50 disabled:opacity-40 cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={currentPage + 1 >= totalPages}
                  onClick={() => {
                    setCurrentIdx(Math.min(filteredQuestions.length - 1, (currentPage + 1) * PAGE_SIZE));
                    setSelectedOption(null);
                    setFinished(false);
                  }}
                  className="px-1.5 py-0.5 rounded border border-zinc-200 bg-zinc-50 disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          <div className="max-h-64 overflow-y-auto space-y-1 pr-1">
            {paginatedSidebarQuestions.map((q, localIdx) => {
              const idx = pageStart + localIdx;
              const active = idx === currentIdx && !finished && activeTab === 'arena';
              const saved = savedMap[q.id];
              return (
                <button
                  key={q.id}
                  onClick={() => {
                    setActiveTab('arena');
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
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`text-[11px] font-semibold ${
                        active ? 'text-blue-700' : 'text-zinc-800'
                      }`}
                    >
                      {q.id} (+{q.points} XP)
                    </span>
                    {saved && (
                      <span
                        className={`inline-flex items-center gap-0.5 text-[10px] font-medium px-1.5 py-0.5 rounded ${
                          saved.is_correct
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-amber-50 text-amber-700'
                        }`}
                      >
                        {saved.is_correct ? (
                          <>
                            <CheckCircle2 className="w-2.5 h-2.5" /> Lulus
                          </>
                        ) : (
                          'Ulangi'
                        )}
                      </span>
                    )}
                  </div>
                  <span className="block text-[11px] text-zinc-500 truncate">{q.question}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-4 border-t border-zinc-200 space-y-3">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Filter Bidang, Bahasa &amp; Level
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

      <main className="flex-1 p-5 sm:p-8 space-y-6">
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-zinc-200">
          <div className="space-y-1">
            <nav className="flex items-center gap-1.5 text-xs text-zinc-400">
              <span>Playground</span>
              <span>/</span>
              <span>Interactive Challenges</span>
              {currentQuestion && !finished && activeTab === 'arena' && (
                <>
                  <span>/</span>
                  <span className="text-zinc-700 font-medium">{currentQuestion.id}</span>
                </>
              )}
            </nav>

            <h1 className="text-2xl font-bold tracking-tight text-zinc-950">
              Quiz &amp; Interactive Evaluation
            </h1>

            <p className="text-xs text-zinc-500">
              Total Bank Soal: <strong>{QUIZ_QUESTIONS.length}</strong> | Pemula (+10 XP) |
              Menengah (+20 XP) | Mahir (+30 XP)
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex rounded-lg bg-zinc-100 p-1 border border-zinc-200">
              <button
                type="button"
                onClick={() => setActiveTab('arena')}
                className={`h-7 px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'arena'
                    ? 'bg-white text-zinc-950 shadow-2xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                Latihan Kuis
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('review')}
                className={`h-7 px-3 rounded-md text-xs font-medium inline-flex items-center gap-1.5 transition cursor-pointer ${
                  activeTab === 'review'
                    ? 'bg-white text-zinc-950 shadow-2xs'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <History className="w-3.5 h-3.5 text-emerald-600" />
                Review Selesai ({accountStats.completedCount})
              </button>
            </div>

            <div className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-600" />
              <div className="text-xs">
                <span className="text-amber-800 font-medium">Total Akun: </span>
                <strong className="font-mono text-amber-950">
                  {accountStats.earnedXP} / {accountStats.maxBankXP} XP
                </strong>
              </div>
            </div>

            {activeTab === 'arena' && (
              <button
                onClick={resetSession}
                className="h-9 px-3 rounded-lg bg-white hover:bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-700 inline-flex items-center gap-1.5 transition cursor-pointer shrink-0 whitespace-nowrap"
              >
                <RotateCcw className="w-3.5 h-3.5 text-zinc-500" />
                Reset Sesi
              </button>
            )}
          </div>
        </header>

        {activeTab === 'review' ? (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white rounded-xl border border-zinc-200 p-4">
              <div>
                <h2 className="text-sm font-semibold text-zinc-900 flex items-center gap-2">
                  <BookOpenCheck className="w-4 h-4 text-emerald-600" />
                  Review Jawaban &amp; Progres Bagian yang Sudah Selesai
                </h2>
                <p className="text-xs text-zinc-500 mt-0.5">
                  Menampilkan {reviewedItems.length} soal yang sudah dikerjakan sesuai filter aktif.
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 font-medium">
                  Benar: {reviewedItems.filter((r) => r.record.is_correct).length}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 font-medium">
                  Perlu Ulang: {reviewedItems.filter((r) => !r.record.is_correct).length}
                </span>
              </div>
            </div>

            {reviewedItems.length === 0 ? (
              <div className="bg-white rounded-xl border border-zinc-200 p-10 text-center space-y-3">
                <p className="text-sm font-semibold text-zinc-900">
                  Belum ada riwayat kuis untuk filter ini
                </p>
                <p className="text-xs text-zinc-500">
                  Kerjakan soal pada tab Latihan Kuis - setiap jawaban langsung tersimpan ke akun Anda.
                </p>
                <button
                  onClick={() => setActiveTab('arena')}
                  className="h-9 px-4 rounded-lg bg-zinc-900 text-white text-xs font-medium cursor-pointer"
                >
                  Mulai Kerjakan Kuis
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {reviewedItems.map(({ question: q, record }) => (
                  <article
                    key={q.id}
                    className="bg-white rounded-xl border border-zinc-200 p-5 space-y-3 shadow-2xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-zinc-700">
                        {q.id} - {q.track} ({q.language})
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          record.is_correct
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border border-rose-200'
                        }`}
                      >
                        {record.is_correct ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" /> +{record.points_earned} XP
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3" /> 0 / {q.points} XP
                          </>
                        )}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm font-semibold text-zinc-900 leading-snug">
                      {q.question}
                    </p>

                    <div className="space-y-1.5 text-xs">
                      <div
                        className={`px-3 py-2 rounded-lg border ${
                          record.is_correct
                            ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
                            : 'bg-rose-50/70 border-rose-300 text-rose-950'
                        }`}
                      >
                        <span className="font-semibold">Jawaban Anda: </span>
                        {q.options[record.selected_option] ?? '-'}
                      </div>

                      {!record.is_correct && (
                        <div className="px-3 py-2 rounded-lg border bg-emerald-50/70 border-emerald-300 text-emerald-950">
                          <span className="font-semibold">Kunci Jawaban: </span>
                          {q.options[q.correctIndex]}
                        </div>
                      )}
                    </div>

                    <p className="text-xs text-zinc-600 bg-zinc-50 rounded-lg p-3 border border-zinc-100 leading-relaxed">
                      <strong className="text-zinc-800">Pembahasan:</strong> {q.simpleExplanation}
                    </p>

                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[11px] text-zinc-400">
                        Level {q.level} | Diperbarui{' '}
                        {new Date(record.updated_at).toLocaleDateString('id-ID')}
                      </span>
                      <button
                        type="button"
                        onClick={() => jumpToQuestionForRetry(q.id)}
                        className="text-xs font-medium text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        Kerjakan Ulang
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        ) : filteredQuestions.length === 0 ? (
          <div className="bg-white rounded-xl border border-zinc-200 p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-zinc-900">
              Tidak ada soal untuk kombinasi filter tersebut
            </p>
            <p className="text-xs text-zinc-500">
              Ubah pilihan bidang, bahasa, tingkat kesulitan, atau matikan filter &ldquo;Belum selesai&rdquo;.
            </p>
            <button
              onClick={() => {
                setSelectedTrack('Semua Bidang');
                setSelectedLang('Semua Bahasa');
                setSelectedLevel('Semua Level');
                setOnlyUnfinished(false);
                resetSession();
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
              Evaluasi Selesai &amp; Tersimpan
            </span>

            <h2 className="text-2xl font-bold text-zinc-950">
              Skor Sesi: {sessionPoints} / {maxSessionPoints} XP
            </h2>

            <p className="text-xs text-zinc-600">
              Anda menjawab benar <strong>{sessionCorrect}</strong> dari{' '}
              <strong>{filteredQuestions.length}</strong> pertanyaan. Total akumulasi akun Anda
              sekarang <strong>{accountStats.earnedXP} XP</strong>.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                onClick={() => setActiveTab('review')}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition cursor-pointer"
              >
                <BookOpenCheck className="w-3.5 h-3.5" />
                Review Jawaban &amp; Pembahasan
              </button>

              <button
                onClick={resetSession}
                className="inline-flex items-center gap-1.5 h-9 px-4 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-medium transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ulangi Sesi Kuis
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            <article className="xl:col-span-7 bg-white rounded-xl border border-zinc-200 p-6 shadow-2xs space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-blue-600">
                    Challenge #{String(currentIdx + 1).padStart(2, '0')} of {filteredQuestions.length}
                  </span>
                  {savedMap[currentQuestion.id] && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-semibold">
                      Sudah Pernah Dijawab
                    </span>
                  )}
                </div>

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

            <aside className="xl:col-span-5 rounded-xl bg-[#0F172A] border border-slate-800 shadow-sm overflow-hidden">
              <div className="h-10 px-3.5 bg-[#1E293B]/70 border-b border-slate-800 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-200">
                  <FileCode2 className="w-3.5 h-3.5 text-sky-400" />
                  snippet_context.{currentQuestion.language.toLowerCase().replace(/[^a-z0-9]/g, '')}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 font-mono text-[10px]">
                  Context Ready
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
