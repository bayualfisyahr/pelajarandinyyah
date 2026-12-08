import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  BarChart3,
  BookMarked,
  ChevronRight,
  Loader2,
  LogOut,
  Menu,
  Sparkles,
  Trophy,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { findClassById, loadClassById } from './data/classes';
import type { ClassConfig, LessonNode, StudentProgress, Subject } from './types/curriculum';
import {
  clearProgress,
  loadProgress,
  loadSession,
  recordLessonResult,
  saveSession
} from './utils/storage';
import { isSoundEnabled, playTapSound, setSoundEnabled } from './utils/sound';
import { TokenGate } from './components/TokenGate';

const LearningPath = lazy(() =>
  import('./components/LearningPath').then((m) => ({ default: m.LearningPath }))
);
const LessonRunner = lazy(() =>
  import('./components/lesson/LessonRunner').then((m) => ({ default: m.LessonRunner }))
);
const ParentReportModal = lazy(() =>
  import('./components/ParentReportModal').then((m) => ({ default: m.ParentReportModal }))
);
const MufrodatModal = lazy(() =>
  import('./components/MufrodatModal').then((m) => ({ default: m.MufrodatModal }))
);
import {
  AkidahVectorBadge,
  ArabicVectorBadge,
  FiqihVectorBadge,
  SirahVectorBadge
} from './components/vectors/VectorIllustrations';

export function App() {
  const [initialSession] = useState(() => loadSession());
  const [activeClass, setActiveClass] = useState<ClassConfig | null>(null);
  const [studentName, setStudentName] = useState(() => initialSession?.studentName ?? '');
  const [progress, setProgress] = useState<StudentProgress | null>(null);
  const [isLoadingClass, setIsLoadingClass] = useState(() =>
    Boolean(initialSession && findClassById(initialSession.classId))
  );

  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [activeLesson, setActiveLesson] = useState<LessonNode | null>(null);
  const [showParentModal, setShowParentModal] = useState(false);
  const [showMufrodatModal, setShowMufrodatModal] = useState(false);
  const [showHeaderMenu, setShowHeaderMenu] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());
  const headerMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      const nextSubjectId = (event.state as { subjectId?: string } | null)?.subjectId ?? null;
      setSelectedSubjectId(nextSubjectId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (!showHeaderMenu) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (headerMenuRef.current && !headerMenuRef.current.contains(event.target as Node)) {
        setShowHeaderMenu(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowHeaderMenu(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showHeaderMenu]);

  useEffect(() => {
    if (!initialSession || !findClassById(initialSession.classId)) {
      return;
    }
    let cancelled = false;
    loadClassById(initialSession.classId)
      .then((cls) => {
        if (cancelled) return;
        if (cls) {
          setActiveClass(cls);
          setProgress(loadProgress(cls.id, initialSession.studentName));
          setSelectedSubjectId(null);
        }
        setIsLoadingClass(false);
      })
      .catch(() => {
        if (!cancelled) {
          setIsLoadingClass(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [initialSession]);

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playTapSound();
  };

  const handleEnterClass = (cls: ClassConfig, name: string) => {
    setActiveClass(cls);
    setStudentName(name);
    setProgress(loadProgress(cls.id, name));
    saveSession({ classId: cls.id, studentName: name });
    setSelectedSubjectId(null);
    setActiveLesson(null);
  };

  const handleOpenSubject = (subjectId: string) => {
    playTapSound();
    setShowHeaderMenu(false);
    setSelectedSubjectId(subjectId);
    window.history.pushState({ subjectId }, '');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleBackHome = () => {
    playTapSound();
    setShowHeaderMenu(false);
    if ((window.history.state as { subjectId?: string } | null)?.subjectId) {
      window.history.back();
    } else {
      setSelectedSubjectId(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleLogout = () => {
    playTapSound();
    saveSession(null);
    setActiveClass(null);
    setStudentName('');
    setProgress(null);
    setSelectedSubjectId(null);
    setActiveLesson(null);
    setShowMufrodatModal(false);
    setShowHeaderMenu(false);
  };

  if (isLoadingClass) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50/40 to-amber-50 flex flex-col items-center justify-center p-6 gap-3">
        <Loader2 className="w-10 h-10 text-emerald-600 animate-spin" />
        <p className="text-sm font-extrabold text-slate-700">
          Menyiapkan arena belajar...
        </p>
      </div>
    );
  }

  if (!activeClass || !progress) {
    return <TokenGate onEnterClass={handleEnterClass} />;
  }

  // Full-screen Duolingo Lesson Runner when playing a level
  if (activeLesson) {
    return (
      <Suspense
        fallback={
          <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 gap-3">
            <Loader2 className="w-9 h-9 text-emerald-600 animate-spin" />
            <p className="text-sm font-extrabold text-slate-700">Memuat level...</p>
          </div>
        }
      >
        <LessonRunner
          key={activeLesson.id}
          lesson={activeLesson}
          priorProgress={progress.lessons[activeLesson.id]}
          onExit={() => setActiveLesson(null)}
          onFinish={(accuracy, earnedXp) => {
            setProgress((curr) =>
              curr ? recordLessonResult(curr, activeLesson.id, accuracy, earnedXp) : curr
            );
          }}
        />
      </Suspense>
    );
  }

  const activeSubject: Subject | null = selectedSubjectId
    ? activeClass.subjects.find((s) => s.id === selectedSubjectId) ?? null
    : null;
  const hasArabicSubject = activeClass.subjects.some(
    (s) => s.icon === 'languages' || s.id.includes('arab')
  );
  const allClassLessons = activeClass.subjects.flatMap((subj) =>
    subj.units.flatMap((u) => u.lessons)
  );
  const completedClassLessons = allClassLessons.filter(
    (lesson) => progress.lessons[lesson.id]?.completed
  ).length;

  const renderSubjectBadge = (icon: Subject['icon'], className: string) => {
    if (icon === 'scroll') return <SirahVectorBadge className={className} />;
    if (icon === 'book') return <FiqihVectorBadge className={className} />;
    if (icon === 'languages') return <ArabicVectorBadge className={className} />;
    return <AkidahVectorBadge className={className} />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-emerald-50/20 to-amber-50/20 flex flex-col">
      {/* Top Navbar: Logo on Left, XP + Hamburger Menu on Right */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              if (activeSubject) {
                handleBackHome();
              } else {
                playTapSound();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center min-w-0 cursor-pointer focus:outline-none"
            aria-label="SDIT Al Maahyrah — Beranda"
          >
            <img
              src={`${import.meta.env.BASE_URL}logo-almaahyrah.png`}
              alt="SDIT Al Maahyrah"
              className="h-9 sm:h-10 w-auto max-w-[195px] sm:max-w-[235px] object-contain"
            />
          </button>

          <div className="flex items-center gap-2 shrink-0">
            <motion.div
              key={progress.xp}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              <Trophy className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{progress.xp} XP</span>
            </motion.div>

            <div className="relative" ref={headerMenuRef}>
              <button
                type="button"
                onClick={() => {
                  playTapSound();
                  setShowHeaderMenu((open) => !open);
                }}
                aria-expanded={showHeaderMenu}
                aria-haspopup="menu"
                aria-label="Menu utama"
                className="p-2 sm:p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
              >
                {showHeaderMenu ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>

              {showHeaderMenu && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-60 rounded-2xl bg-white border-2 border-slate-200 shadow-xl py-1.5 z-40"
                >
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">
                      {activeClass.name}
                    </div>
                    <div className="text-sm font-extrabold text-slate-900 truncate">
                      {studentName}
                    </div>
                  </div>

                  {hasArabicSubject && (
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        playTapSound();
                        setShowHeaderMenu(false);
                        setShowMufrodatModal(true);
                      }}
                      className="w-full px-3.5 py-2.5 text-left flex items-center gap-2.5 text-sm font-bold text-violet-800 hover:bg-violet-50 transition cursor-pointer"
                    >
                      <BookMarked className="w-4 h-4 shrink-0" />
                      <span>Kamus Bahasa Arab</span>
                    </button>
                  )}

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      playTapSound();
                      setShowHeaderMenu(false);
                      setShowParentModal(true);
                    }}
                    className="w-full px-3.5 py-2.5 text-left flex items-center gap-2.5 text-sm font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <BarChart3 className="w-4 h-4 shrink-0" />
                    <span>Laporan Progres</span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      toggleSound();
                    }}
                    className="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 text-sm font-bold text-slate-700 hover:bg-slate-50 transition cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5">
                      {soundOn ? (
                        <Volume2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <VolumeX className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                      <span>Suara Efek</span>
                    </span>
                    <span
                      className={`text-xs font-extrabold px-2 py-0.5 rounded-lg ${
                        soundOn
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {soundOn ? 'Aktif' : 'Mati'}
                    </span>
                  </button>

                  <div className="my-1 border-t border-slate-100" />

                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleLogout}
                    className="w-full px-3.5 py-2.5 text-left flex items-center gap-2.5 text-sm font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 shrink-0" />
                    <span>Ganti Kelas / Keluar</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {!activeSubject ? (
        /* Home Dashboard: Greeting Card + Subject Cards */
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-5 sm:py-6 space-y-6">
          <motion.section
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-600 to-teal-700 text-white p-5 sm:p-6 shadow-lg shadow-emerald-900/10 border-b-4 border-emerald-800"
          >
            <div className="relative z-10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-extrabold tracking-wide uppercase">
                  <Sparkles className="w-3.5 h-3.5" /> {activeClass.name}
                </span>
                <span className="text-xs font-bold bg-emerald-950/25 px-3 py-1 rounded-full">
                  {completedClassLessons}/{allClassLessons.length} Level Selesai
                </span>
              </div>

              <div>
                <h1 className="text-lg sm:text-xl font-extrabold leading-snug">
                  Assalamu&apos;alaikum {studentName} 👋
                </h1>
                <p className="text-sm sm:text-base text-emerald-50 font-semibold mt-1 leading-relaxed">
                  Selamat belajar, jangan lupa meminta pertolongan kepada Allah 🤲✨
                </p>
              </div>
            </div>

            <div className="w-36 h-36 rounded-full bg-white/10 absolute -right-10 -bottom-12 pointer-events-none" />
          </motion.section>

          <section className="space-y-3">
            <div className="flex items-baseline justify-between gap-2 px-1">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
                Mata Pelajaran
              </h2>
              <span className="text-xs font-bold text-slate-500">
                Pilih untuk buka materi
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {activeClass.subjects.map((subj) => {
                const totalLessons = subj.units.flatMap((u) => u.lessons).length;
                const doneCount = subj.units
                  .flatMap((u) => u.lessons)
                  .filter((l) => progress.lessons[l.id]?.completed).length;
                const pct = totalLessons > 0 ? Math.round((doneCount / totalLessons) * 100) : 0;

                const cardAccent =
                  subj.color === 'amber'
                    ? 'border-amber-200 hover:border-amber-400'
                    : subj.color === 'sky'
                    ? 'border-sky-200 hover:border-sky-400'
                    : subj.color === 'violet'
                    ? 'border-violet-200 hover:border-violet-400'
                    : 'border-emerald-200 hover:border-emerald-400';

                const barColor =
                  subj.color === 'amber'
                    ? 'bg-amber-500'
                    : subj.color === 'sky'
                    ? 'bg-sky-500'
                    : subj.color === 'violet'
                    ? 'bg-violet-500'
                    : 'bg-emerald-500';

                return (
                  <motion.button
                    key={subj.id}
                    type="button"
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleOpenSubject(subj.id)}
                    className={`w-full text-left p-4 rounded-3xl bg-white border-2 border-b-4 shadow-sm hover:shadow-md transition cursor-pointer flex items-center gap-3.5 ${cardAccent}`}
                  >
                    {renderSubjectBadge(subj.icon, 'w-14 h-14 shrink-0')}
                    <div className="flex-1 min-w-0">
                      <div className="font-extrabold text-slate-900 text-base leading-snug">
                        {subj.title}
                      </div>
                      <div className="text-xs font-bold text-slate-500 mt-0.5">
                        {subj.units.length} Unit • {doneCount}/{totalLessons} Level
                      </div>
                      <div className="mt-2.5 h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-400 shrink-0" />
                  </motion.button>
                );
              })}
            </div>
          </section>
        </main>
      ) : (
        /* Subject Learning Path Page */
        <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-4 sm:py-5 space-y-4">
          <div className="flex items-center justify-between gap-3 bg-white border-2 border-slate-200/80 rounded-2xl px-3 py-2.5 shadow-xs">
            <button
              type="button"
              onClick={handleBackHome}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs sm:text-sm transition cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Semua Mapel</span>
            </button>

            <div className="flex items-center gap-2 min-w-0">
              {renderSubjectBadge(activeSubject.icon, 'w-7 h-7 shrink-0')}
              <span className="font-extrabold text-slate-900 text-sm truncate">
                {activeSubject.title}
              </span>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="py-12 flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
              </div>
            }
          >
            <LearningPath
              subject={activeSubject}
              progress={progress}
              onStartLesson={(lesson) => setActiveLesson(lesson)}
            />
          </Suspense>
        </main>
      )}

      {/* Parent Progress Modal */}
      {showParentModal && (
        <Suspense fallback={null}>
          <ParentReportModal
            isOpen={showParentModal}
            onClose={() => setShowParentModal(false)}
            classConfig={activeClass}
            progress={progress}
            onResetProgress={() => {
              setProgress(clearProgress(activeClass.id, studentName));
            }}
          />
        </Suspense>
      )}

      {/* Arabic Vocabulary Dictionary Modal */}
      {hasArabicSubject && showMufrodatModal && (
        <Suspense fallback={null}>
          <MufrodatModal
            isOpen={showMufrodatModal}
            onClose={() => setShowMufrodatModal(false)}
            classConfig={activeClass}
          />
        </Suspense>
      )}
    </div>
  );
}

export default App;
