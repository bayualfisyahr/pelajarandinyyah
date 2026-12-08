import React from 'react';
import { Award, CheckCircle2, RotateCcw, X } from 'lucide-react';
import type { ClassConfig, StudentProgress } from '../types/curriculum';

interface ParentReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  classConfig: ClassConfig;
  progress: StudentProgress;
  onResetProgress: () => void;
}

export const ParentReportModal: React.FC<ParentReportModalProps> = ({
  isOpen,
  onClose,
  classConfig,
  progress,
  onResetProgress
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-2xl rounded-t-3xl sm:rounded-3xl shadow-2xl max-h-[88vh] flex flex-col overflow-hidden">
        <div className="p-5 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-700">
              Pantauan Orang Tua
            </span>
            <h2 className="text-xl font-extrabold text-slate-900">
              Progres {progress.studentName} ({classConfig.name})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="p-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-6 overflow-y-auto space-y-5">
          <div className="flex items-center justify-between bg-amber-50 border-2 border-amber-200 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-500 text-white flex items-center justify-center">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-bold text-amber-800">Total Poin XP</div>
                <div className="text-2xl font-extrabold text-amber-950">{progress.xp} XP</div>
              </div>
            </div>
          </div>

          {classConfig.subjects.map((subject) => (
            <div key={subject.id} className="space-y-2.5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500">
                {subject.title}
              </h3>
              <div className="space-y-2">
                {subject.units.flatMap((u) => u.lessons).map((lesson) => {
                  const lp = progress.lessons[lesson.id];
                  return (
                    <div
                      key={lesson.id}
                      className="p-4 rounded-2xl border-2 border-slate-100 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div>
                        <div className="font-extrabold text-slate-900 text-sm">{lesson.title}</div>
                        <div className="text-xs text-slate-500 mt-0.5">{lesson.subtitle}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {lp?.completed ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-100 text-emerald-800">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Akurasi {lp.bestAccuracy}% ({'★'.repeat(lp.stars)})
                          </span>
                        ) : (
                          <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-500 text-xs font-bold">
                            Belum dimainkan
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 sm:p-5 border-t border-slate-100 bg-slate-50 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              if (window.confirm('Reset semua progres belajar di kelas ini?')) {
                onResetProgress();
              }
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Reset Progres
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm transition cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
