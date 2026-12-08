import type { LessonProgress, StudentProgress } from '../types/curriculum';

const SESSION_KEY = 'sas_pintar_session_v2';
const PROGRESS_PREFIX = 'sas_pintar_progress_v2_';

export interface ActiveSession {
  classId: string;
  studentName: string;
}

export function loadSession(): ActiveSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ActiveSession;
    if (parsed.classId && parsed.studentName) return parsed;
    return null;
  } catch {
    return null;
  }
}

export function saveSession(session: ActiveSession | null): void {
  try {
    if (!session) {
      localStorage.removeItem(SESSION_KEY);
    } else {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage errors
  }
}

function progressKey(classId: string, studentName: string): string {
  const safeName = studentName.trim().toLowerCase().replace(/[^a-z0-9]/g, '_') || 'anak';
  return `${PROGRESS_PREFIX}${classId}_${safeName}`;
}

export function loadProgress(classId: string, studentName: string): StudentProgress {
  try {
    const raw = localStorage.getItem(progressKey(classId, studentName));
    if (raw) {
      return JSON.parse(raw) as StudentProgress;
    }
  } catch {
    // Fallback
  }
  return {
    studentName,
    classId,
    xp: 0,
    streakDays: 1,
    lessons: {}
  };
}

export function saveProgress(progress: StudentProgress): void {
  try {
    localStorage.setItem(progressKey(progress.classId, progress.studentName), JSON.stringify(progress));
  } catch {
    // Ignore storage errors
  }
}

export function calculateLessonXp(
  prev: LessonProgress | undefined,
  earnedXp: number
): number {
  if (!prev?.completed) {
    return earnedXp;
  }
  if (prev.bestAccuracy >= 100) {
    return 0;
  }
  return Math.min(10, earnedXp);
}

export function recordLessonResult(
  current: StudentProgress,
  lessonId: string,
  accuracy: number,
  earnedXp: number
): StudentProgress {
  const prev: LessonProgress | undefined = current.lessons[lessonId];
  const stars = accuracy >= 85 ? 3 : accuracy >= 60 ? 2 : 1;
  const awardedXp = calculateLessonXp(prev, earnedXp);

  const updated: StudentProgress = {
    ...current,
    xp: current.xp + awardedXp,
    lessons: {
      ...current.lessons,
      [lessonId]: {
        completed: true,
        stars: Math.max(prev?.stars ?? 0, stars),
        bestAccuracy: Math.max(prev?.bestAccuracy ?? 0, accuracy),
        attempts: (prev?.attempts ?? 0) + 1,
        lastPlayedAt: new Date().toISOString()
      }
    }
  };

  saveProgress(updated);
  return updated;
}

export function clearProgress(classId: string, studentName: string): StudentProgress {
  const fresh: StudentProgress = {
    studentName,
    classId,
    xp: 0,
    streakDays: 1,
    lessons: {}
  };
  saveProgress(fresh);
  return fresh;
}
