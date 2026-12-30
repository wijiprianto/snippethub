'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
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
  CloudCheck,
  AlertCircle,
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

const PAGE_SIZE = 50;

export default function QuizArenaPage() {
  const supabase = useMemo(() => createClient(), []);
  const activeItemRef = useRef<HTMLButtonElement | null>(null);

  const [userId, setUserId] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loadingProgress, setLoadingProgress] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [syncError, setSyncError] = useState<string | null>(null);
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
  const [isRetrying, setIsRetrying] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);
  const [sessionCleared, setSessionCleared] = useState(false);

  useEffect(() => {
    let mounted = true;

    const syncUserProgress = async (uid: string | null, email: string | null) => {
      if (!mounted) return;
      setLoadingProgress(true);
      setSyncError(null);

      if (uid) {
        setUserId(uid);
        setUserEmail(email);

        const { data, error } = await supabase
          .from('quiz_progress')
          .select('*').eq('user_id', uid);

        if (!mounted) return;

        if (error) {
          setSyncStatus('error');
          setSyncError(
            'Tabel quiz_progress di Supabase belum siap. Jalankan supabase/schema.sql di SQL Editor Supabase.'
          );
          setSavedMap({});
        } else {
          const remoteMap: Record<string, SavedAnswerRecord> = {};
          for (const row of data ?? []) {
            remoteMap[row.question_id] = row as SavedAnswerRecord;
          }
          setSavedMap(remoteMap);
          setSyncStatus('saved');
        }
      } else {
        setUserId(null);
        setUserEmail(null);
        setSavedMap({});
        setSyncStatus('idle');
      }

      if (mounted) setLoadingProgress(false);
    };

    supabase.auth.getUser().then(({ data: { user } }) => {
      syncUserProgress(user?.id ?? null, user?.email ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      syncUserProgress(session?.user?.id ?? null, session?.user?.email ?? null);
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [supabase]);

  const persistAnswer = async (record: SavedAnswerRecord) => {
    if (!userId) {
      setSyncStatus('idle');
      return;
    }

    setSyncStatus('saving');
    setSyncError(null);

    if (!record.is_correct) {
      const retryRecord: SavedAnswerRecord = {
        ...record,
        selected_option: -1,
        points_earned: 0,
      };
      setSavedMap((prev) => ({ ...prev, [record.question_id]: retryRecord }));

      const { error: retryErr } = await supabase.from('quiz_progress').upsert(
        {
          user_id: userId,
          question_id: retryRecord.question_id,
          track: retryRecord.track,
          language: retryRecord.language,
          level: retryRecord.level,
          selected_option: -1,
          is_correct: false,
          points_earned: 0,
          updated_at: retryRecord.updated_at,
        },
        { onConflict: 'user_id,question_id' }
      );

      if (retryErr) {
        setSyncStatus('error');
        setSyncError('Gagal menyimpan status Ulangi: ' + retryErr.message);
      } else {
        setSyncStatus('saved');
      }
      return;
    }

    setSavedMap((prev) => ({ ...prev, [record.question_id]: record }));

    const { error } = await supabase.from('quiz_progress').upsert(
      {
        user_id: userId,
        question_id: record.question_id,
        track: record.track,
        language: record.language,
        level: record.level,
        selected_option: record.selected_option,
        is_correct: true,
        points_earned: record.points_earned,
        updated_at: record.updated_at,
      },
      { onConflict: 'user_id,question_id' }
    );

    if (error) {
      setSyncStatus('error');
      setSyncError('Gagal menyimpan ke akun: ' + error.message);
    } else {
      setSyncStatus('saved');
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

  const safeIdx =
    filteredQuestions.length === 0 ? 0 : Math.min(currentIdx, filteredQuestions.length - 1);

  useEffect(() => {
    if (safeIdx !== currentIdx) {
      setCurrentIdx(safeIdx);
    }
  }, [safeIdx, currentIdx]);

  useEffect(() => {
    if (activeItemRef.current) {
      activeItemRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [safeIdx, activeTab]);

  const correctSavedCount = useMemo(
    () => Object.values(savedMap).filter((r) => r.is_correct).length,
    [savedMap]
  );

  const reviewedItems = useMemo(() => {
    return QUIZ_QUESTIONS.filter((q) => {
      const saved = savedMap[q.id];
      if (!saved || !saved.is_correct) return false;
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

  const resetSession = async () => {
    setActiveTab('arena');
    setCurrentIdx(0);
    setSelectedOption(null);
    setSessionPoints(0);
    setSessionCorrect(0);
    setFinished(false);
    setIsRetrying(false);
    setSessionCleared(true);
    setSavedMap({});
    setResetNotice(true);
    window.setTimeout(() => setResetNotice(false), 1500);

    if (userId) {
      setSyncStatus('saving');
      setSyncError(null);
      const { error } = await supabase
        .from('quiz_progress')
        .delete()
        .eq('user_id', userId);

      if (error) {
        setSyncStatus('error');
        setSyncError('Gagal mereset progres akun: ' + error.message);
      } else {
        setSyncStatus('saved');
      }
    }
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
  const currentPage = Math.floor(safeIdx / PAGE_SIZE);
  const pageStart = currentPage * PAGE_SIZE;
  const paginatedSidebarQuestions = filteredQuestions.slice(pageStart, pageStart + PAGE_SIZE);
  const currentQuestion = filteredQuestions[safeIdx];
  const currentSavedRecord = currentQuestion ? savedMap[currentQuestion.id] : undefined;
  const displaySelectedOption: number | null =
    selectedOption !== null
      ? selectedOption
      : !sessionCleared && !isRetrying && currentSavedRecord?.is_correct && currentSavedRecord.selected_option >= 0 ? currentSavedRecord.selected_option : null;

    const handleChooseOption = async (idx: number) => {
    if (displaySelectedOption !== null || !currentQuestion) return;
    setSessionCleared(false);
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
    if (safeIdx + 1 < filteredQuestions.length) {
      setCurrentIdx(safeIdx + 1);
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
                    setIsRetrying(false);
      setActiveTab('arena');
    }
  };

  const progressPercent = Math.min(
    100,
    Math.round((accountStats.completedCount / Math.max(1, accountStats.totalBank)) * 100)
  );

  return (
    <div className="max-w-[1440px] mx-auto w-full flex flex-col lg:flex-row min-h-[calc(100vh-56px)]">
      <aside className="w-full lg:w-[300px] shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-zinc-200 p-4 space-y-5">
        <div className="rounded-xl bg-zinc-50 border border-zinc-200 p-3 space-y-2">
          <div className="flex items-center justify-between text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-zinc-800">
              {userId ? (
                <>
                  <CloudCheck className="w-3.5 h-3.5 text-emerald-600" />
                  {syncStatus === 'saving'
                    ? 'Menyimpan...'
                    : syncStatus === 'error'
                    ? 'Gagal Sinkron'
                    : 'Tersinkron ke Akun'}
                </>
              ) : (
                <>
                  <UserCheck className="w-3.5 h-3.5 text-amber-600" />
                  Mode Tamu (Lokal)
                </>
              )}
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

          {syncError && (
            <p className="text-[10px] text-rose-600 bg-rose-50 border border-rose-200 rounded-md p-1.5 flex items-start gap-1">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>{syncError}</span>
            </p>
          )}

          {!userId && !loadingProgress && (
            <Link
              href="/login"
              className="block text-center text-[11px] font-medium text-blue-600 hover:underline pt-0.5"
            >
              Masuk akun agar poin tersimpan permanen
            </Link>
          )}
          {userEmail && <p className="text-[10px] text-zinc-400 truncate">{userEmail}</p>}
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
                    setIsRetrying(false);
                  }}
                  className="px-1.5 py-0.5 rounded border border-zinc-200 bg-zinc-50 disabled:opacity-40 cursor-pointer"
                >
                  Prev
                </button>
                <button
                  type="button"
                  disabled={currentPage + 1 >= totalPages}
                  onClick={() => {
                    setCurrentIdx(
                      Math.min(filteredQuestions.length - 1, (currentPage + 1) * PAGE_SIZE)
                    );
                    setSelectedOption(null);
                    setFinished(false);
                    setIsRetrying(false);
                  }}
                  className="px-1.5 py-0.5 rounded border border-zinc-200 bg-zinc-50 disabled:opacity-40 cursor-pointer"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          <div className="max-h-72 overflow-y-auto space-y-1 pr-1">
            {paginatedSidebarQuestions.map((q, localIdx) => {
              const globalIdx = pageStart + localIdx;
              const isActive = globalIdx === safeIdx && !finished && activeTab === 'arena';
              const saved = savedMap[q.id];

              return (
                <button
                  key={`${q.id}-${globalIdx}`}
                  ref={isActive ? activeItemRef : null}
                  type="button"
                  onClick={() => {
                    setActiveTab('arena');
                    setCurrentIdx(globalIdx);
                    setSelectedOption(null);
                    setFinished(false);
                    setIsRetrying(false);
                  }}
                  className={`w-full text-left px-2.5 py-2 rounded-lg border-l-4 transition cursor-pointer ${
                    isActive
                      ? 'border-blue-600 bg-blue-50 text-blue-950 shadow-2xs ring-1 ring-blue-200'
                      : 'border-transparent text-zinc-600 hover:bg-blue-50/40 hover:text-zinc-900'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="inline-flex items-center gap-1.5 min-w-0">
                      <span
                        className={`inline-flex items-center justify-center min-w-[24px] h-5 px-1 rounded text-[10px] font-mono font-bold transition ${
                          isActive
                            ? 'bg-blue-600 text-white'
                            : saved?.is_correct
                            ? 'bg-emerald-100 text-emerald-800'
                            : saved
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        {globalIdx + 1}
                      </span>
                      <span
                        className={`text-[11px] font-semibold truncate ${
                          isActive ? 'text-blue-700' : 'text-zinc-800'
                        }`}
                      >
                        {q.id} (+{q.points} XP)
                      </span>
                    </span>

                    {saved ? (
                      <span
                        className={`shrink-0 inline-flex items-center gap-0.5 text-[10px] font-semibold px-1.5 py-0.5 rounded ${
                          saved.is_correct
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-800'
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
                    ) : (
                      <span className="shrink-0 text-[10px] font-medium px-1.5 py-0.5 rounded bg-zinc-100 text-zinc-500">
                        Belum
                      </span>
                    )}
                  </div>
                  <span className="block text-[11px] text-zinc-500 truncate mt-0.5">
                    {q.question}
                  </span>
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
                Review Selesai ({correctSavedCount})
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
                {resetNotice ? 'Sesi Direset' : 'Reset Sesi'}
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
                  Menampilkan {reviewedItems.length} soal yang sudah lulus (jawaban salah tidak masuk ke daftar review).
                </p>
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 font-medium">
                  Benar: {reviewedItems.filter((r) => r.record.is_correct).length}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 font-medium">
                  Perlu Ulang (di Arena): {Object.values(savedMap).filter((r) => !r.is_correct).length}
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
                            <CheckCircle2 className="w-3 h-3" /> Lulus (+{record.points_earned} XP)
                          </>
                        ) : (
                          <>
                            <XCircle className="w-3 h-3" /> Ulangi (0 / {q.points} XP)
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
                        {record.selected_option >= 0 ? (q.options[record.selected_option] ?? '-') : 'Belum ada jawaban benar tersimpan'}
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
                    Challenge #{String(safeIdx + 1).padStart(2, '0')} of {filteredQuestions.length}
                  </span>
                  {currentSavedRecord && (
                    <>
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold inline-flex items-center gap-1 ${
                          currentSavedRecord.is_correct
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-amber-50 border-amber-200 text-amber-700'
                        }`}
                      >
                        {currentSavedRecord.is_correct ? (
                          <>
                            <CheckCircle2 className="w-3 h-3" /> Lulus
                          </>
                        ) : (
                          <>
                            <RotateCcw className="w-3 h-3" /> Ulangi
                          </>
                        )}
                      </span>
                      <button
                        type="button"
                        onClick={() => { setIsRetrying(true); setSessionCleared(false); setSelectedOption(null); }}
                        className="text-[10px] font-medium text-blue-600 hover:underline cursor-pointer"
                      >
                        Ulangi Soal
                      </button>
                    </>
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
                  const isAnswered = displaySelectedOption !== null;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const isSelected = idx === displaySelectedOption;

                  let cardStyle =
                    'bg-white text-zinc-800 border-zinc-200 hover:border-blue-300 hover:bg-blue-50/30';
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

              {displaySelectedOption !== null && (
                <div className="rounded-xl bg-blue-50/60 border border-blue-200 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-900">
                    <Lightbulb className="w-4 h-4 text-blue-600" />
                    Pembahasan Konsep (
                    {selectedOption === currentQuestion.correctIndex
                      ? `+${currentQuestion.points} XP - Lulus`
                      : '+0 XP - Ulangi'}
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
                      {safeIdx + 1 < filteredQuestions.length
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
