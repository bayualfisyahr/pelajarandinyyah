import type { ClassConfig } from '../types/curriculum';

export interface ClassSummary {
  id: string;
  token: string;
  name: string;
  badge: string;
  description: string;
}

export const CLASS_SUMMARIES: ClassSummary[] = [
  {
    id: 'kelas5',
    token: 'KELAS5',
    name: 'Kelas 5',
    badge: 'SAS 2026 • Kelas 5',
    description:
      'Jalur belajar interaktif Akidah Akhlak, Sirah (Khulafa’ ar-Rasyidun), Fiqih (Syarat & Rukun Shalat), dan Bahasa Arab.'
  },
  {
    id: 'kelas6',
    token: 'KELAS6',
    name: 'Kelas 6',
    badge: 'SAS 2026 • Kelas 6',
    description:
      'Jalur belajar interaktif Akidah Akhlak (Hadits 1–8), Sirah Ulama (Abu Hanifah & Malik), Fiqih, dan Bahasa Arab (Sekolahku, Bilangan 11–20 & Laisa).'
  }
];

export function findClassByToken(rawToken: string): ClassSummary | undefined {
  const normalized = rawToken.trim().toUpperCase().replace(/\s+/g, '');
  if (!normalized) return undefined;

  return CLASS_SUMMARIES.find((cls) => {
    const tokenMatch = cls.token.toUpperCase() === normalized;
    const idMatch = cls.id.toUpperCase() === normalized;
    // Allow convenient shorthand like "5" -> KELAS5, "6" -> KELAS6
    const shortMatch =
      (normalized === '5' && cls.id === 'kelas5') ||
      (normalized === '6' && cls.id === 'kelas6');
    return tokenMatch || idMatch || shortMatch;
  });
}

export async function loadClassById(classId: string): Promise<ClassConfig | undefined> {
  const summary = findClassByToken(classId);
  const targetId = summary?.id ?? classId.trim().toLowerCase();

  if (targetId === 'kelas5') {
    const mod = await import('./kelas5');
    return mod.kelas5Data;
  }
  if (targetId === 'kelas6') {
    const mod = await import('./kelas6');
    return mod.kelas6Data;
  }
  return undefined;
}
