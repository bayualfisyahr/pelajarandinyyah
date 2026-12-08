import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Check, Crown, Flame, Shield, Shuffle, Star, X } from 'lucide-react';
import type {
  LessonNode,
  LessonStep,
  StudentProgress,
  Subject,
  SubjectUnit
} from '../types/curriculum';
import { MascotAvatar } from './lesson/LessonVisuals';
import { TeachPointsList } from './lesson/TeachPointsList';
import { ArabicPerKataReader } from './lesson/ArabicPerKataReader';
import { playTapSound } from '../utils/sound';

function shuffleItems<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface LearningPathProps {
  subject: Subject;
  progress: StudentProgress;
  onStartLesson: (lesson: LessonNode) => void;
}

function NodeIcon({ icon, className }: { icon: LessonNode['icon']; className?: string }) {
  switch (icon) {
    case 'crown':
      return <Crown className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'book':
      return <BookOpen className={className} />;
    case 'flame':
      return <Flame className={className} />;
    default:
      return <Star className={className} />;
  }
}

export const LearningPath: React.FC<LearningPathProps> = ({
  subject,
  progress,
  onStartLesson
}) => {
  const [summaryUnit, setSummaryUnit] = useState<SubjectUnit | null>(null);

  // Find the first uncompleted lesson overall to show the bouncing "MULAI!" badge
  const allLessons = subject.units.flatMap((u) => u.lessons);
  const firstPendingId =
    allLessons.find((l) => !progress.lessons[l.id]?.completed)?.id ?? allLessons[0]?.id;

  const quizPool = useMemo(
    () =>
      subject.units
        .flatMap((u) => u.lessons)
        .flatMap((l) => l.steps)
        .filter(
          (s): s is Extract<LessonStep, { kind: 'choice' | 'arrange' | 'match' }> =>
            s.kind === 'choice' || s.kind === 'arrange' || s.kind === 'match'
        ),
    [subject]
  );

  const tryoutId = `tryout-${subject.id}`;
  const tryoutProgress = progress.lessons[tryoutId];
  const tryoutCount = Math.min(10, quizPool.length);

  const handleStartTryout = () => {
    if (tryoutCount === 0) return;
    playTapSound();
    const picked = shuffleItems(quizPool)
      .slice(0, tryoutCount)
      .map((s, idx) => ({
        ...s,
        id: `${tryoutId}-q-${idx}-${s.id}`
      }));

    const syntheticLesson: LessonNode = {
      id: tryoutId,
      title: `Tryout Campuran: ${subject.title}`,
      subtitle: `Simulasi SAS • ${picked.length} Soal Acak Semua Unit`,
      xpReward: 60,
      icon: 'crown',
      steps: picked
    };
    onStartLesson(syntheticLesson);
  };

  return (
    <div className="space-y-8 pb-12">
      {subject.units.map((unit, unitIdx) => {
        const isAmber = unit.color === 'amber';
        const isSky = unit.color === 'sky';
        const isViolet = unit.color === 'violet';

        const bannerBg = isAmber
          ? 'from-amber-500 to-orange-500 border-amber-700'
          : isSky
          ? 'from-sky-500 to-blue-600 border-sky-700'
          : isViolet
          ? 'from-violet-500 to-purple-600 border-violet-700'
          : 'from-emerald-500 to-teal-600 border-emerald-700';

        const nodeActiveBg = isAmber
          ? 'bg-amber-500 border-amber-700 text-white'
          : isSky
          ? 'bg-sky-500 border-sky-700 text-white'
          : isViolet
          ? 'bg-violet-500 border-violet-700 text-white'
          : 'bg-emerald-500 border-emerald-700 text-white';

        const nodeRing = isAmber
          ? 'ring-amber-300'
          : isSky
          ? 'ring-sky-300'
          : isViolet
          ? 'ring-violet-300'
          : 'ring-emerald-300';

        return (
          <section key={unit.id} className="space-y-6">
            {/* Duolingo Unit Banner */}
            <div
              className={`bg-gradient-to-r ${bannerBg} border-b-4 rounded-3xl p-5 sm:p-6 text-white shadow-md flex flex-col sm:flex-row sm:items-center justify-between gap-4`}
            >
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-white/85">
                  {subject.title} • Bagian {unitIdx + 1}
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold mt-0.5">{unit.title}</h2>
                <p className="text-sm text-white/90 mt-1">{unit.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  playTapSound();
                  setSummaryUnit(unit);
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-white/20 hover:bg-white/30 border border-white/35 text-white font-extrabold text-xs sm:text-sm transition shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Baca Materi</span>
              </button>
            </div>

            {/* Winding Zigzag Stepping-Stone Path */}
            <div className="relative flex flex-col items-center gap-7 py-4">
              {unit.lessons.map((lesson, idx) => {
                const lp = progress.lessons[lesson.id];
                const isDone = Boolean(lp?.completed);
                const isCurrent = lesson.id === firstPendingId;

                // Zigzag horizontal offset (0, +52, 0, -52)
                const offsets = [0, 48, 0, -48];
                const offsetX = offsets[idx % offsets.length];

                return (
                  <div
                    key={lesson.id}
                    className="relative flex flex-col items-center"
                    style={{ transform: `translateX(${offsetX}px)` }}
                  >
                    {/* Mascot cheering next to the active node */}
                    {isCurrent && (
                      <div className="absolute -left-24 sm:-left-28 top-1 hidden xs:flex sm:flex items-center pointer-events-none">
                        <MascotAvatar mood="excited" className="w-16 h-16" />
                      </div>
                    )}

                    {/* Floating "MULAI!" Tooltip on current recommended lesson */}
                    {isCurrent && (
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{ duration: 1.4, repeat: Infinity }}
                        className="mb-2 px-3.5 py-1 rounded-xl bg-white border-2 border-slate-200 shadow-md text-xs font-extrabold uppercase tracking-wider text-emerald-700"
                      >
                        {isDone ? 'ULANGI!' : 'MULAI!'}
                      </motion.div>
                    )}

                    {/* Circular 3D Stepping Stone Button */}
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.07 }}
                      whileTap={{ scale: 0.92, y: 4 }}
                      onClick={() => {
                        playTapSound();
                        onStartLesson(lesson);
                      }}
                      className={`relative w-20 h-20 rounded-full border-b-[6px] flex items-center justify-center shadow-lg transition cursor-pointer ${
                        isDone
                          ? 'bg-amber-400 border-amber-600 text-amber-950'
                          : isCurrent
                          ? `${nodeActiveBg} ring-4 ${nodeRing}`
                          : `${nodeActiveBg} opacity-90 hover:opacity-100`
                      }`}
                    >
                      {isDone ? (
                        <Check className="w-9 h-9 stroke-[3.5]" />
                      ) : (
                        <NodeIcon icon={lesson.icon} className="w-8 h-8" />
                      )}
                    </motion.button>

                    {/* Lesson Title & Stars Pill */}
                    <div className="mt-2.5 text-center max-w-[200px]">
                      {isDone && (
                        <div className="text-base tracking-widest text-amber-400 leading-none mb-1">
                          {'★'.repeat(lp.stars)}
                          <span className="text-slate-200">{'★'.repeat(3 - lp.stars)}</span>
                        </div>
                      )}
                      <div className="text-sm font-extrabold text-slate-900 leading-tight">
                        {lesson.title}
                      </div>
                      <div className="text-[11px] font-bold text-slate-500 mt-0.5">
                        {lesson.subtitle} • +{lesson.xpReward} XP
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {tryoutCount > 0 && (
        <div className="rounded-3xl border-2 border-amber-300 bg-gradient-to-r from-amber-50 via-white to-emerald-50 p-4 sm:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-amber-500 border-b-4 border-amber-700 text-white flex items-center justify-center shrink-0">
              <Shuffle className="w-6 h-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-200/80 text-amber-950 text-[11px] font-extrabold uppercase tracking-wider">
                  Simulasi SAS • {tryoutCount} Soal Acak
                </span>
                {tryoutProgress?.completed && (
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold">
                    Terbaik {tryoutProgress.bestAccuracy}% ({'★'.repeat(tryoutProgress.stars)})
                  </span>
                )}
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
                Tryout Campuran (Simulasi SAS)
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 font-medium mt-0.5">
                Uji pemahaman seluruh unit {subject.title} dengan {tryoutCount} soal acak berhadiah +60 XP!
              </p>
            </div>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={handleStartTryout}
            className="w-full sm:w-auto px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 border-b-4 border-amber-700 active:border-b-0 active:translate-y-0.5 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition shrink-0 cursor-pointer"
          >
            <Crown className="w-4 h-4" />
            <span>{tryoutProgress?.completed ? 'Coba Lagi' : 'Mulai Tryout'}</span>
          </motion.button>
        </div>
      )}

      {/* Unit Material Summary Modal */}
      {summaryUnit && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden">
            <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
              <div>
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
                  Rangkuman Materi • {subject.title}
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
                  {summaryUnit.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  playTapSound();
                  setSummaryUnit(null);
                }}
                aria-label="Tutup rangkuman"
                className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
              {summaryUnit.lessons.map((lesson) => {
                const teaches = lesson.steps.filter(
                  (s): s is Extract<typeof s, { kind: 'teach' }> => s.kind === 'teach'
                );
                if (teaches.length === 0) return null;

                return (
                  <div key={lesson.id} className="space-y-3">
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2">
                      <div>
                        <h4 className="font-extrabold text-slate-900 text-base">{lesson.title}</h4>
                        <p className="text-xs font-bold text-slate-500">{lesson.subtitle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          playTapSound();
                          setSummaryUnit(null);
                          onStartLesson(lesson);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-extrabold text-xs transition shrink-0 cursor-pointer"
                      >
                        Latihan →
                      </button>
                    </div>

                    <div className="space-y-3">
                      {teaches.map((ts) => (
                        <div
                          key={ts.id}
                          className="rounded-2xl border-2 border-slate-100 bg-slate-50/60 p-4 space-y-2.5"
                        >
                          <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            {ts.badge}
                          </span>
                          <h5 className="text-sm sm:text-base font-extrabold text-slate-900">
                            {ts.title}
                          </h5>
                          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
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
                  </div>
                );
              })}
            </div>

            <div className="p-4 border-t border-slate-100 bg-slate-50 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  playTapSound();
                  setSummaryUnit(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm transition cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
