import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  KeyRound,
  Sparkles,
  User,
  ArrowRight,
  ShieldCheck,
  Loader2
} from 'lucide-react';
import {
  CLASS_SUMMARIES,
  findClassByToken,
  loadClassById
} from '../data/classes';
import type { ClassConfig } from '../types/curriculum';
import { HeroPortalVector } from './vectors/VectorIllustrations';
import { playCorrectSound, playTapSound, playWrongSound } from '../utils/sound';

interface TokenGateProps {
  onEnterClass: (cls: ClassConfig, studentName: string) => void;
}

export const TokenGate: React.FC<TokenGateProps> = ({ onEnterClass }) => {
  const [token, setToken] = useState('');
  const [studentName, setStudentName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading) return;

    const matched = findClassByToken(token);
    if (!matched) {
      playWrongSound();
      setError('Kode kelas belum cocok. Coba ketik KELAS5 atau KELAS6.');
      return;
    }

    setError('');
    setIsLoading(true);
    try {
      const loaded = await loadClassById(matched.id);
      if (!loaded) {
        playWrongSound();
        setError('Data kelas gagal dimuat. Silakan coba lagi.');
        return;
      }
      const cleanName = studentName.trim() || 'Jagoan Belajar';
      playCorrectSound();
      onEnterClass(loaded, cleanName);
    } catch {
      playWrongSound();
      setError('Gagal memuat materi kelas. Periksa koneksi lalu coba lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-emerald-50 via-teal-50/40 to-amber-50 flex flex-col justify-center items-center p-4 sm:p-6">
      {/* Subtle Decorative Floating Background Blobs */}
      <motion.div
        animate={{ y: [0, -14, 0], x: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="w-72 h-72 rounded-full bg-emerald-200/35 blur-3xl absolute -top-16 -left-16 pointer-events-none"
      />
      <motion.div
        animate={{ y: [0, 14, 0], x: [0, -10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="w-80 h-80 rounded-full bg-amber-200/35 blur-3xl absolute -bottom-20 -right-16 pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        className="relative z-10 w-full max-w-md bg-white/95 backdrop-blur-md rounded-[2rem] shadow-2xl shadow-emerald-950/10 border-2 border-emerald-100 p-6 sm:p-8"
      >
        {/* Animated Vector Hero */}
        <div className="flex flex-col items-center text-center mb-5">
          <HeroPortalVector className="w-44 h-36 -mt-2 mb-1" />
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold tracking-wide uppercase mb-2">
            <Sparkles className="w-3.5 h-3.5" /> Arena Belajar SAS 2026
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Pintu Masuk Kelas
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Masukkan kode kelasmu untuk membuka peta belajar, animasi, dan kuis seru!
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="studentName" className="block text-sm font-bold text-slate-700 mb-1.5">
              Nama Panggilan
            </label>
            <div className="relative">
              <User className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="studentName"
                type="text"
                disabled={isLoading}
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Contoh: Aisyah atau Umar"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 outline-none text-slate-900 font-semibold transition disabled:opacity-60"
              />
            </div>
          </div>

          <div>
            <label htmlFor="classToken" className="block text-sm font-bold text-slate-700 mb-1.5">
              Token / Kode Kelas
            </label>
            <div className="relative">
              <KeyRound className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                id="classToken"
                type="text"
                disabled={isLoading}
                value={token}
                onChange={(e) => {
                  setToken(e.target.value.toUpperCase());
                  if (error) setError('');
                }}
                placeholder="Ketik KELAS5 atau KELAS6"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl border-2 border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15 outline-none text-slate-900 font-extrabold tracking-wider uppercase transition disabled:opacity-60"
                required
              />
            </div>
            {error && (
              <motion.p
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs font-bold text-rose-600 mt-1.5"
              >
                {error}
              </motion.p>
            )}
          </div>

          <motion.button
            type="submit"
            disabled={isLoading}
            whileTap={!isLoading ? { scale: 0.97 } : undefined}
            className="w-full py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-400 border-b-4 border-emerald-700 active:border-b-0 active:translate-y-1 text-white font-extrabold text-base shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition cursor-pointer disabled:cursor-wait"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Memuat Materi Kelas...</span>
              </>
            ) : (
              <>
                <span>Buka Pintu Kelas</span>
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </motion.button>
        </form>

        {/* Quick Select Tokens */}
        <div className="mt-6 pt-5 border-t border-slate-100">
          <p className="text-xs font-bold text-slate-500 text-center mb-3">
            Atau ketuk kartu kelas di bawah ini:
          </p>
          <div className="grid grid-cols-2 gap-3">
            {CLASS_SUMMARIES.map((cls) => (
              <motion.button
                key={cls.id}
                type="button"
                disabled={isLoading}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  playTapSound();
                  setToken(cls.token);
                  setError('');
                }}
                className={`p-3.5 rounded-2xl border-2 border-b-4 text-left transition cursor-pointer disabled:opacity-60 ${
                  token === cls.token
                    ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-500/20'
                    : 'border-slate-200 bg-white hover:border-emerald-300'
                }`}
              >
                <div className="text-xs font-extrabold text-emerald-700">{cls.token}</div>
                <div className="text-base font-extrabold text-slate-800">{cls.name}</div>
              </motion.button>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-center gap-1.5 text-xs text-slate-400 font-medium">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Progres tersimpan otomatis di HP & Laptop</span>
        </div>
      </motion.div>
    </div>
  );
};
