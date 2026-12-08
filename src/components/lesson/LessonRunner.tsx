import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  Flame,
  Heart,
  Sparkles,
  Volume2,
  X,
  XCircle,
  RotateCcw,
  ArrowRight
} from 'lucide-react';
import type { LessonNode, LessonProgress } from '../../types/curriculum';
import { calculateLessonXp } from '../../utils/storage';
import { MascotAvatar, LessonVisualScene } from './LessonVisuals';
import { TeachPointsList } from './TeachPointsList';
import { ArabicPerKataReader } from './ArabicPerKataReader';
import { VictoryVector } from '../vectors/VectorIllustrations';
import {
  fireConfetti,
  hasArabicText,
  playCelebrationSound,
  playCorrectSound,
  playTapSound,
  playWrongSound,
  speakArabic
} from '../../utils/sound';

interface LessonRunnerProps {
  lesson: LessonNode;
  priorProgress?: LessonProgress;
  onExit: () => void;
  onFinish: (accuracy: number, earnedXp: number) => void;
}

interface LessonMistake {
  prompt: string;
  correctAnswer: string;
  explanation: string;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const LessonRunner: React.FC<LessonRunnerProps> = ({
  lesson,
  priorProgress,
  onExit,
  onFinish
}) => {
  const [displayedXp] = useState(() => calculateLessonXp(priorProgress, lesson.xpReward));
  const [isReplay] = useState(() => Boolean(priorProgress?.completed));
  const [stepIdx, setStepIdx] = useState(0);
  const [hearts, setHearts] = useState(5);
  const [combo, setCombo] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);
  const [restartCount, setRestartCount] = useState(0);
  const [mistakes, setMistakes] = useState<LessonMistake[]>([]);

  // Per-step interaction state
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [placedTokens, setPlacedTokens] = useState<string[]>([]);
  const [arrangeAttempts, setArrangeAttempts] = useState(0);
  const [stepCounted, setStepCounted] = useState(false);
  const [matchedPairs, setMatchedPairs] = useState<string[]>([]);
  const [selectedMatchLeft, setSelectedMatchLeft] = useState<string | null>(null);
  const [wrongMatch, setWrongMatch] = useState<{ left: string; right: string } | null>(null);

  // Result banner state: null | { ok: boolean; msg: string }
  const [feedback, setFeedback] = useState<{ ok: boolean; msg: string } | null>(null);
  const [completed, setCompleted] = useState(false);
  const [showMaterialPeek, setShowMaterialPeek] = useState(false);

  const teachSteps = useMemo(
    () => lesson.steps.filter((s): s is Extract<typeof s, { kind: 'teach' }> => s.kind === 'teach'),
    [lesson.steps]
  );

  const step = lesson.steps[stepIdx];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [stepIdx, completed]);

  // Shuffled choice options per step
  const shuffledChoice = useMemo(() => {
    if (step?.kind !== 'choice') return null;
    void restartCount;
    const indexed = step.options.map((text, idx) => ({
      text,
      isCorrect: idx === step.correctIndex
    }));
    const mixed = shuffle(indexed);
    return {
      options: mixed.map((item) => item.text),
      correctIndex: mixed.findIndex((item) => item.isCorrect)
    };
  }, [step, restartCount]);

  // Shuffled token bank for 'arrange'
  const arrangeBank = useMemo(() => {
    if (step?.kind !== 'arrange') return [];
    void restartCount;
    const all = [...step.correctTokens, ...(step.extraTokens ?? [])];
    return shuffle(all);
  }, [step, restartCount]);

  // Shuffled right column for 'match'
  const matchRight = useMemo(() => {
    if (step?.kind !== 'match') return [];
    void restartCount;
    return shuffle(step.pairs);
  }, [step, restartCount]);

  const progressPct = Math.round(((stepIdx + (feedback || step?.kind === 'teach' ? 0.5 : 0)) / lesson.steps.length) * 100);

  const resetStepState = () => {
    setSelectedChoice(null);
    setPlacedTokens([]);
    setArrangeAttempts(0);
    setStepCounted(false);
    setMatchedPairs([]);
    setSelectedMatchLeft(null);
    setWrongMatch(null);
    setFeedback(null);
  };

  const handleRestartLesson = () => {
    playTapSound();
    setStepIdx(0);
    setHearts(5);
    setCombo(0);
    setCorrectCount(0);
    setQuestionCount(0);
    setMistakes([]);
    setCompleted(false);
    setShowMaterialPeek(false);
    setRestartCount((c) => c + 1);
    resetStepState();
  };

  const advanceStep = () => {
    playTapSound();
    if (stepIdx + 1 < lesson.steps.length) {
      setStepIdx((i) => i + 1);
      resetStepState();
    } else {
      const totalQ = Math.max(questionCount, 1);
      const accuracy = Math.round((correctCount / totalQ) * 100);
      setCompleted(true);
      playCelebrationSound();
      fireConfetti();
      onFinish(accuracy, lesson.xpReward);
    }
  };

  const registerAnswer = (
    ok: boolean,
    explanation: string,
    countStep = true,
    mistakeInfo?: LessonMistake
  ) => {
    if (countStep && !stepCounted) {
      setQuestionCount((q) => q + 1);
      setStepCounted(true);
      if (ok) {
        setCorrectCount((c) => c + 1);
      }
    }
    if (ok) {
      playCorrectSound();
      setCombo((cb) => cb + 1);
      setFeedback({ ok: true, msg: explanation });
    } else {
      playWrongSound();
      setCombo(0);
      if (mistakeInfo) {
        setMistakes((prev) =>
          prev.some((m) => m.prompt === mistakeInfo.prompt) ? prev : [...prev, mistakeInfo]
        );
      }
      setHearts((h) => Math.max(0, h - 1));
      setFeedback({ ok: false, msg: explanation });
    }
  };

  const handleCheckChoice = () => {
    if (step.kind !== 'choice' || selectedChoice === null || !shuffledChoice) return;
    const ok = selectedChoice === shuffledChoice.correctIndex;
    const correctAnswer = shuffledChoice.options[shuffledChoice.correctIndex];
    const msg = ok
      ? step.explanation
      : `Jawaban yang benar: "${correctAnswer}". ${step.explanation}`;
    registerAnswer(
      ok,
      msg,
      true,
      ok ? undefined : { prompt: step.prompt, correctAnswer, explanation: step.explanation }
    );
  };

  const handleCheckArrange = () => {
    if (step.kind !== 'arrange' || placedTokens.length === 0) return;

    let isOk = false;
    if (step.ignoreOrder) {
      const targetSet = new Set(step.correctTokens);
      isOk =
        placedTokens.length === step.correctTokens.length &&
        placedTokens.every((t) => targetSet.has(t));
    } else {
      const candidates = [step.correctTokens, ...(step.acceptedOrders ?? [])];
      isOk = candidates.some(
        (seq) =>
          placedTokens.length === seq.length &&
          placedTokens.every((t, i) => t === seq[i])
      );
    }

    if (isOk) {
      registerAnswer(true, step.explanation, true);
      return;
    }

    const nextAttempt = arrangeAttempts + 1;
    setArrangeAttempts(nextAttempt);

    const hasExtra = placedTokens.some((t) => step.extraTokens?.includes(t));
    let hintMsg = '';
    if (step.ignoreOrder) {
      hintMsg = `Petunjuk: Pilih ${step.correctTokens.length} kepingan yang tepat saja${
        hasExtra ? ' (ada kata pengecoh yang masuk!)' : ''
      }.`;
    } else if (nextAttempt === 1) {
      hintMsg = `Petunjuk: Mulai dari "${step.correctTokens[0]}"${
        hasExtra ? ' dan buang kata pengecoh yang tidak dipakai!' : '.'
      }`;
    } else {
      const revealCount = Math.min(2, step.correctTokens.length);
      hintMsg = `Petunjuk: Susunan awal dimulai dari ${step.correctTokens
        .slice(0, revealCount)
        .join(' → ')}. Susun sampai benar untuk lanjut!`;
    }

    // Record first-attempt failure in stats, but keep user on this step until solved
    const isFirstWrongAttempt = !stepCounted;
    if (!stepCounted) {
      setQuestionCount((q) => q + 1);
      setStepCounted(true);
    }
    registerAnswer(
      false,
      hintMsg,
      false,
      isFirstWrongAttempt
        ? {
            prompt: step.prompt,
            correctAnswer: step.correctTokens.join(' '),
            explanation: step.explanation
          }
        : undefined
    );
  };

  const handleMatchRight = (pairId: string) => {
    if (step.kind !== 'match' || !selectedMatchLeft || matchedPairs.includes(pairId)) return;
    if (selectedMatchLeft === pairId) {
      const next = [...matchedPairs, pairId];
      setMatchedPairs(next);
      setSelectedMatchLeft(null);
      setWrongMatch(null);
      playCorrectSound();
      if (next.length === step.pairs.length) {
        registerAnswer(true, step.explanation);
      }
    } else {
      playWrongSound();
      setWrongMatch({ left: selectedMatchLeft, right: pairId });
      setTimeout(() => {
        setWrongMatch(null);
        setSelectedMatchLeft(null);
      }, 550);
    }
  };

  const materialPeekModal = showMaterialPeek && (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-emerald-50/70">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
              Catatan Materi
            </span>
            <h3 className="text-lg font-extrabold text-slate-900">{lesson.title}</h3>
          </div>
          <button
            type="button"
            onClick={() => {
              playTapSound();
              setShowMaterialPeek(false);
            }}
            aria-label="Tutup materi"
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {teachSteps.map((ts) => (
            <div
              key={ts.id}
              className="rounded-2xl border-2 border-emerald-100 bg-white p-4 space-y-2.5"
            >
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {ts.badge}
              </span>
              <h4 className="text-base font-extrabold text-slate-900">{ts.title}</h4>
              <p className="text-sm text-slate-700 leading-relaxed font-medium">
                {ts.shortText}
              </p>
              {ts.perKataSentences && ts.perKataSentences.length > 0 && (
                <ArabicPerKataReader sentences={ts.perKataSentences} />
              )}
              {ts.points && ts.points.length > 0 && (
                <TeachPointsList points={ts.points} compact />
              )}
              {ts.highlight && (
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 font-bold text-xs sm:text-sm">
                  💡 {ts.highlight}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
          <button
            type="button"
            onClick={() => {
              playTapSound();
              setShowMaterialPeek(false);
            }}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-sm transition cursor-pointer"
          >
            {hearts === 0 ? 'Tutup Materi' : 'Kembali ke Soal'}
          </button>
        </div>
      </div>
    </div>
  );

  if (hearts === 0 && !completed) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-amber-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md bg-white rounded-[2rem] border-2 border-rose-200 shadow-2xl p-7 text-center space-y-5"
        >
          <MascotAvatar mood="oops" className="w-24 h-24 mx-auto" />
          <div className="space-y-1.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-extrabold uppercase tracking-wider">
              <Heart className="w-3.5 h-3.5" /> 0 Nyawa Tersisa
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900">
              Nyawa Habis — Yuk Ulangi atau Review Materi!
            </h2>
            <p className="text-sm text-slate-600 font-medium">
              Tidak apa-apa! Belajar itu butuh latihan. Baca lagi materinya sebentar lalu coba ulangi ya.
            </p>
          </div>

          <div className="space-y-2.5 pt-1">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleRestartLesson}
              className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-0.5 text-white font-extrabold text-base flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Ulangi Level</span>
            </motion.button>

            {teachSteps.length > 0 && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  playTapSound();
                  setShowMaterialPeek(true);
                }}
                className="w-full py-3.5 rounded-2xl bg-amber-100 hover:bg-amber-200 border-2 border-amber-300 text-amber-950 font-extrabold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Review Materi Level Ini</span>
              </motion.button>
            )}

            <button
              type="button"
              onClick={() => {
                playTapSound();
                onExit();
              }}
              className="w-full py-2.5 rounded-xl text-xs font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition cursor-pointer"
            >
              Kembali ke Peta Belajar
            </button>
          </div>
        </motion.div>
        {materialPeekModal}
      </div>
    );
  }

  if (completed) {
    const totalQ = Math.max(questionCount, 1);
    const accuracy = Math.round((correctCount / totalQ) * 100);
    const stars = accuracy >= 85 ? 3 : accuracy >= 60 ? 2 : 1;

    return (
      <div className="min-h-screen bg-gradient-to-b from-emerald-50 via-white to-amber-50 flex items-center justify-center p-4 py-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-lg bg-white rounded-[2rem] border-2 border-emerald-200 shadow-2xl p-6 sm:p-7 text-center space-y-5"
        >
          <VictoryVector className="w-32 h-32 mx-auto" />
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold uppercase tracking-wider mb-2">
              Misi Selesai!
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {accuracy >= 85 ? 'Luar Biasa!' : 'Hebat, Terus Semangat!'}
            </h2>
            <p className="text-sm text-slate-600 mt-1">{lesson.title}</p>
          </div>

          <div className="text-4xl tracking-widest text-amber-400">
            {'★'.repeat(stars)}
            <span className="text-slate-200">{'★'.repeat(3 - stars)}</span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-200">
              <div className="text-xs font-bold text-amber-700">
                {isReplay ? 'Bonus Ulangi' : 'Hadiah XP'}
              </div>
              <div className="text-2xl font-extrabold text-amber-900">+{displayedXp} XP</div>
              {isReplay && displayedXp === 0 && (
                <div className="text-[11px] font-bold text-amber-700 mt-0.5">
                  Sudah 100% sebelumnya
                </div>
              )}
            </div>
            <div className="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
              <div className="text-xs font-bold text-emerald-700">Akurasi</div>
              <div className="text-2xl font-extrabold text-emerald-900">{accuracy}%</div>
            </div>
          </div>

          {mistakes.length > 0 && (
            <div className="text-left rounded-2xl border-2 border-rose-200 bg-rose-50/60 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-rose-800">
                  Review Pembahasan Soal ({mistakes.length})
                </span>
              </div>
              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {mistakes.map((m, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-rose-200/80 bg-white p-3 space-y-1.5"
                  >
                    <div className="text-xs font-extrabold text-slate-900 leading-snug">
                      {idx + 1}. {m.prompt}
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-emerald-700 bg-emerald-50 rounded-lg px-2.5 py-1.5">
                      <span>Jawaban benar: {m.correctAnswer}</span>
                      {hasArabicText(m.correctAnswer) && (
                        <button
                          type="button"
                          onClick={() => speakArabic(m.correctAnswer)}
                          aria-label="Dengarkan jawaban benar"
                          className="p-1 rounded-md bg-emerald-200/70 hover:bg-emerald-300 text-emerald-900 shrink-0 cursor-pointer"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <p className="text-xs font-medium text-slate-600 leading-relaxed">
                      {m.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              playTapSound();
              onExit();
            }}
            className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 text-white font-extrabold text-base transition cursor-pointer"
          >
            Lanjut ke Peta Belajar →
          </motion.button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Duolingo-style Top Progress Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => {
              playTapSound();
              onExit();
            }}
            aria-label="Keluar dari misi"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Animated Chunky Progress Bar */}
          <div className="flex-1 h-4 bg-slate-200 rounded-full overflow-hidden p-0.5">
            <motion.div
              className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full"
              initial={false}
              animate={{ width: `${Math.max(8, progressPct)}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            />
          </div>

          {combo >= 2 && (
            <motion.span
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold"
            >
              <Flame className="w-3.5 h-3.5 text-orange-500" /> {combo}x
            </motion.span>
          )}

          {teachSteps.length > 0 && step.kind !== 'teach' && (
            <button
              type="button"
              onClick={() => {
                playTapSound();
                setShowMaterialPeek(true);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-extrabold transition cursor-pointer"
              title="Buka ringkasan materi level ini"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Materi</span>
            </button>
          )}

          {/* Hearts */}
          <div className="flex items-center gap-1 text-rose-500 font-extrabold text-sm">
            <Heart className="w-5 h-5 fill-rose-500" />
            <span>{hearts}</span>
          </div>
        </div>
      </header>

      {/* Focused Step Body */}
      <main className="flex-1 max-w-2xl w-full mx-auto px-4 pt-5 pb-44 sm:pt-7 sm:pb-44 flex flex-col justify-start">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.id + stepIdx}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
            className="space-y-5"
          >
            {/* 1. TEACH STEP (Micro Visual Card + Mascot) */}
            {step.kind === 'teach' && (
              <div className="space-y-5">
                <div className="flex items-start gap-3">
                  <MascotAvatar mood="excited" className="w-14 h-14 shrink-0" />
                  <div className="bg-white border-2 border-slate-200 rounded-2xl rounded-tl-xs px-4 py-3 text-sm font-bold text-slate-700 shadow-xs">
                    {step.mascotTip}
                  </div>
                </div>

                <div className="bg-white rounded-3xl border-2 border-emerald-200 p-5 sm:p-6 shadow-sm space-y-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider px-3 py-1 rounded-full bg-emerald-100 text-emerald-800">
                    <Sparkles className="w-3.5 h-3.5" /> {step.badge}
                  </span>

                  <div className="bg-gradient-to-b from-emerald-50/70 to-amber-50/40 rounded-2xl p-4 border border-emerald-100">
                    <LessonVisualScene type={step.visual} />
                  </div>

                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                    {step.title}
                  </h2>
                  <p className="text-base text-slate-700 leading-relaxed font-medium">
                    {step.shortText}
                  </p>

                  {step.perKataSentences && step.perKataSentences.length > 0 && (
                    <ArabicPerKataReader sentences={step.perKataSentences} />
                  )}

                  {step.points && step.points.length > 0 && (
                    <TeachPointsList points={step.points} />
                  )}

                  {step.highlight && (
                    <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-950 font-extrabold text-sm flex items-start justify-between gap-2">
                      <span>💡 {step.highlight}</span>
                      {hasArabicText(step.highlight) && (
                        <button
                          type="button"
                          onClick={() => speakArabic(step.highlight ?? '')}
                          title="Dengarkan pelafalan Arab"
                          aria-label="Dengarkan pelafalan Arab"
                          className="p-1.5 rounded-lg bg-amber-200/80 hover:bg-amber-300 text-amber-950 shrink-0 transition cursor-pointer"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* 2. CHOICE STEP */}
            {step.kind === 'choice' && shuffledChoice && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <MascotAvatar
                    mood={feedback ? (feedback.ok ? 'excited' : 'oops') : 'happy'}
                    className="w-14 h-14 shrink-0"
                  />
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                    {step.prompt}
                  </h2>
                </div>

                <div className="space-y-2.5">
                  {shuffledChoice.options.map((opt, idx) => {
                    const isSelected = selectedChoice === idx;
                    const locked = feedback !== null;
                    let cls =
                      'border-slate-200 border-b-4 bg-white hover:border-sky-400 text-slate-800';

                    if (locked) {
                      if (idx === shuffledChoice.correctIndex) {
                        cls = 'border-emerald-500 border-b-4 bg-emerald-50 text-emerald-950';
                      } else if (isSelected) {
                        cls = 'border-rose-400 border-b-4 bg-rose-50 text-rose-950';
                      } else {
                        cls = 'border-slate-200 bg-slate-100 text-slate-400 opacity-70';
                      }
                    } else if (isSelected) {
                      cls = 'border-sky-500 border-b-4 bg-sky-50 text-sky-950 ring-2 ring-sky-500/20';
                    }

                    return (
                      <motion.button
                        key={idx}
                        type="button"
                        disabled={locked}
                        whileTap={!locked ? { scale: 0.98 } : undefined}
                        onClick={() => {
                          playTapSound();
                          setSelectedChoice(idx);
                        }}
                        className={`w-full text-left p-4 rounded-2xl border-2 font-bold text-sm sm:text-base flex items-center gap-3 transition cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        <span
                          className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 ${
                            isSelected
                              ? 'bg-sky-600 text-white'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="flex-1">{opt}</span>
                        {hasArabicText(opt) && (
                          <span
                            role="button"
                            tabIndex={0}
                            onClick={(e) => {
                              e.stopPropagation();
                              speakArabic(opt);
                            }}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                e.stopPropagation();
                                speakArabic(opt);
                              }
                            }}
                            title="Dengarkan pelafalan Arab"
                            aria-label="Dengarkan pelafalan Arab"
                            className="p-1.5 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-700 shrink-0 transition cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </span>
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3. ARRANGE WORD-BANK STEP (Duolingo Tile Builder!) */}
            {step.kind === 'arrange' && (
              <div className="space-y-5">
                <div className="flex items-center gap-3">
                  <MascotAvatar
                    mood={feedback ? (feedback.ok ? 'excited' : 'oops') : 'happy'}
                    className="w-14 h-14 shrink-0"
                  />
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug">
                    {step.prompt}
                  </h2>
                </div>

                {/* Answer Tray */}
                <div className="min-h-[88px] bg-white rounded-3xl border-2 border-dashed border-slate-300 p-4 flex flex-wrap gap-2 items-center">
                  {placedTokens.length === 0 && (
                    <span className="text-sm font-semibold text-slate-400">
                      {step.ignoreOrder
                        ? 'Ketuk kepingan yang tepat di bawah (urutan bebas)...'
                        : 'Ketuk kepingan kata di bawah secara berurutan...'}
                    </span>
                  )}
                  {placedTokens.map((tok, i) => (
                    <motion.button
                      key={`${tok}-${i}`}
                      layout
                      type="button"
                      disabled={feedback !== null}
                      whileTap={{ scale: 0.94 }}
                      onClick={() => {
                        if (hasArabicText(tok)) {
                          speakArabic(tok);
                        } else {
                          playTapSound();
                        }
                        setPlacedTokens((prev) => prev.filter((_, idx) => idx !== i));
                      }}
                      className="px-3.5 py-2.5 rounded-2xl bg-sky-50 border-2 border-b-4 border-sky-400 text-sky-950 font-extrabold text-sm cursor-pointer disabled:cursor-default"
                    >
                      {step.ignoreOrder ? tok : `${i + 1}. ${tok}`}
                    </motion.button>
                  ))}
                </div>

                {/* Word Bank */}
                <div className="flex flex-wrap gap-2.5 justify-center pt-2">
                  {arrangeBank.map((tok, i) => {
                    const isUsed = placedTokens.includes(tok);
                    return (
                      <motion.button
                        key={`${tok}-bank-${i}`}
                        type="button"
                        disabled={isUsed || feedback !== null}
                        whileTap={!isUsed ? { scale: 0.94 } : undefined}
                        onClick={() => {
                          if (hasArabicText(tok)) {
                            speakArabic(tok);
                          } else {
                            playTapSound();
                          }
                          setPlacedTokens((prev) => [...prev, tok]);
                        }}
                        className={`px-4 py-2.5 rounded-2xl border-2 border-b-4 font-extrabold text-sm transition cursor-pointer ${
                          isUsed
                            ? 'bg-slate-200 border-slate-200 text-transparent select-none cursor-default'
                            : 'bg-white border-slate-300 hover:border-emerald-400 text-slate-800'
                        }`}
                      >
                        {tok}
                      </motion.button>
                    );
                  })}
                </div>

                {placedTokens.length > 0 && feedback === null && (
                  <div className="flex justify-center">
                    <button
                      type="button"
                      onClick={() => {
                        playTapSound();
                        setPlacedTokens([]);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Kosongkan susunan
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 4. MATCH PAIRS STEP */}
            {step.kind === 'match' && (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MascotAvatar
                    mood={feedback?.ok ? 'excited' : 'happy'}
                    className="w-14 h-14 shrink-0"
                  />
                  <div>
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                      {step.prompt}
                    </h2>
                    <p className="text-xs font-bold text-slate-500">
                      Ketuk kartu kuning di kiri, lalu pasangan birunya di kanan ({matchedPairs.length}/{step.pairs.length})
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5 items-stretch">
                  <div className="space-y-2 flex flex-col">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700 bg-amber-100/80 border border-amber-200 rounded-xl px-2.5 py-1 text-center">
                      1. Pilih Istilah
                    </div>
                    {step.pairs.map((p) => {
                      const done = matchedPairs.includes(p.id);
                      const sel = selectedMatchLeft === p.id;
                      const wrong = wrongMatch?.left === p.id;
                      return (
                        <motion.button
                          key={p.id}
                          type="button"
                          disabled={done}
                          animate={wrong ? { x: [-4, 4, -4, 4, 0] } : undefined}
                          whileTap={!done ? { scale: 0.96 } : undefined}
                          onClick={() => {
                            if (hasArabicText(p.left)) {
                              speakArabic(p.left);
                            } else {
                              playTapSound();
                            }
                            setSelectedMatchLeft(p.id);
                          }}
                          className={`w-full flex-1 text-left p-2.5 sm:p-3.5 rounded-2xl border-2 border-b-4 font-extrabold text-xs sm:text-sm leading-snug transition cursor-pointer flex items-center ${
                            done
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-55'
                              : wrong
                              ? 'bg-rose-50 border-rose-400 text-rose-800'
                              : sel
                              ? 'bg-amber-200 border-amber-500 text-amber-950 ring-2 ring-amber-400/40'
                              : 'bg-amber-50/80 border-amber-300 hover:border-amber-500 text-amber-950'
                          }`}
                        >
                          {p.left}
                        </motion.button>
                      );
                    })}
                  </div>

                  <div className="space-y-2 flex flex-col">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-sky-700 bg-sky-100/80 border border-sky-200 rounded-xl px-2.5 py-1 text-center">
                      2. Pilih Pasangan
                    </div>
                    {matchRight.map((p) => {
                      const done = matchedPairs.includes(p.id);
                      const wrong = wrongMatch?.right === p.id;
                      return (
                        <motion.button
                          key={p.id}
                          type="button"
                          disabled={done || !selectedMatchLeft}
                          animate={wrong ? { x: [-4, 4, -4, 4, 0] } : undefined}
                          whileTap={!done && selectedMatchLeft ? { scale: 0.96 } : undefined}
                          onClick={() => {
                            if (hasArabicText(p.right)) {
                              speakArabic(p.right);
                            }
                            handleMatchRight(p.id);
                          }}
                          className={`w-full flex-1 text-left p-2.5 sm:p-3.5 rounded-2xl border-2 border-b-4 font-bold text-xs sm:text-sm leading-snug transition cursor-pointer flex items-center ${
                            done
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700 opacity-55'
                              : wrong
                              ? 'bg-rose-50 border-rose-400 text-rose-800'
                              : selectedMatchLeft
                              ? 'bg-sky-50 border-sky-400 hover:border-sky-600 text-sky-950'
                              : 'bg-slate-50 border-slate-200 text-slate-500'
                          }`}
                        >
                          {p.right}
                        </motion.button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Duolingo Sticky Bottom Action / Feedback Drawer */}
      <footer
        className={`fixed bottom-0 inset-x-0 z-30 border-t-2 transition-colors ${
          feedback
            ? feedback.ok
              ? 'bg-emerald-100 border-emerald-300'
              : 'bg-rose-100 border-rose-300'
            : 'bg-white border-slate-200'
        }`}
      >
        <div className="max-w-2xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {feedback ? (
            <>
              <div className="flex items-start gap-2.5">
                {feedback.ok ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-6 h-6 text-rose-600 shrink-0 mt-0.5" />
                )}
                <div>
                  <div
                    className={`font-extrabold text-base ${
                      feedback.ok ? 'text-emerald-900' : 'text-rose-900'
                    }`}
                  >
                    {feedback.ok ? 'Benar Sekali!' : 'Belum Tepat!'}
                  </div>
                  <p
                    className={`text-xs sm:text-sm font-semibold ${
                      feedback.ok ? 'text-emerald-800' : 'text-rose-800'
                    }`}
                  >
                    {feedback.msg}
                  </p>
                </div>
              </div>
              {step.kind === 'arrange' && !feedback.ok ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    playTapSound();
                    setFeedback(null);
                  }}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-2xl border-b-4 active:border-b-0 active:translate-y-0.5 text-white font-extrabold text-sm tracking-wide uppercase transition cursor-pointer shrink-0 bg-amber-500 hover:bg-amber-600 border-amber-700 inline-flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" /> Coba Susun Lagi
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={advanceStep}
                  className={`w-full sm:w-auto px-7 py-3.5 rounded-2xl border-b-4 active:border-b-0 active:translate-y-0.5 text-white font-extrabold text-sm tracking-wide uppercase transition cursor-pointer shrink-0 ${
                    feedback.ok
                      ? 'bg-emerald-600 hover:bg-emerald-700 border-emerald-800'
                      : 'bg-rose-600 hover:bg-rose-700 border-rose-800'
                  }`}
                >
                  Lanjutkan →
                </motion.button>
              )}
            </>
          ) : step.kind === 'teach' ? (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={advanceStep}
              className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-0.5 text-white font-extrabold text-sm tracking-wide uppercase flex items-center justify-center gap-2 transition cursor-pointer"
            >
              Saya Paham, Lanjut! <ArrowRight className="w-4 h-4" />
            </motion.button>
          ) : step.kind === 'choice' ? (
            <motion.button
              type="button"
              disabled={selectedChoice === null}
              whileTap={selectedChoice !== null ? { scale: 0.97 } : undefined}
              onClick={handleCheckChoice}
              className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-300 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-0.5 text-white font-extrabold text-sm tracking-wide uppercase transition cursor-pointer disabled:cursor-not-allowed"
            >
              Periksa Jawaban
            </motion.button>
          ) : step.kind === 'arrange' ? (
            <motion.button
              type="button"
              disabled={placedTokens.length === 0}
              whileTap={placedTokens.length > 0 ? { scale: 0.97 } : undefined}
              onClick={handleCheckArrange}
              className="w-full py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-slate-200 disabled:text-slate-400 disabled:border-slate-300 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-0.5 text-white font-extrabold text-sm tracking-wide uppercase transition cursor-pointer disabled:cursor-not-allowed"
            >
              Periksa Susunan
            </motion.button>
          ) : (
            <div className="w-full text-center text-xs font-bold text-slate-500">
              Pasangkan semua kartu di atas untuk melanjutkan...
            </div>
          )}
        </div>
      </footer>

      {/* Material Peek Modal while answering questions */}
      {materialPeekModal}
    </div>
  );
};
