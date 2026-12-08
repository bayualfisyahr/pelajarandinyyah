import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Square, Volume2, X } from 'lucide-react';
import type { ArabicSentence, ArabicWord } from '../../types/curriculum';
import { playTapSound, speakArabic, stopArabicSpeech } from '../../utils/sound';

interface ArabicPerKataReaderProps {
  sentences: ArabicSentence[];
}

function splitWordAndPunct(w: ArabicWord): { cleanAr: string; punct: string } {
  const raw = w.ar || '';
  const cleanAr = raw.replace(/[،؟!.؛:«»"]/g, '').trim();
  const matched = raw.match(/[،؟!.؛:«»"]+/);
  const punct = w.punct || (matched ? matched[0] : '');
  return { cleanAr, punct };
}

/**
 * Interactive word-by-word Arabic reader styled after sts-bahasaarab6:
 * - Each word is a dashed clickable chip; tapping opens a word-meaning modal with audio
 * - Top-right "Dengarkan" button plays the full sentence
 * - Bottom accordion toggles the full Indonesian translation
 */
export const ArabicPerKataReader: React.FC<ArabicPerKataReaderProps> = ({ sentences }) => {
  const [openTranslations, setOpenTranslations] = useState<Record<string, boolean>>({});
  const [activeSentenceId, setActiveSentenceId] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<ArabicWord | null>(null);

  useEffect(() => {
    return () => {
      stopArabicSpeech();
    };
  }, []);

  if (!sentences || sentences.length === 0) return null;

  const toggleTranslation = (id: string) => {
    playTapSound();
    setOpenTranslations((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handlePlaySentence = (sent: ArabicSentence) => {
    if (activeSentenceId === sent.id) {
      stopArabicSpeech();
      setActiveSentenceId(null);
      return;
    }
    setActiveSentenceId(sent.id);
    const started = speakArabic(sent.audioText || sent.arabic, () => {
      setActiveSentenceId((curr) => (curr === sent.id ? null : curr));
    });
    if (!started) {
      setActiveSentenceId(null);
    }
  };

  return (
    <div className="space-y-3 pt-1">
      <div className="text-xs font-extrabold text-teal-700">
        Ketuk kata Arab mana saja untuk melihat arti dan mendengarkan lafaznya:
      </div>

      {sentences.map((sent, idx) => {
        const isOpen = Boolean(openTranslations[sent.id]);
        const isPlaying = activeSentenceId === sent.id;

        return (
          <div
            key={sent.id}
            className={`rounded-2xl border-2 bg-white p-3.5 sm:p-4 shadow-xs space-y-3 transition ${
              isPlaying ? 'border-teal-500 ring-2 ring-teal-400/25' : 'border-teal-200/80'
            }`}
          >
            {/* Card Header: Sentence Number / Label + Dengarkan Button */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              {sent.label ? (
                <span className="px-2.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-extrabold">
                  {sent.label}
                </span>
              ) : (
                <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-600 text-xs font-extrabold flex items-center justify-center">
                  {idx + 1}
                </span>
              )}
              <button
                type="button"
                onClick={() => handlePlaySentence(sent)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-extrabold transition cursor-pointer ${
                  isPlaying
                    ? 'bg-rose-50 hover:bg-rose-100 border-rose-300 text-rose-800'
                    : 'bg-teal-50 hover:bg-teal-100 border-teal-300 text-teal-800'
                }`}
              >
                {isPlaying ? (
                  <>
                    <Square className="w-3 h-3 fill-current" />
                    <span>Hentikan</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Dengarkan</span>
                  </>
                )}
              </button>
            </div>

            {/* Word-by-Word RTL Flow */}
            <div
              dir="rtl"
              lang="ar"
              className="flex flex-wrap items-center gap-x-1.5 gap-y-2.5 leading-loose pt-0.5"
            >
              {sent.words.map((w, wIdx) => {
                const { cleanAr, punct } = splitWordAndPunct(w);
                return (
                  <React.Fragment key={wIdx}>
                    <button
                      type="button"
                      onClick={() => {
                        playTapSound();
                        setSelectedWord(w);
                      }}
                      title="Ketuk untuk arti perkata"
                      className="font-arabic px-2.5 py-1 rounded-xl bg-teal-50/75 hover:bg-teal-100 active:scale-95 border border-dashed border-teal-400/75 text-xl sm:text-2xl font-bold text-slate-900 transition cursor-pointer leading-snug"
                    >
                      {cleanAr}
                    </button>
                    {punct && (
                      <span className="font-arabic text-xl sm:text-2xl font-bold text-slate-500 px-0.5">
                        {punct}
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            {/* Translation Accordion */}
            <div className="border-t border-slate-100 pt-2">
              <button
                type="button"
                onClick={() => toggleTranslation(sent.id)}
                className="w-full flex items-center justify-between text-xs sm:text-sm font-extrabold text-slate-600 hover:text-teal-700 py-1.5 transition cursor-pointer"
              >
                <span>{isOpen ? 'Tutup Terjemahan' : 'Lihat Terjemahan'}</span>
                {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
              {isOpen && (
                <p className="mt-1.5 text-sm sm:text-base font-semibold text-slate-800 bg-teal-50/50 border border-teal-100 rounded-xl px-3.5 py-3 leading-relaxed">
                  {sent.translation}
                </p>
              )}
            </div>

            {/* Hadith Source / Footnote (HR) */}
            {sent.footnote && (
              <div className="rounded-xl bg-amber-50/80 border border-amber-200/80 px-3 py-2 text-xs sm:text-sm font-semibold text-amber-950 leading-relaxed flex items-start gap-2">
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-md bg-amber-200/80 text-amber-900 font-extrabold text-[11px] shrink-0 mt-0.5">
                  HR
                </span>
                <span>{sent.footnote}</span>
              </div>
            )}
          </div>
        );
      })}

      {/* Word Meaning Bottom-Sheet / Modal */}
      {selectedWord && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelectedWord(null)}
        >
          <div
            className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl p-5 sm:p-6 space-y-4 border-t-2 sm:border-2 border-teal-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="inline-block px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-extrabold uppercase tracking-wider">
                {selectedWord.type || 'Kosakata'}
              </span>
              <button
                type="button"
                onClick={() => setSelectedWord(null)}
                aria-label="Tutup"
                className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-center bg-teal-50/70 border border-teal-200 rounded-2xl py-5 px-4 space-y-1.5">
              <div
                dir="rtl"
                lang="ar"
                className="font-arabic text-4xl sm:text-5xl font-bold text-slate-950 leading-normal"
              >
                {splitWordAndPunct(selectedWord).cleanAr}
              </div>
              <div className="text-sm font-extrabold text-teal-700">{selectedWord.tr}</div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 text-center">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Arti Perkata
              </div>
              <div className="text-base sm:text-lg font-extrabold text-slate-900 mt-0.5">
                {selectedWord.id}
              </div>
            </div>

            <button
              type="button"
              onClick={() => speakArabic(splitWordAndPunct(selectedWord).cleanAr)}
              className="w-full py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 border-b-4 border-teal-800 active:border-b-0 active:translate-y-0.5 text-white font-extrabold text-sm flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>Dengarkan Pelafalan Kata</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
