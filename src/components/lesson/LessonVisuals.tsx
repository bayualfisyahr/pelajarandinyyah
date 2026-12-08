import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import type { LessonVisualType } from '../../types/curriculum';
import { speakArabic } from '../../utils/sound';

/**
 * Friendly Animated Guide Mascot ("Nusa" the Scholar Owl) for Duolingo-style speech bubbles
 */
export const MascotAvatar: React.FC<{ mood?: 'happy' | 'excited' | 'oops'; className?: string }> = ({
  mood = 'happy',
  className = 'w-14 h-14'
}) => {
  return (
    <motion.svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      animate={mood === 'excited' ? { y: [0, -4, 0] } : mood === 'oops' ? { rotate: [-4, 4, 0] } : undefined}
      transition={{ duration: 1.4, repeat: mood === 'excited' ? Infinity : 0 }}
      aria-hidden="true"
    >
      {/* Body */}
      <circle cx="40" cy="44" r="28" fill="#10B981" stroke="#047857" strokeWidth="3" />
      <ellipse cx="40" cy="52" rx="18" ry="15" fill="#D1FAE5" />
      {/* Scholar Cap (Peci/Tassel) */}
      <path d="M22 24C26 16 54 16 58 24H22Z" fill="#065F46" />
      <rect x="20" y="22" width="40" height="6" rx="3" fill="#F59E0B" />
      {/* Eyes */}
      <circle cx="30" cy="38" r="7.5" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
      <circle cx="50" cy="38" r="7.5" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
      {mood === 'oops' ? (
        <>
          <path d="M27 36L33 40M33 36L27 40" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
          <path d="M47 36L53 40M53 36L47 40" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="31" cy="38" r="3.5" fill="#0F172A" />
          <circle cx="49" cy="38" r="3.5" fill="#0F172A" />
          <circle cx="32" cy="36.5" r="1.2" fill="#FFFFFF" />
          <circle cx="50" cy="36.5" r="1.2" fill="#FFFFFF" />
        </>
      )}
      {/* Beak */}
      <path d="M36 44L44 44L40 50Z" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" strokeLinejoin="round" />
    </motion.svg>
  );
};

/**
 * Compact, vivid animated SVG scenes shown inside Duolingo 'teach' cards
 */
export const LessonVisualScene: React.FC<{ type: LessonVisualType }> = ({ type }) => {
  switch (type) {
    case 'niat-house':
    case 'rukun-pillars':
      return (
        <svg viewBox="0 0 280 130" className="w-full max-w-[280px] mx-auto">
          <motion.path
            d="M40 52L140 12L240 52H40Z"
            fill="#10B981"
            stroke="#047857"
            strokeWidth="3"
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
          />
          <text x="140" y="40" textAnchor="middle" fill="#FFFFFF" className="text-[10px] font-extrabold">
            {type === 'niat-house' ? 'NIAT IKHLAS' : '5 RUKUN ISLAM'}
          </text>
          {[58, 98, 138, 178, 218].map((x, i) => (
            <motion.rect
              key={x}
              x={x - 10}
              y="55"
              width="20"
              height="48"
              rx="4"
              fill={i === 0 ? '#059669' : '#F59E0B'}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: i * 0.08 }}
              style={{ transformOrigin: `${x}px 103px` }}
            />
          ))}
          <rect x="38" y="104" width="204" height="16" rx="5" fill="#065F46" />
          <text x="140" y="115" textAnchor="middle" fill="#D1FAE5" className="text-[8.5px] font-bold">
            PONDASI SYAHADAT & TAUHID
          </text>
        </svg>
      );

    case 'neighbor-map':
      return (
        <svg viewBox="0 0 280 125" className="w-full max-w-[280px] mx-auto">
          <rect x="10" y="94" width="260" height="22" rx="8" fill="#A7F3D0" />
          {/* Two neighboring houses */}
          <rect x="30" y="48" width="54" height="46" rx="6" fill="#FFFFFF" stroke="#10B981" strokeWidth="2.5" />
          <path d="M24 50L57 24L90 50H24Z" fill="#10B981" />
          <rect x="194" y="48" width="54" height="46" rx="6" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
          <path d="M188 50L221 24L254 50H188Z" fill="#F59E0B" />
          {/* Floating Salam Bubble */}
          <motion.g animate={{ y: [0, -4, 0] }} transition={{ duration: 2.2, repeat: Infinity }}>
            <rect x="94" y="22" width="92" height="32" rx="12" fill="#0EA5E9" />
            <text x="140" y="42" textAnchor="middle" fill="#FFFFFF" className="text-[10px] font-extrabold">
              ASSALAAMU’ALAIKUM
            </text>
          </motion.g>
          {/* Heart bridge */}
          <path
            d="M140 86C140 86 125 76 125 68C125 63.5 128.5 60 133 60C136 60 138.5 61.8 140 64C141.5 61.8 144 60 147 60C151.5 60 155 63.5 155 68C155 76 140 86 140 86Z"
            fill="#F43F5E"
          />
        </svg>
      );

    case 'qanaah-scale':
      return (
        <svg viewBox="0 0 280 125" className="w-full max-w-[280px] mx-auto">
          <rect x="134" y="24" width="12" height="82" rx="4" fill="#0F766E" />
          <rect x="95" y="102" width="90" height="12" rx="6" fill="#047857" />
          <motion.g
            animate={{ rotate: [-3, 2, -3] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '140px 32px' }}
          >
            <rect x="52" y="28" width="176" height="8" rx="4" fill="#F59E0B" />
            <circle cx="70" cy="64" r="22" fill="#D1FAE5" stroke="#10B981" strokeWidth="3" />
            <text x="70" y="67" textAnchor="middle" fill="#065F46" className="text-[9px] font-extrabold">
              QANA’AH
            </text>
            <circle cx="210" cy="64" r="22" fill="#FEE2E2" stroke="#F43F5E" strokeWidth="3" />
            <text x="210" y="67" textAnchor="middle" fill="#9F1239" className="text-[8.5px] font-extrabold">
              TAKATSURAN
            </text>
          </motion.g>
        </svg>
      );

    case 'khulafa-scroll':
    case 'khalifah-shield':
    case 'abu-hanifah':
    case 'imam-malik':
      return (
        <svg viewBox="0 0 280 125" className="w-full max-w-[280px] mx-auto">
          {/* Desert & Domes */}
          <path d="M10 100C70 84 180 106 270 92V118H10V100Z" fill="#FDE68A" />
          <path d="M98 96V64C98 46 117 34 140 28C163 34 182 46 182 64V96H98Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />
          <rect x="194" y="42" width="14" height="54" rx="3" fill="#FBBF24" stroke="#B45309" strokeWidth="2" />
          <path d="M192 42L201 28L210 42H192Z" fill="#D97706" />
          {/* Crescent */}
          <circle cx="140" cy="18" r="6" fill="#D97706" />
          <circle cx="143" cy="16" r="5" fill="#FFFBEB" />
          {/* Golden Scroll */}
          <motion.g animate={{ y: [0, -3, 0] }} transition={{ duration: 2.5, repeat: Infinity }}>
            <rect x="34" y="42" width="54" height="44" rx="8" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.5" />
            <line x1="44" y1="54" x2="78" y2="54" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <line x1="44" y1="64" x2="74" y2="64" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" />
            <line x1="44" y1="74" x2="68" y2="74" stroke="#FCD34D" strokeWidth="3" strokeLinecap="round" />
          </motion.g>
        </svg>
      );

    case 'fiqih-shalat':
    case 'fiqih-suci':
    case 'fiqih-sahwi':
      return (
        <svg viewBox="0 0 280 125" className="w-full max-w-[280px] mx-auto">
          <rect x="16" y="96" width="248" height="18" rx="9" fill="#BAE6FD" />
          {/* Sajadah / Prayer Arch */}
          <rect x="86" y="18" width="108" height="82" rx="14" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.5" />
          <path d="M102 92V48C102 35 119 25 140 22C161 25 178 35 178 48V92H102Z" fill="#E0F2FE" />
          {type === 'fiqih-suci' ? (
            <motion.path
              d="M140 36C140 36 123 56 123 67C123 76.4 130.6 84 140 84C149.4 84 157 76.4 157 67C157 56 140 36 140 36Z"
              fill="#0284C7"
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          ) : type === 'fiqih-sahwi' ? (
            <g>
              <circle cx="122" cy="60" r="14" fill="#0284C7" />
              <text x="122" y="64" textAnchor="middle" fill="#FFFFFF" className="text-[11px] font-extrabold">
                1
              </text>
              <circle cx="158" cy="60" r="14" fill="#0369A1" />
              <text x="158" y="64" textAnchor="middle" fill="#FFFFFF" className="text-[11px] font-extrabold">
                2
              </text>
              <text x="140" y="84" textAnchor="middle" fill="#0369A1" className="text-[9px] font-extrabold">
                2 SUJUD SAHWI
              </text>
            </g>
          ) : (
            <g>
              <text x="140" y="55" textAnchor="middle" fill="#0369A1" className="text-[11px] font-extrabold">
                SYARAT &amp; RUKUN
              </text>
              <text x="140" y="72" textAnchor="middle" fill="#0284C7" className="text-[10px] font-bold">
                SHALAT SAH
              </text>
            </g>
          )}
        </svg>
      );

    case 'arabic-zharaf':
      return <ArabicZharafVisual />;

    case 'arabic-huna':
      return <ArabicHunaVisual />;

    case 'arabic-dhamir':
      return <ArabicDhamirVisual />;

    case 'arabic6-sekolah':
      return <Arabic6SekolahVisual />;

    case 'arabic6-adad':
      return <Arabic6AdadVisual />;

    case 'arabic6-laisa':
      return <Arabic6LaisaVisual />;

    case 'heart-garden':
    case 'shalat-pillar':
    case 'cinta-rasul':
    case 'malu-mirror':
    default:
      return (
        <svg viewBox="0 0 280 125" className="w-full max-w-[280px] mx-auto">
          <ellipse cx="140" cy="108" rx="95" ry="12" fill="#D1FAE5" />
          <motion.circle
            cx="140"
            cy="58"
            r="44"
            fill="#A7F3D0"
            opacity="0.4"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2.4, repeat: Infinity }}
            style={{ transformOrigin: '140px 58px' }}
          />
          <motion.path
            d="M140 94C140 94 102 70 102 46C102 35 111 26 122 26C129 26 136 30 140 36C144 30 151 26 158 26C169 26 178 35 178 46C178 70 140 94 140 94Z"
            fill="#10B981"
            stroke="#047857"
            strokeWidth="3"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            style={{ transformOrigin: '140px 60px' }}
          />
          <path d="M140 44L143 52L151 55L143 58L140 66L137 58L129 55L137 52L140 44Z" fill="#FEF08A" />
        </svg>
      );
  }
};

const ZHARAF_GROUPS: {
  key: 'vertical' | 'horizontal';
  label: string;
  items: { arabic: string; latin: string; meaning: string; kind: string }[];
}[] = [
  {
    key: 'vertical',
    label: 'Atas, Bawah & Dalam',
    items: [
      { arabic: 'فِي', latin: 'Fii', meaning: 'Di dalam', kind: 'in' },
      { arabic: 'عَلَى', latin: '‘Ala', meaning: 'Di atas (nempel)', kind: 'on' },
      { arabic: 'فَوْقَ', latin: 'Fauqa', meaning: 'Di atas (jarak)', kind: 'above' },
      { arabic: 'تَحْتَ', latin: 'Tahta', meaning: 'Di bawah', kind: 'under' }
    ]
  },
  {
    key: 'horizontal',
    label: 'Depan, Belakang & Samping',
    items: [
      { arabic: 'أَمَامَ', latin: 'Amama', meaning: 'Di depan', kind: 'front' },
      { arabic: 'وَرَاءَ', latin: 'Wara’a', meaning: 'Di belakang', kind: 'back' },
      { arabic: 'جَانِبَ', latin: 'Janiba', meaning: 'Di samping', kind: 'beside' },
      { arabic: 'بَيْنَ', latin: 'Baina', meaning: 'Di antara', kind: 'between' }
    ]
  }
];

function ZharafMiniIcon({ kind }: { kind: string }) {
  return (
    <svg viewBox="0 0 80 56" className="w-16 h-11 mx-auto" aria-hidden="true">
      {kind === 'in' && (
        <>
          <path d="M16 18H64V48H16V18Z" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M16 18L26 10H54L64 18" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
          <motion.circle
            cx="40"
            cy="33"
            r="9"
            fill="#F59E0B"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </>
      )}
      {kind === 'on' && (
        <>
          <rect x="14" y="30" width="52" height="10" rx="3" fill="#7C3AED" />
          <rect x="20" y="40" width="6" height="12" rx="2" fill="#6D28D9" />
          <rect x="54" y="40" width="6" height="12" rx="2" fill="#6D28D9" />
          <motion.circle
            cx="40"
            cy="21"
            r="9"
            fill="#10B981"
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </>
      )}
      {kind === 'above' && (
        <>
          <rect x="14" y="36" width="52" height="10" rx="3" fill="#7C3AED" />
          <motion.circle
            cx="40"
            cy="14"
            r="9"
            fill="#0EA5E9"
            animate={{ y: [0, -3, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <line x1="40" y1="25" x2="40" y2="34" stroke="#0EA5E9" strokeWidth="2" strokeDasharray="2 2" />
        </>
      )}
      {kind === 'under' && (
        <>
          <rect x="14" y="14" width="52" height="10" rx="3" fill="#7C3AED" />
          <rect x="20" y="24" width="6" height="24" rx="2" fill="#6D28D9" />
          <rect x="54" y="24" width="6" height="24" rx="2" fill="#6D28D9" />
          <motion.circle
            cx="40"
            cy="39"
            r="9"
            fill="#F43F5E"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.9, repeat: Infinity }}
          />
        </>
      )}
      {kind === 'front' && (
        <>
          <rect x="26" y="12" width="32" height="28" rx="6" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.2" />
          <motion.circle
            cx="28"
            cy="38"
            r="9"
            fill="#10B981"
            stroke="#FFFFFF"
            strokeWidth="2"
            animate={{ x: [0, -2, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </>
      )}
      {kind === 'back' && (
        <>
          <motion.circle
            cx="52"
            cy="22"
            r="9"
            fill="#F59E0B"
            animate={{ x: [0, 2, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
          <rect x="22" y="18" width="32" height="28" rx="6" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.2" />
        </>
      )}
      {kind === 'beside' && (
        <>
          <rect x="14" y="18" width="28" height="28" rx="6" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.2" />
          <motion.circle
            cx="57"
            cy="32"
            r="9"
            fill="#0EA5E9"
            animate={{ x: [0, 2, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          />
        </>
      )}
      {kind === 'between' && (
        <>
          <rect x="10" y="18" width="18" height="28" rx="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
          <rect x="52" y="18" width="18" height="28" rx="5" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2" />
          <motion.circle
            cx="40"
            cy="32"
            r="8.5"
            fill="#F43F5E"
            animate={{ scale: [1, 1.12, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </>
      )}
    </svg>
  );
}

const ArabicZharafVisual: React.FC = () => {
  const [tab, setTab] = useState<'vertical' | 'horizontal'>('vertical');
  const [activeWord, setActiveWord] = useState<string | null>(null);
  const group = ZHARAF_GROUPS.find((g) => g.key === tab) ?? ZHARAF_GROUPS[0];

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="inline-flex rounded-xl bg-white p-1 border border-violet-200 gap-1">
          {ZHARAF_GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              onClick={() => setTab(g.key)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                tab === g.key
                  ? 'bg-violet-600 text-white shadow-xs'
                  : 'text-violet-700 hover:bg-violet-50'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <span className="text-[11px] font-bold text-violet-700 inline-flex items-center gap-1">
          <Volume2 className="w-3.5 h-3.5" /> Ketuk kartu untuk dengar suara!
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {group.items.map((item) => {
          const isSpeaking = activeWord === item.arabic;
          return (
            <motion.button
              key={item.arabic}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setActiveWord(item.arabic);
                speakArabic(item.arabic);
                setTimeout(() => setActiveWord((c) => (c === item.arabic ? null : c)), 900);
              }}
              className={`rounded-2xl border-2 p-2.5 text-center transition cursor-pointer bg-white shadow-xs ${
                isSpeaking
                  ? 'border-violet-600 ring-2 ring-violet-400/40 bg-violet-50'
                  : 'border-violet-200 hover:border-violet-400'
              }`}
            >
              <ZharafMiniIcon kind={item.kind} />
              <div
                dir="rtl"
                lang="ar"
                className="text-2xl font-extrabold text-violet-950 leading-snug mt-1"
              >
                {item.arabic}
              </div>
              <div className="text-xs font-extrabold text-violet-700">{item.latin}</div>
              <div className="text-[11px] font-bold text-slate-600 mt-0.5">{item.meaning}</div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

const ArabicHunaVisual: React.FC = () => {
  const [speaking, setSpeaking] = useState<string | null>(null);

  const speak = (ar: string) => {
    setSpeaking(ar);
    speakArabic(ar);
    setTimeout(() => setSpeaking((c) => (c === ar ? null : c)), 1000);
  };

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-end">
        <span className="text-[11px] font-bold text-violet-700 inline-flex items-center gap-1">
          <Volume2 className="w-3.5 h-3.5" /> Ketuk contoh Arab untuk mendengar!
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* HUNA */}
        <div className="rounded-2xl border-2 border-violet-300 bg-white p-3.5 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-violet-600">
                Dekat (Di sini)
              </div>
              <div className="text-xs font-bold text-slate-500">Huna</div>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => speak('هُنَا')}
              className={`px-3 py-1.5 rounded-xl border-2 flex items-center gap-1.5 cursor-pointer transition ${
                speaking === 'هُنَا'
                  ? 'bg-violet-600 text-white border-violet-700'
                  : 'bg-violet-50 text-violet-900 border-violet-200 hover:border-violet-400'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span dir="rtl" lang="ar" className="text-xl font-extrabold leading-none">
                هُنَا
              </span>
            </motion.button>
          </div>
          <div className="space-y-1.5 text-xs">
            <button
              type="button"
              onClick={() => speak('هُنَا فَصْلٌ')}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-violet-50/70 hover:bg-violet-100/80 border border-violet-200 cursor-pointer text-left"
            >
              <span className="font-bold text-violet-800">Depan (-un):</span>
              <span dir="rtl" lang="ar" className="text-lg font-extrabold text-violet-950">
                هُنَا فَصْلٌ
              </span>
            </button>
            <button
              type="button"
              onClick={() => speak('الْفَصْلُ هُنَا')}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-violet-50/70 hover:bg-violet-100/80 border border-violet-200 cursor-pointer text-left"
            >
              <span className="font-bold text-violet-800">Belakang (Al-...-u):</span>
              <span dir="rtl" lang="ar" className="text-lg font-extrabold text-violet-950">
                الْفَصْلُ هُنَا
              </span>
            </button>
          </div>
        </div>

        {/* HUNAKA */}
        <div className="rounded-2xl border-2 border-amber-300 bg-white p-3.5 space-y-2.5 shadow-xs">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
                Jauh (Di sana)
              </div>
              <div className="text-xs font-bold text-slate-500">Hunaka</div>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => speak('هُنَاكَ')}
              className={`px-3 py-1.5 rounded-xl border-2 flex items-center gap-1.5 cursor-pointer transition ${
                speaking === 'هُنَاكَ'
                  ? 'bg-amber-500 text-white border-amber-600'
                  : 'bg-amber-50 text-amber-950 border-amber-200 hover:border-amber-400'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span dir="rtl" lang="ar" className="text-xl font-extrabold leading-none">
                هُنَاكَ
              </span>
            </motion.button>
          </div>
          <div className="space-y-1.5 text-xs">
            <button
              type="button"
              onClick={() => speak('هُنَاكَ بَيْتٌ')}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-amber-50/70 hover:bg-amber-100/80 border border-amber-200 cursor-pointer text-left"
            >
              <span className="font-bold text-amber-900">Depan (-un):</span>
              <span dir="rtl" lang="ar" className="text-lg font-extrabold text-amber-950">
                هُنَاكَ بَيْتٌ
              </span>
            </button>
            <button
              type="button"
              onClick={() => speak('الْبَيْتُ هُنَاكَ')}
              className="w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl bg-amber-50/70 hover:bg-amber-100/80 border border-amber-200 cursor-pointer text-left"
            >
              <span className="font-bold text-amber-900">Belakang (Al-...-u):</span>
              <span dir="rtl" lang="ar" className="text-lg font-extrabold text-amber-950">
                الْبَيْتُ هُنَاكَ
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const DHAMIR_CARDS = [
  { owner: 'Saya (أَنَا)', suffix: '-ii', arabic: 'كِتَابِيْ', meaning: 'Bukuku' },
  { owner: 'Kamu Lk (أَنْتَ)', suffix: '-uka', arabic: 'كِتَابُكَ', meaning: 'Bukumu (Lk)' },
  { owner: 'Kamu Pr (أَنْتِ)', suffix: '-uki', arabic: 'كِتَابُكِ', meaning: 'Bukumu (Pr)' },
  { owner: 'Dia Lk (هُوَ)', suffix: '-uhu', arabic: 'كِتَابُهُ', meaning: 'Bukunya (Lk)' },
  { owner: 'Dia Pr (هِيَ)', suffix: '-uha', arabic: 'كِتَابُهَا', meaning: 'Bukunya (Pr)' },
  { owner: 'Kita (نَحْنُ)', suffix: '-una', arabic: 'كِتَابُنَا', meaning: 'Buku kita' }
];

const ArabicDhamirVisual: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-extrabold text-violet-900">
          Kata Dasar: <span dir="rtl" lang="ar" className="text-base">كِتَابٌ</span> (Kitabun)
        </span>
        <span className="text-[11px] font-bold text-violet-700 inline-flex items-center gap-1">
          <Volume2 className="w-3.5 h-3.5" /> Ketuk kartu untuk dengar!
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {DHAMIR_CARDS.map((card) => {
          const isSpeaking = active === card.arabic;
          return (
            <motion.button
              key={card.arabic}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setActive(card.arabic);
                speakArabic(card.arabic);
                setTimeout(() => setActive((c) => (c === card.arabic ? null : c)), 900);
              }}
              className={`rounded-2xl border-2 p-2.5 text-center transition cursor-pointer bg-white ${
                isSpeaking
                  ? 'border-violet-600 ring-2 ring-violet-400/40 bg-violet-50'
                  : 'border-violet-200 hover:border-violet-400'
              }`}
            >
              <div className="text-[11px] font-bold text-slate-500">{card.owner}</div>
              <div dir="rtl" lang="ar" className="text-xl font-extrabold text-violet-950 my-0.5">
                {card.arabic}
              </div>
              <div className="text-[11px] font-extrabold text-violet-700">
                {card.meaning} ({card.suffix})
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

const SEKOLAH_CARDS = [
  { arabic: 'مَدْرَسَةٌ', latin: 'madrasatun', meaning: 'Sekolah' },
  { arabic: 'قَرْيَةٌ', latin: 'qaryatun', meaning: 'Desa' },
  { arabic: 'فَصْلٌ', latin: 'fashlun', meaning: 'Ruang Kelas' },
  { arabic: 'سَبُّورَةٌ', latin: 'sabbûratun', meaning: 'Papan Tulis' },
  { arabic: 'خِزَانَةٌ', latin: 'khizânatun', meaning: 'Lemari' },
  { arabic: 'مَكْتَبٌ', latin: 'maktabun', meaning: 'Meja Belajar' },
  { arabic: 'كُرْسِيٌّ', latin: 'kursiyyun', meaning: 'Kursi' },
  { arabic: 'تَلَامِيذُ', latin: 'talâmîdzu', meaning: 'Murid-murid' }
];

const Arabic6SekolahVisual: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-extrabold text-violet-900">
          Kosakata Inti: <span dir="rtl" lang="ar" className="text-base">مَدْرَسَتِيْ</span> (Sekolahku)
        </span>
        <span className="text-[11px] font-bold text-violet-700 inline-flex items-center gap-1">
          <Volume2 className="w-3.5 h-3.5" /> Ketuk kartu untuk dengar audio!
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {SEKOLAH_CARDS.map((card) => {
          const isSpeaking = active === card.arabic;
          return (
            <motion.button
              key={card.arabic}
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                setActive(card.arabic);
                speakArabic(card.arabic);
                setTimeout(() => setActive((c) => (c === card.arabic ? null : c)), 900);
              }}
              className={`rounded-2xl border-2 p-2.5 text-center transition cursor-pointer bg-white ${
                isSpeaking
                  ? 'border-violet-600 ring-2 ring-violet-400/40 bg-violet-50'
                  : 'border-violet-200 hover:border-violet-400'
              }`}
            >
              <div dir="rtl" lang="ar" className="text-xl font-extrabold text-violet-950 leading-snug">
                {card.arabic}
              </div>
              <div className="text-[11px] font-bold text-violet-700">{card.latin}</div>
              <div className="text-[11px] font-extrabold text-slate-600">{card.meaning}</div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

const ADAD_CARDS = [
  { num: 11, arNum: '١١', arabic: 'أَحَدَ عَشَرَ قَلَمًا', latin: 'ahada ‘asyara qalaman' },
  { num: 12, arNum: '١٢', arabic: 'اِثْنَا عَشَرَ قَلَمًا', latin: 'itsnâ ‘asyara qalaman' },
  { num: 13, arNum: '١٣', arabic: 'ثَلَاثَةَ عَشَرَ قَلَمًا', latin: 'tsalâtsata ‘asyara qalaman' },
  { num: 14, arNum: '١٤', arabic: 'أَرْبَعَةَ عَشَرَ قَلَمًا', latin: 'arba‘ata ‘asyara qalaman' },
  { num: 15, arNum: '١٥', arabic: 'خَمْسَةَ عَشَرَ قَلَمًا', latin: 'khamsata ‘asyara qalaman' },
  { num: 16, arNum: '١٦', arabic: 'سِتَّةَ عَشَرَ قَلَمًا', latin: 'sittata ‘asyara qalaman' },
  { num: 17, arNum: '١٧', arabic: 'سَبْعَةَ عَشَرَ قَلَمًا', latin: 'sab‘ata ‘asyara qalaman' },
  { num: 18, arNum: '١٨', arabic: 'ثَمَانِيَةَ عَشَرَ قَلَمًا', latin: 'tsamâniyata ‘asyara qalaman' },
  { num: 19, arNum: '١٩', arabic: 'تِسْعَةَ عَشَرَ قَلَمًا', latin: 'tis‘ata ‘asyara qalaman' },
  { num: 20, arNum: '٢٠', arabic: 'عِشْرُوْنَ قَلَمًا', latin: '‘isyrûna qalaman' }
];

const Arabic6AdadVisual: React.FC = () => {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-extrabold text-violet-900">
          Bilangan 11–20 + Benda Mudzakkar (-an)
        </span>
        <span className="text-[11px] font-bold text-violet-700 inline-flex items-center gap-1">
          <Volume2 className="w-3.5 h-3.5" /> Ketuk angka untuk dengar audio!
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-2 gap-2">
        {ADAD_CARDS.map((item) => {
          const isSpeaking = active === item.num;
          return (
            <motion.button
              key={item.num}
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setActive(item.num);
                speakArabic(item.arabic);
                setTimeout(() => setActive((c) => (c === item.num ? null : c)), 1000);
              }}
              className={`rounded-2xl border-2 px-3 py-2 text-left transition cursor-pointer bg-white flex items-center justify-between gap-2 ${
                isSpeaking
                  ? 'border-violet-600 ring-2 ring-violet-400/40 bg-violet-50'
                  : 'border-violet-200 hover:border-violet-400'
              }`}
            >
              <div className="min-w-0">
                <div className="text-[11px] font-extrabold text-violet-700">
                  {item.num} • {item.arNum}
                </div>
                <div className="text-[10px] font-bold text-slate-500 truncate">{item.latin}</div>
              </div>
              <div dir="rtl" lang="ar" className="text-base sm:text-lg font-extrabold text-violet-950 shrink-0">
                {item.arabic}
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

const LAISA_VISUAL_CARDS = [
  { dhomir: 'هُوَ (Dia lk)', form: 'لَيْسَ', example: 'مُحَمَّدٌ فِي الْفَصْلِ وَلَيْسَ فِي السُّوْقِ' },
  { dhomir: 'هِيَ (Dia pr)', form: 'لَيْسَتْ', example: 'فَاطِمَةُ فِي الْمَدْرَسَةِ وَلَيْسَتْ فِي الْمَطْبَخِ' },
  { dhomir: 'أَنْتَ (Kamu lk)', form: 'لَسْتَ', example: 'أَنْتَ فِي الْمَصْنَعِ وَلَسْتَ فِي الْمَدْرَسَةِ' },
  { dhomir: 'أَنْتِ (Kamu pr)', form: 'لَسْتِ', example: 'أَنْتِ فِي الْمَطْبَخِ وَلَسْتِ فِي الْمَدْرَسَةِ' },
  { dhomir: 'أَنَا (Saya)', form: 'لَسْتُ', example: 'أَنَا أَمَامَ الْفَصْلِ وَلَسْتُ فِي الْمَسْجِدِ' },
  { dhomir: 'نَحْنُ (Kita)', form: 'لَسْنَا', example: 'نَحْنُ فِي الْمَدْرَسَةِ وَلَسْنَا فِي الْمَيْدَانِ' }
];

const Arabic6LaisaVisual: React.FC = () => {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <span className="text-xs font-extrabold text-violet-900">
          Tashrif Negasi <span dir="rtl" lang="ar" className="text-base">لَيْسَ</span> (Bukan/Tidak)
        </span>
        <span className="text-[11px] font-bold text-violet-700 inline-flex items-center gap-1">
          <Volume2 className="w-3.5 h-3.5" /> Ketuk kartu untuk dengar kalimat!
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {LAISA_VISUAL_CARDS.map((item) => {
          const isSpeaking = active === item.form;
          return (
            <motion.button
              key={item.form}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActive(item.form);
                speakArabic(item.example);
                setTimeout(() => setActive((c) => (c === item.form ? null : c)), 1400);
              }}
              className={`rounded-2xl border-2 p-2.5 text-center transition cursor-pointer bg-white ${
                isSpeaking
                  ? 'border-violet-600 ring-2 ring-violet-400/40 bg-violet-50'
                  : 'border-violet-200 hover:border-violet-400'
              }`}
            >
              <div className="text-[11px] font-bold text-slate-500">{item.dhomir}</div>
              <div dir="rtl" lang="ar" className="text-xl font-extrabold text-violet-950 my-0.5">
                {item.form}
              </div>
              <div className="text-[10px] font-bold text-violet-700 inline-flex items-center gap-1">
                <Volume2 className="w-3 h-3" /> Dengar Contoh
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};
