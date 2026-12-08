export type SubjectColor = 'emerald' | 'amber' | 'sky' | 'violet';

export type LessonVisualType =
  | 'niat-house'
  | 'rukun-pillars'
  | 'neighbor-map'
  | 'qanaah-scale'
  | 'khulafa-scroll'
  | 'khalifah-shield'
  | 'heart-garden'
  | 'shalat-pillar'
  | 'cinta-rasul'
  | 'malu-mirror'
  | 'abu-hanifah'
  | 'imam-malik'
  | 'fiqih-shalat'
  | 'fiqih-suci'
  | 'fiqih-sahwi'
  | 'arabic-zharaf'
  | 'arabic-huna'
  | 'arabic-dhamir'
  | 'arabic6-sekolah'
  | 'arabic6-adad'
  | 'arabic6-laisa';

export interface TeachLine {
  arabic?: string;
  latin?: string;
  text: string;
  status?: 'correct' | 'wrong';
}

export interface TeachPoint {
  label?: string;
  text?: string;
  lines?: TeachLine[];
}

export interface ArabicWord {
  ar: string;
  punct?: string;
  tr: string;
  id: string;
  type?: string;
}

export interface ArabicSentence {
  id: string;
  label?: string;
  arabic: string;
  translation: string;
  footnote?: string;
  audioText?: string;
  words: ArabicWord[];
}

/**
 * Bite-sized interactive Duolingo-style steps inside a lesson
 */
export type LessonStep =
  | {
      id: string;
      kind: 'teach';
      badge: string;
      title: string;
      shortText: string;
      points?: TeachPoint[];
      perKataSentences?: ArabicSentence[];
      highlight?: string;
      visual: LessonVisualType;
      mascotTip: string;
    }
  | {
      id: string;
      kind: 'choice';
      prompt: string;
      mascotTip?: string;
      visual?: LessonVisualType;
      options: string[];
      correctIndex: number;
      explanation: string;
    }
  | {
      id: string;
      kind: 'arrange';
      prompt: string;
      mascotTip?: string;
      /** Correct sequence of tiles */
      correctTokens: string[];
      /** If true, any order of the exact correctTokens set is accepted */
      ignoreOrder?: boolean;
      /** Optional alternative valid orders */
      acceptedOrders?: string[][];
      /** Optional extra distractor tiles */
      extraTokens?: string[];
      explanation: string;
    }
  | {
      id: string;
      kind: 'match';
      prompt: string;
      pairs: { id: string; left: string; right: string }[];
      explanation: string;
    };

export interface LessonNode {
  id: string;
  title: string;
  subtitle: string;
  xpReward: number;
  icon: 'star' | 'book' | 'shield' | 'crown' | 'flame';
  steps: LessonStep[];
}

export interface SubjectUnit {
  id: string;
  title: string;
  subtitle: string;
  color: SubjectColor;
  lessons: LessonNode[];
}

export interface Subject {
  id: string;
  title: string;
  subtitle: string;
  icon: 'heart' | 'scroll' | 'book' | 'languages';
  color: SubjectColor;
  units: SubjectUnit[];
}

export interface ClassConfig {
  id: string;
  token: string;
  name: string;
  badge: string;
  description: string;
  subjects: Subject[];
}

export interface LessonProgress {
  completed: boolean;
  stars: number; // 1..3
  bestAccuracy: number; // 0..100
  attempts: number;
  lastPlayedAt: string;
}

export interface StudentProgress {
  studentName: string;
  classId: string;
  xp: number;
  streakDays: number;
  lessons: Record<string, LessonProgress>;
}
