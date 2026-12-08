import { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3,
  BookMarked,
  BookOpen,
  Loader2,
  LogOut,
  Trophy,
  Volume2,
  VolumeX
} from 'lucide-react';
import { findClassByToken, loadClassById } from './data/classes';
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
    Boolean(initialSession && findClassByToken(initialSession.classId))
  );

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [activeLesson, setActiveLesson] = useState<LessonNode | null>(null);
  const [showParentModal, setShowParentModal] = useState(false);
  const [showMufrodatModal, setShowMufrodatModal] = useState(false);
  const [soundOn, setSoundOn] = useState(() => isSoundEnabled());

  useEffect(() => {
    if (!initialSession || !findClassByToken(initialSession.classId)) {
      return;
    }
    let cancelled = false;
    loadClassById(initialSession.classId)
      .then((cls) => {
        if (cancelled) return;
        if (cls) {
          setActiveClass(cls);
          setProgress(loadProgress(cls.id, initialSession.studentName));
          setSelectedSubjectId(cls.subjects[0]?.id ?? '');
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
    setSelectedSubjectId(cls.subjects[0]?.id ?? '');
    setActiveLesson(null);
  };

  const handleLogout = () => {
    playTapSound();
    saveSession(null);
    setActiveClass(null);
    setStudentName('');
    setProgress(null);
    setActiveLesson(null);
    setShowMufrodatModal(false);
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

  const activeSubject: Subject =
    activeClass.subjects.find((s) => s.id === selectedSubjectId) ?? activeClass.subjects[0];
  const hasArabicSubject = activeClass.subjects.some(
    (s) => s.icon === 'languages' || s.id.includes('arab')
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-emerald-50/20 to-amber-50/20 flex flex-col">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 border-b-2 border-emerald-700 text-white flex items-center justify-center shrink-0 shadow-sm">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-extrabold text-emerald-700 uppercase tracking-wider truncate">
                {activeClass.badge}
              </div>
              <div className="text-sm font-extrabold text-slate-900 truncate">
                Halo, {studentName}!
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <motion.div
              key={progress.xp}
              initial={{ scale: 1.15 }}
              animate={{ scale: 1 }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-xs sm:text-sm"
            >
              <Trophy className="w-4 h-4 text-amber-600" />
              <span>{progress.xp} XP</span>
            </motion.div>

            <button
              type="button"
              onClick={toggleSound}
              className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer"
              title={soundOn ? 'Matikan Suara' : 'Nyalakan Suara'}
              aria-label="Toggle Sound"
            >
              {soundOn ? (
                <Volume2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <VolumeX className="w-4 h-4 text-slate-400" />
              )}
            </button>

            {hasArabicSubject && (
              <button
                type="button"
                onClick={() => {
                  playTapSound();
                  setShowMufrodatModal(true);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-800 font-extrabold text-xs sm:text-sm transition cursor-pointer"
                title="Buka Kamus Kosakata Bahasa Arab"
              >
                <BookMarked className="w-4 h-4" />
                <span className="hidden sm:inline">Kamus Arab</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                playTapSound();
                setShowParentModal(true);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm transition cursor-pointer"
              title="Laporan Orang Tua"
            >
              <BarChart3 className="w-4 h-4" />
              <span className="hidden sm:inline">Progres</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className="p-2 rounded-xl bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-600 transition cursor-pointer"
              title="Ganti Kelas / Keluar"
              aria-label="Ganti Kelas"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Subject Switcher Bar */}
      <div className="max-w-3xl w-full mx-auto px-4 pt-5 pb-2">
        <div
          className={`grid gap-2.5 sm:gap-3 ${
            activeClass.subjects.length === 3
              ? 'grid-cols-2 sm:grid-cols-3'
              : activeClass.subjects.length >= 4
              ? 'grid-cols-2 md:grid-cols-4'
              : 'grid-cols-2'
          }`}
        >
          {activeClass.subjects.map((subj) => {
            const isSelected = subj.id === activeSubject.id;
            const totalLessons = subj.units.flatMap((u) => u.lessons).length;
            const doneCount = subj.units
              .flatMap((u) => u.lessons)
              .filter((l) => progress.lessons[l.id]?.completed).length;

            const selectedStyle =
              subj.color === 'amber'
                ? 'bg-white border-amber-500 ring-2 ring-amber-500/15 shadow-sm'
                : subj.color === 'sky'
                ? 'bg-white border-sky-500 ring-2 ring-sky-500/15 shadow-sm'
                : subj.color === 'violet'
                ? 'bg-white border-violet-500 ring-2 ring-violet-500/15 shadow-sm'
                : 'bg-white border-emerald-500 ring-2 ring-emerald-500/15 shadow-sm';

            return (
              <motion.button
                key={subj.id}
                type="button"
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  playTapSound();
                  setSelectedSubjectId(subj.id);
                }}
                className={`text-left p-3 sm:p-3.5 rounded-3xl border-2 border-b-4 flex items-center gap-2.5 sm:gap-3 transition cursor-pointer ${
                  isSelected
                    ? selectedStyle
                    : 'bg-white/75 border-slate-200 hover:border-slate-300 opacity-85 hover:opacity-100'
                }`}
              >
                {subj.icon === 'scroll' ? (
                  <SirahVectorBadge className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
                ) : subj.icon === 'book' ? (
                  <FiqihVectorBadge className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
                ) : subj.icon === 'languages' ? (
                  <ArabicVectorBadge className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
                ) : (
                  <AkidahVectorBadge className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
                )}
                <div className="min-w-0">
                  <div className="font-extrabold text-slate-900 text-xs sm:text-sm leading-tight truncate">
                    {subj.title}
                  </div>
                  <div className="text-[11px] font-bold text-slate-500 mt-0.5">
                    {doneCount}/{totalLessons} Level
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Duolingo Winding Path */}
      <main className="flex-1 max-w-3xl w-full mx-auto px-4 py-4">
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
