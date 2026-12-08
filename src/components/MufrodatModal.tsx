import React, { useMemo, useState } from 'react';
import { BookMarked, Search, Volume2, X } from 'lucide-react';
import type { ClassConfig } from '../types/curriculum';
import { hasArabicText, playTapSound, speakArabic } from '../utils/sound';

interface MufrodatModalProps {
  isOpen: boolean;
  onClose: () => void;
  classConfig: ClassConfig;
}

interface MufrodatEntry {
  key: string;
  arabic: string;
  latin?: string;
  meaning: string;
  type?: string;
  unitId: string;
  unitTitle: string;
}

function normalizeArabicKey(text: string): string {
  return text
    .replace(/[،؟!.؛:"'«»()]/g, '')
    .replace(/[\u064B-\u065F\u0670]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanWordArabic(raw: string): string {
  return raw.replace(/[،؟!.؛:«»"]/g, '').trim();
}

export const MufrodatModal: React.FC<MufrodatModalProps> = ({
  isOpen,
  onClose,
  classConfig
}) => {
  const [search, setSearch] = useState('');
  const [selectedUnitId, setSelectedUnitId] = useState<string>('all');

  const { entries, unitOptions } = useMemo(() => {
    const map = new Map<string, MufrodatEntry>();
    const unitMap = new Map<string, string>();

    const addEntry = (entry: Omit<MufrodatEntry, 'key'>) => {
      const cleanedArabic = entry.arabic.trim();
      if (!cleanedArabic || !hasArabicText(cleanedArabic)) return;

      const normKey = normalizeArabicKey(cleanedArabic);
      if (!normKey) return;

      unitMap.set(entry.unitId, entry.unitTitle);

      const existing = map.get(normKey);
      if (!existing) {
        map.set(normKey, { ...entry, key: normKey, arabic: cleanedArabic });
        return;
      }

      // Enrich existing entry if missing latin or type
      if ((!existing.latin && entry.latin) || (!existing.type && entry.type)) {
        map.set(normKey, {
          ...existing,
          latin: existing.latin || entry.latin,
          type: existing.type || entry.type
        });
      }
    };

    for (const subject of classConfig.subjects) {
      if (!subject.id.startsWith('bahasa-arab') && subject.icon !== 'languages') {
        continue;
      }
      for (const unit of subject.units) {
        for (const lesson of unit.lessons) {
          for (const step of lesson.steps) {
            if (step.kind !== 'teach') continue;

            // 1. Extract word-by-word vocabulary from perKataSentences
            if (step.perKataSentences) {
              for (const sentence of step.perKataSentences) {
                for (const w of sentence.words) {
                  const cleanAr = cleanWordArabic(w.ar);
                  if (!cleanAr) continue;
                  addEntry({
                    arabic: cleanAr,
                    latin: w.tr,
                    meaning: w.id,
                    type: w.type,
                    unitId: unit.id,
                    unitTitle: unit.title
                  });
                }
              }
            }

            // 2. Extract Arabic phrases/words from teach points lines (skipping wrong grammar examples)
            if (step.points) {
              for (const pt of step.points) {
                if (!pt.lines) continue;
                for (const ln of pt.lines) {
                  if (ln.status === 'wrong' || !ln.arabic) continue;
                  addEntry({
                    arabic: ln.arabic,
                    latin: ln.latin,
                    meaning: ln.text,
                    unitId: unit.id,
                    unitTitle: unit.title
                  });
                }
              }
            }
          }
        }
      }
    }

    return {
      entries: Array.from(map.values()),
      unitOptions: Array.from(unitMap.entries()).map(([id, title]) => ({ id, title }))
    };
  }, [classConfig]);

  const filteredEntries = useMemo(() => {
    const q = search.trim().toLowerCase();
    const qArabicNorm = normalizeArabicKey(search);

    return entries.filter((item) => {
      if (selectedUnitId !== 'all' && item.unitId !== selectedUnitId) {
        return false;
      }
      if (!q) return true;

      const latinMatch = item.latin?.toLowerCase().includes(q) ?? false;
      const meaningMatch = item.meaning.toLowerCase().includes(q);
      const typeMatch = item.type?.toLowerCase().includes(q) ?? false;
      const arabicMatch =
        item.arabic.includes(search.trim()) ||
        (qArabicNorm.length > 0 && item.key.includes(qArabicNorm));

      return latinMatch || meaningMatch || typeMatch || arabicMatch;
    });
  }, [entries, search, selectedUnitId]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-violet-50/70">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-violet-600 text-white flex items-center justify-center shrink-0">
              <BookMarked className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-violet-700">
                Kamus Kosakata Bahasa Arab • {classConfig.name}
              </span>
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 truncate">
                Kamus Mufrodat ({entries.length} Kata)
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              playTapSound();
              onClose();
            }}
            aria-label="Tutup kamus"
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search & Unit Filter */}
        <div className="p-4 border-b border-slate-100 bg-slate-50/70 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kata Arab, latin, atau artinya..."
              className="w-full pl-10 pr-9 py-2.5 rounded-xl border-2 border-slate-200 bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/15 outline-none text-sm font-semibold text-slate-900 transition"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Hapus pencarian"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {unitOptions.length > 1 && (
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              <button
                type="button"
                onClick={() => {
                  playTapSound();
                  setSelectedUnitId('all');
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition cursor-pointer ${
                  selectedUnitId === 'all'
                    ? 'bg-violet-600 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-violet-300'
                }`}
              >
                Semua Unit ({entries.length})
              </button>
              {unitOptions.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    playTapSound();
                    setSelectedUnitId(u.id);
                  }}
                  className={`px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap transition cursor-pointer ${
                    selectedUnitId === u.id
                      ? 'bg-violet-600 text-white shadow-xs'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-violet-300'
                  }`}
                >
                  {u.title}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Vocabulary Cards */}
        <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-2.5">
          {filteredEntries.length === 0 ? (
            <div className="text-center py-10 space-y-2">
              <p className="text-sm font-extrabold text-slate-700">
                Kosakata tidak ditemukan.
              </p>
              <p className="text-xs font-medium text-slate-500">
                Coba kata kunci lain atau pilih &ldquo;Semua Unit&rdquo;.
              </p>
            </div>
          ) : (
            filteredEntries.map((item) => (
              <div
                key={item.key}
                className="rounded-2xl border-2 border-slate-100 hover:border-violet-200 bg-white p-3.5 flex items-center justify-between gap-3 transition"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      dir="rtl"
                      lang="ar"
                      className="font-arabic text-xl sm:text-2xl font-bold text-slate-950 leading-snug"
                    >
                      {item.arabic}
                    </span>
                    {item.type && (
                      <span className="px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[10px] font-extrabold uppercase tracking-wider">
                        {item.type}
                      </span>
                    )}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-700 leading-snug">
                    {item.latin && (
                      <span className="font-extrabold text-violet-700">{item.latin} — </span>
                    )}
                    <span className="font-semibold text-slate-800">{item.meaning}</span>
                  </div>
                  <div className="text-[11px] font-bold text-slate-400 truncate">
                    {item.unitTitle}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => speakArabic(item.arabic)}
                  aria-label={`Dengarkan ${item.arabic}`}
                  title="Dengarkan pelafalan Arab"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-violet-100 hover:bg-violet-200 active:scale-95 text-violet-800 text-xs font-extrabold shrink-0 transition cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span className="hidden sm:inline">Dengar</span>
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 bg-slate-50 flex items-center justify-between">
          <span className="text-xs font-bold text-slate-500">
            Menampilkan {filteredEntries.length} dari {entries.length} kosakata
          </span>
          <button
            type="button"
            onClick={() => {
              playTapSound();
              onClose();
            }}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm transition cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
