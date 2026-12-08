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
    token: 'bilalbinrabah',
    name: 'Kelas 5',
    badge: 'SAS 2026 • Kelas 5',
    description:
      'Jalur belajar interaktif Akidah Akhlak, Sirah (Khulafa’ ar-Rasyidun), Fiqih (Syarat & Rukun Shalat), dan Bahasa Arab.'
  },
  {
    id: 'kelas6',
    token: 'zaidbintsabit',
    name: 'Kelas 6',
    badge: 'SAS 2026 • Kelas 6',
    description:
      'Jalur belajar interaktif Akidah Akhlak (Hadits 1–8), Sirah Ulama (Abu Hanifah & Malik), Fiqih, dan Bahasa Arab (Sekolahku, Bilangan 11–20 & Laisa).'
  }
];

export function findClassById(classId: string): ClassSummary | undefined {
  const normalized = classId.trim().toLowerCase();
  if (!normalized) return undefined;
  return CLASS_SUMMARIES.find((cls) => cls.id.toLowerCase() === normalized);
}

export function findClassByToken(rawToken: string): ClassSummary | undefined {
  const normalized = rawToken.trim().toLowerCase().replace(/\s+/g, '');
  if (!normalized) return undefined;

  return CLASS_SUMMARIES.find((cls) => cls.token.toLowerCase() === normalized);
}

export async function loadClassById(classId: string): Promise<ClassConfig | undefined> {
  const summary = findClassById(classId) ?? findClassByToken(classId);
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
