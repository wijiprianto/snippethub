'use client';

import React, { useMemo, useState } from 'react';
import {
  Gamepad2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Lightbulb,
  Trophy,
  SlidersHorizontal,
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
    <main className="max-w-[1200px] mx-auto w-full p-5 space-y-5">
      <header className="brutal-card-lime p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <hgroup>
          <p className="inline-flex items-center gap-1.5 bg-black text-[#A3E635] border border-[#A3E635] px-2 py-0.5 font-mono text-[10px] font-black uppercase mb-1">
            <Gamepad2 className="w-3.5 h-3.5" />
            ARENA EVALUASI & PEROLEHAN POIN
          </p>
          <h1 className="text-xl sm:text-2xl font-black uppercase text-white">
            Kuis Evaluasi Berdasarkan Bidang, Bahasa & Level
          </h1>
          <p className="text-xs text-zinc-300 mt-1">
            Setiap tingkat kesulitan memiliki bobot poin berbeda: <strong className="text-[#A3E635]">Pemula (+10)</strong>,{' '}
            <strong className="text-[#22D3EE]">Menengah (+20)</strong>, dan{' '}
            <strong className="text-[#FACC15]">Mahir (+30)</strong>.
          </p>
        </hgroup>

        <aside className="bg-black border-2 border-[#FACC15] px-4 py-3 text-right shrink-0 shadow-[3px_3px_0px_0px_#ffffff]">
          <span className="flex items-center justify-end gap-1.5 font-mono text-[10px] font-black uppercase text-[#FACC15]">
            <Trophy className="w-3.5 h-3.5" />
            TOTAL POIN SESI
          </span>
          <strong className="block font-mono text-2xl font-black text-white">
            {totalPoints} <span className="text-xs text-zinc-400">/ {maxPossiblePoints} PTS</span>
          </strong>
        </aside>
      </header>

      <section className="brutal-card p-4 space-y-3" aria-label="Pengaturan Filter Kuis">
        <header className="flex items-center gap-2 font-mono text-xs font-black uppercase text-[#22D3EE]">
          <SlidersHorizontal className="w-3.5 h-3.5" />
          KONFIGURASI SOAL EVALUASI ({filteredQuestions.length} SOAL TERSEDIA)
        </header>

        <fieldset className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <label className="block">
            <span className="block font-mono text-[10px] font-black uppercase text-zinc-400 mb-1">
              1. Pilih Bidang Spesialisasi
            </span>
            <select
              value={selectedTrack}
              onChange={(e) => handleTrackChange(e.target.value)}
              className="w-full bg-black border-2 border-zinc-700 px-3 py-2 font-mono text-xs font-bold text-white focus:border-[#A3E635] focus:outline-none"
            >
              {TRACK_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block font-mono text-[10px] font-black uppercase text-zinc-400 mb-1">
              2. Pilih Bahasa / Teknologi
            </span>
            <select
              value={selectedLang}
              onChange={(e) => handleLangChange(e.target.value)}
              className="w-full bg-black border-2 border-zinc-700 px-3 py-2 font-mono text-xs font-bold text-white focus:border-[#A3E635] focus:outline-none"
            >
              {availableLanguages.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="block font-mono text-[10px] font-black uppercase text-zinc-400 mb-1">
              3. Pilih Tingkat Kesulitan (Level)
            </span>
            <select
              value={selectedLevel}
              onChange={(e) => handleLevelChange(e.target.value)}
              className="w-full bg-black border-2 border-zinc-700 px-3 py-2 font-mono text-xs font-bold text-white focus:border-[#A3E635] focus:outline-none"
            >
              {LEVEL_OPTIONS.map((lv) => (
                <option key={lv} value={lv}>
                  {lv === 'Pemula'
                    ? 'Pemula (+10 Poin)'
                    : lv === 'Menengah'
                    ? 'Menengah (+20 Poin)'
                    : lv === 'Mahir'
                    ? 'Mahir (+30 Poin)'
                    : lv}
                </option>
              ))}
            </select>
          </label>
        </fieldset>
      </section>

      <section className="brutal-card p-6 space-y-5">
        {filteredQuestions.length === 0 ? (
          <article className="text-center py-8 space-y-3">
            <p className="font-mono text-sm font-black uppercase text-[#FACC15]">
              TIDAK ADA SOAL UNTUK KOMBINASI FILTER TERSEBUT
            </p>
            <p className="text-xs text-zinc-300">
              Silakan ubah pilihan level atau bahasa ke opsi semua untuk menampilkan soal yang tersedia.
            </p>
            <button
              onClick={() => {
                setSelectedLang('Semua Bahasa');
                setSelectedLevel('Semua Level');
                resetProgress();
              }}
              className="bg-[#A3E635] text-black font-mono text-xs font-black uppercase px-4 py-2 brutal-btn"
            >
              ATUR ULANG FILTER
            </button>
          </article>
        ) : finished ? (
          <article className="text-center py-8 space-y-4">
            <p className="inline-block bg-[#A3E635] text-black font-mono text-xs font-black uppercase px-3 py-1 border-2 border-white">
              EVALUASI SELESAI
            </p>
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase">
              Perolehan Poin: {totalPoints} / {maxPossiblePoints} Poin
            </h2>
            <p className="font-mono text-xs text-[#22D3EE] font-bold">
              JAWABAN BENAR: {correctCount} DARI {filteredQuestions.length} PERTANYAAN
            </p>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
              {totalPoints === maxPossiblePoints
                ? 'Sangat baik. Seluruh pertanyaan pada kategori dan level yang dipilih berhasil dijawab dengan sempurna.'
                : 'Anda dapat mengulang sesi evaluasi ini atau mencoba kombinasi bahasa dan tingkat kesulitan lainnya.'}
            </p>
            <button
              onClick={resetProgress}
              className="inline-flex items-center gap-2 bg-[#FACC15] text-black font-mono text-xs font-black uppercase px-5 py-3 brutal-btn"
            >
              <RotateCcw className="w-4 h-4" />
              ULANGI KUIS INI
            </button>
          </article>
        ) : (
          <article className="space-y-5">
            <header className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-zinc-800 pb-3">
              <span className="flex flex-wrap items-center gap-2">
                <span className="bg-[#22D3EE] text-black font-mono text-xs font-black uppercase px-2.5 py-0.5 border border-white">
                  SOAL {currentIdx + 1} / {filteredQuestions.length}
                </span>
                <span className="bg-black text-white border border-zinc-600 font-mono text-[11px] font-bold px-2 py-0.5">
                  {currentQuestion.track} • {currentQuestion.language}
                </span>
              </span>

              <span className="bg-[#FACC15] text-black font-mono text-xs font-black uppercase px-2.5 py-0.5 border border-white">
                LEVEL: {currentQuestion.level} (+{currentQuestion.points} POIN)
              </span>
            </header>

            <h2 className="text-base sm:text-lg font-black text-white leading-snug">
              {currentQuestion.question}
            </h2>

            {currentQuestion.codeSnippet && (
              <pre className="bg-black border-2 border-zinc-700 p-3.5 font-mono text-xs text-[#A3E635] overflow-x-auto">
                {currentQuestion.codeSnippet}
              </pre>
            )}

            <fieldset className="space-y-2.5">
              {currentQuestion.options.map((opt: string, idx: number) => {
                const isAnswered = selectedOption !== null;
                const isCorrect = idx === currentQuestion.correctIndex;
                const isSelected = idx === selectedOption;

                let btnStyle = 'bg-black text-zinc-200 border-zinc-700 hover:border-white';
                if (isAnswered) {
                  if (isCorrect) {
                    btnStyle = 'bg-[#A3E635] text-black border-white font-black';
                  } else if (isSelected) {
                    btnStyle = 'bg-rose-600 text-white border-white font-bold';
                  } else {
                    btnStyle = 'bg-black text-zinc-500 border-zinc-800';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleChooseOption(idx)}
                    disabled={isAnswered}
                    className={`w-full text-left p-3.5 border-2 font-mono text-xs transition flex items-center justify-between gap-3 ${btnStyle}`}
                  >
                    <span>
                      {String.fromCharCode(65 + idx)}. {opt}
                    </span>
                    {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    {isAnswered && isSelected && !isCorrect && (
                      <XCircle className="w-4 h-4 shrink-0" />
                    )}
                  </button>
                );
              })}
            </fieldset>

            {selectedOption !== null && (
              <aside className="bg-[#121215] border-2 border-[#FACC15] p-4 space-y-3">
                <h3 className="flex items-center gap-2 font-mono text-xs font-black uppercase text-[#FACC15]">
                  <Lightbulb className="w-4 h-4" />
                  PEMBAHASAN KONSEP (
                  {selectedOption === currentQuestion.correctIndex
                    ? `+${currentQuestion.points} POIN DIPEROLEH`
                    : '+0 POIN'}
                  )
                </h3>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  {currentQuestion.simpleExplanation}
                </p>
                <footer className="flex justify-end">
                  <button
                    onClick={handleNextQuestion}
                    className="bg-[#A3E635] text-black font-mono text-xs font-black uppercase px-4 py-2 brutal-btn"
                  >
                    {currentIdx + 1 < filteredQuestions.length
                      ? 'PERTANYAAN BERIKUTNYA →'
                      : 'LIHAT REKAP POIN →'}
                  </button>
                </footer>
              </aside>
            )}
          </article>
        )}
      </section>
    </main>
  );
}