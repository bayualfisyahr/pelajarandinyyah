import React from 'react';
import { motion } from 'framer-motion';

/**
 * Animated Islamic geometric & lantern hero illustration for the Token Gate & Banners
 */
export const HeroPortalVector: React.FC<{ className?: string }> = ({ className = 'w-44 h-36' }) => {
  return (
    <svg viewBox="0 0 240 180" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="archGrad" x1="120" y1="10" x2="120" y2="165" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="glowGrad" x1="120" y1="30" x2="120" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="100%" stopColor="#D1FAE5" />
        </linearGradient>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Soft Aura */}
      <motion.circle
        cx="120"
        cy="95"
        r="74"
        fill="#ECFDF5"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Arch Doorway */}
      <path
        d="M52 162V92C52 54 84 28 120 18C156 28 188 54 188 92V162H52Z"
        fill="url(#archGrad)"
      />
      <path
        d="M66 162V95C66 64 91 42 120 34C149 42 174 64 174 95V162H66Z"
        fill="url(#glowGrad)"
      />

      {/* Hanging Lantern */}
      <motion.g
        animate={{ rotate: [-3, 3, -3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '120px 34px' }}
      >
        <line x1="120" y1="34" x2="120" y2="62" stroke="#B45309" strokeWidth="2.5" />
        <path d="M111 64H129L133 82L120 92L107 82L111 64Z" fill="url(#goldGrad)" stroke="#92400E" strokeWidth="1.5" />
        <circle cx="120" cy="76" r="5" fill="#FEF9C3" />
      </motion.g>

      {/* Open Glowing Book at Bottom */}
      <motion.g
        initial={{ y: 4 }}
        animate={{ y: [0, -4, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Left page */}
        <path
          d="M78 120C95 116 110 120 120 127V155C108 148 94 146 78 150V120Z"
          fill="#FFFFFF"
          stroke="#059669"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Right page */}
        <path
          d="M162 120C145 116 130 120 120 127V155C132 148 146 146 162 150V120Z"
          fill="#F8FAFC"
          stroke="#059669"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Lines on pages */}
        <path d="M87 129C97 127 106 129 113 133" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
        <path d="M87 137C97 135 106 137 113 141" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
        <path d="M153 129C143 127 134 129 127 133" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
        <path d="M153 137C143 135 134 137 127 141" stroke="#6EE7B7" strokeWidth="2" strokeLinecap="round" />
      </motion.g>

      {/* Floating Sparkle Stars */}
      <motion.path
        d="M36 52L39 60L47 63L39 66L36 74L33 66L25 63L33 60L36 52Z"
        fill="#F59E0B"
        animate={{ scale: [0.85, 1.2, 0.85], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.2, repeat: Infinity }}
        style={{ transformOrigin: '36px 63px' }}
      />
      <motion.path
        d="M204 46L206.5 52.5L213 55L206.5 57.5L204 64L201.5 57.5L195 55L201.5 52.5L204 46Z"
        fill="#10B981"
        animate={{ scale: [1.1, 0.8, 1.1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2.6, repeat: Infinity }}
        style={{ transformOrigin: '204px 55px' }}
      />
      <motion.circle
        cx="196"
        cy="112"
        r="5"
        fill="#FBBF24"
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      />
      <motion.circle
        cx="42"
        cy="118"
        r="4"
        fill="#34D399"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 3.1, repeat: Infinity }}
      />
    </svg>
  );
};

/**
 * Custom Vector Emblem for Akidah Akhlak (Glowing Heart + Geometric 8-Point Star + Leaves)
 */
export const AkidahVectorBadge: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="4" width="72" height="72" rx="22" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="2" />
    {/* 8-point Islamic Star behind heart */}
    <g transform="translate(40,40)">
      <rect x="-19" y="-19" width="38" height="38" rx="6" fill="#D1FAE5" />
      <rect x="-19" y="-19" width="38" height="38" rx="6" fill="#A7F3D0" transform="rotate(45)" />
    </g>
    {/* Heart */}
    <path
      d="M40 57C40 57 22 46 22 33.5C22 28 26.2 24 31.5 24C35 24 38.2 25.9 40 28.8C41.8 25.9 45 24 48.5 24C53.8 24 58 28 58 33.5C58 46 40 57 40 57Z"
      fill="#10B981"
      stroke="#047857"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    {/* Sparkle */}
    <path d="M40 33L41.8 37.2L46 39L41.8 40.8L40 45L38.2 40.8L34 39L38.2 37.2L40 33Z" fill="#FEF08A" />
  </svg>
);

/**
 * Custom Vector Emblem for Sirah (Mosque Dome + Golden Scroll + Crescent)
 */
export const SirahVectorBadge: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="4" width="72" height="72" rx="22" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2" />
    {/* Dunes */}
    <path d="M10 58C24 50 38 56 70 52V64C70 67.3 67.3 70 64 70H16C12.7 70 10 67.3 10 64V58Z" fill="#FDE68A" />
    {/* Mosque Dome */}
    <path d="M25 56V42C25 33 32 26 40 24C48 26 55 33 55 42V56H25Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
    {/* Minaret */}
    <rect x="57" y="30" width="7" height="26" rx="2" fill="#FBBF24" stroke="#B45309" strokeWidth="1.8" />
    <path d="M56 30L60.5 23L65 30H56Z" fill="#D97706" />
    {/* Door */}
    <path d="M35 56V46C35 43.2 37.2 41 40 41C42.8 41 45 43.2 45 46V56H35Z" fill="#FEF3C7" />
    {/* Crescent at top */}
    <circle cx="40" cy="17" r="4" fill="#D97706" />
    <circle cx="41.8" cy="16" r="3.2" fill="#FFFBEB" />
  </svg>
);

/**
 * Custom Vector Emblem for Fiqih (Water Drop + Prayer Sajadah Arch + Book)
 */
export const FiqihVectorBadge: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="4" width="72" height="72" rx="22" fill="#F0F9FF" stroke="#BAE6FD" strokeWidth="2" />
    {/* Prayer mat (Sajadah) */}
    <rect x="22" y="18" width="36" height="44" rx="8" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.2" />
    <path d="M28 56V36C28 29 33 24 40 22C47 24 52 29 52 36V56H28Z" fill="#E0F2FE" />
    {/* Water drop / Purification */}
    <path
      d="M40 31C40 31 33 40 33 45C33 48.9 36.1 52 40 52C43.9 52 47 48.9 47 45C47 40 40 31 40 31Z"
      fill="#0284C7"
    />
    <circle cx="38" cy="45" r="2" fill="#BAE6FD" />
  </svg>
);

/**
 * Custom Vector Emblem for Bahasa Arab (Calligraphy Quill + Crescent + Speech Bubble)
 */
export const ArabicVectorBadge: React.FC<{ className?: string }> = ({ className = 'w-16 h-16' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <rect x="4" y="4" width="72" height="72" rx="22" fill="#F5F3FF" stroke="#DDD6FE" strokeWidth="2" />
    {/* Speech / Book Bubble */}
    <rect x="16" y="20" width="48" height="36" rx="12" fill="#8B5CF6" stroke="#6D28D9" strokeWidth="2.2" />
    <path d="M28 56L22 64L36 56" fill="#8B5CF6" stroke="#6D28D9" strokeWidth="2" strokeLinejoin="round" />
    {/* Arabic Letter Alif / Ba / Ta motif */}
    <text x="40" y="44" textAnchor="middle" fill="#FFFFFF" className="text-[20px] font-extrabold">
      عربي
    </text>
    <circle cx="60" cy="22" r="5" fill="#FBBF24" />
  </svg>
);

/**
 * Celebratory Trophy Owl/Star Character Vector for Quiz & Game Completion
 */
export const VictoryVector: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
    <motion.circle
      cx="60"
      cy="60"
      r="50"
      fill="#FEF3C7"
      animate={{ scale: [1, 1.07, 1] }}
      transition={{ duration: 2.5, repeat: Infinity }}
    />
    {/* Trophy Cup */}
    <path
      d="M36 32H84V52C84 66 73 77 60 77C47 77 36 66 36 52V32Z"
      fill="#F59E0B"
      stroke="#B45309"
      strokeWidth="3"
    />
    {/* Handles */}
    <path d="M36 38H26C26 50 31 56 37 56" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
    <path d="M84 38H94C94 50 89 56 83 56" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
    {/* Stem & Base */}
    <rect x="55" y="77" width="10" height="14" fill="#D97706" />
    <rect x="42" y="90" width="36" height="9" rx="4" fill="#B45309" />
    {/* Star in center */}
    <path
      d="M60 41L63.5 48.2L71.5 49.3L65.7 54.9L67.1 62.8L60 59.1L52.9 62.8L54.3 54.9L48.5 49.3L56.5 48.2L60 41Z"
      fill="#FEF9C3"
    />
    {/* Confetti dots */}
    <motion.circle cx="24" cy="24" r="4" fill="#10B981" animate={{ y: [0, -6, 0] }} transition={{ duration: 1.8, repeat: Infinity }} />
    <motion.circle cx="96" cy="26" r="4" fill="#3B82F6" animate={{ y: [0, -5, 0] }} transition={{ duration: 2.1, repeat: Infinity }} />
    <motion.circle cx="98" cy="76" r="3.5" fill="#F43F5E" animate={{ y: [0, 5, 0] }} transition={{ duration: 1.9, repeat: Infinity }} />
  </svg>
);
