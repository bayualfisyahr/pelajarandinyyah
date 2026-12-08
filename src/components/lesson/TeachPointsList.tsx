import React from 'react';
import { Volume2 } from 'lucide-react';
import type { TeachPoint } from '../../types/curriculum';
import { hasArabicText, speakArabic } from '../../utils/sound';

interface TeachPointsListProps {
  points: TeachPoint[];
  compact?: boolean;
}

/**
 * Shared structured list renderer for teach card points:
 * - Subheading (label) always sits on its own line above the description
 * - Optional structured lines render 1 row per item (Benar/Salah, Arabic + TTS, Latin, meaning)
 */
export const TeachPointsList: React.FC<TeachPointsListProps> = ({ points, compact = false }) => {
  if (!points || points.length === 0) return null;

  return (
    <ul className={compact ? 'space-y-2' : 'space-y-2.5 pt-1'}>
      {points.map((pt, idx) => (
        <li
          key={idx}
          className={`flex items-start gap-2.5 rounded-2xl bg-slate-50 border border-slate-200/80 text-slate-700 leading-relaxed ${
            compact ? 'p-3 text-xs sm:text-sm' : 'p-3.5 text-sm'
          }`}
        >
          <span className="w-5 h-5 rounded-full bg-emerald-500 text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
            {idx + 1}
          </span>
          <div className="flex-1 min-w-0 space-y-1.5">
            {pt.label && (
              <div className="font-extrabold text-slate-900 leading-snug">{pt.label}</div>
            )}

            {pt.text && (
              <div className="font-medium text-slate-700 leading-relaxed flex items-start justify-between gap-2">
                <span className="flex-1">{pt.text}</span>
                {hasArabicText(pt.text) && (
                  <button
                    type="button"
                    onClick={() => speakArabic(pt.text ?? '')}
                    title="Dengarkan pelafalan Arab"
                    aria-label="Dengarkan pelafalan Arab"
                    className="p-1.5 rounded-lg bg-violet-100 hover:bg-violet-200 text-violet-700 shrink-0 transition cursor-pointer"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {pt.lines && pt.lines.length > 0 && (
              <div className="space-y-1.5 pt-0.5">
                {pt.lines.map((ln, lIdx) => {
                  const rowCls =
                    ln.status === 'correct'
                      ? 'bg-emerald-50 border-emerald-200'
                      : ln.status === 'wrong'
                      ? 'bg-rose-50 border-rose-200'
                      : 'bg-white border-slate-200/80';

                  return (
                    <div
                      key={lIdx}
                      className={`rounded-xl border px-3 py-2 flex flex-col gap-1 ${rowCls}`}
                    >
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2 flex-wrap">
                          {ln.status === 'correct' && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-600 text-white text-[11px] font-extrabold">
                              ✅ Benar
                            </span>
                          )}
                          {ln.status === 'wrong' && (
                            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-rose-600 text-white text-[11px] font-extrabold">
                              ❌ Salah
                            </span>
                          )}
                          {ln.arabic && (
                            <span
                              dir="rtl"
                              lang="ar"
                              className="text-lg sm:text-xl font-extrabold text-slate-950 leading-normal"
                            >
                              {ln.arabic}
                            </span>
                          )}
                        </div>

                        {ln.arabic && (
                          <button
                            type="button"
                            onClick={() => speakArabic(ln.arabic ?? '')}
                            title="Dengarkan pelafalan Arab"
                            aria-label="Dengarkan pelafalan Arab"
                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-violet-100 hover:bg-violet-200 text-violet-800 text-[11px] font-extrabold shrink-0 transition cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Suara</span>
                          </button>
                        )}
                      </div>

                      {(ln.latin || ln.text) && (
                        <div className="text-xs sm:text-sm text-slate-700 leading-snug">
                          {ln.latin && (
                            <span className="font-extrabold text-violet-800">{ln.latin} — </span>
                          )}
                          <span className="font-medium">{ln.text}</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
};
