import { motion } from 'motion/react';
import type { ArtworkId } from '@/data/projects';

interface ProjectArtworkProps {
  artwork: ArtworkId;
  size?: 'hero' | 'card' | 'modal';
}

export function ProjectArtwork({ artwork, size = 'card' }: ProjectArtworkProps) {
  const heightClass =
    size === 'hero'
      ? 'h-40 sm:h-44'
      : size === 'modal'
        ? 'h-24 sm:h-28'
        : 'h-28 sm:h-32';

  if (artwork === 'motion-party') {
    return (
      <svg
        viewBox="0 0 260 124"
        className={`w-full ${heightClass} drop-shadow-[0_10px_24px_rgba(2,132,199,0.45)]`}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="mp-lane" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.06" />
          </linearGradient>
        </defs>

        {/* Perspective bowling lane */}
        <polygon
          points="78,16 184,16 226,112 36,112"
          fill="url(#mp-lane)"
          stroke="#7dd3fc"
          strokeOpacity="0.52"
          strokeWidth="1.6"
        />
        <line
          x1="131"
          y1="16"
          x2="131"
          y2="112"
          stroke="#e0f2fe"
          strokeOpacity="0.28"
          strokeDasharray="5 5"
        />

        {/* Bowling pins */}
        <ellipse cx="131" cy="34" rx="4.5" ry="9" fill="#ffffff" />
        <ellipse cx="120" cy="39" rx="4" ry="8" fill="#e0f2fe" />
        <ellipse cx="142" cy="39" rx="4" ry="8" fill="#e0f2fe" />
        <ellipse cx="111" cy="43" rx="3.4" ry="7" fill="#bae6fd" fillOpacity="0.85" />
        <ellipse cx="151" cy="43" rx="3.4" ry="7" fill="#bae6fd" fillOpacity="0.85" />

        {/* Rolling bowling ball */}
        <motion.g
          animate={{ y: [0, -4, 0], x: [0, -2, 0] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <circle cx="156" cy="83" r="15" fill="#0ea5e9" stroke="#e0f2fe" strokeWidth="2.2" />
          <circle cx="151" cy="78" r="2.2" fill="#082f49" />
          <circle cx="158" cy="76" r="2.2" fill="#082f49" />
          <circle cx="156" cy="83" r="2.2" fill="#082f49" />
        </motion.g>

        {/* Smartphone motion controller */}
        <motion.g
          style={{ transformOrigin: '68px 62px' }}
          animate={{ rotate: [-14, -6, -14] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect
            x="49"
            y="30"
            width="38"
            height="64"
            rx="8"
            fill="#1e1b4b"
            stroke="#67e8f9"
            strokeWidth="2.4"
          />
          <rect x="55" y="40" width="26" height="36" rx="4" fill="#0ea5e9" fillOpacity="0.34" />
          <circle cx="68" cy="58" r="7" fill="#38bdf8" />
          <rect x="63" y="83" width="10" height="3" rx="1.5" fill="#67e8f9" />
        </motion.g>

        {/* Motion IMU waves */}
        <motion.path
          d="M34 50C26 58 26 72 34 80"
          stroke="#67e8f9"
          strokeWidth="2.4"
          strokeLinecap="round"
          animate={{ opacity: [0.35, 1, 0.35] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M24 44C13 56 13 74 24 86"
          stroke="#67e8f9"
          strokeWidth="2"
          strokeLinecap="round"
          animate={{ opacity: [0.15, 0.7, 0.15] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut', delay: 0.35 }}
        />
      </svg>
    );
  }

  if (artwork === 'anime-swipe') {
    return (
      <svg
        viewBox="0 0 240 116"
        className={`w-full ${heightClass} drop-shadow-[0_10px_24px_rgba(219,39,119,0.42)]`}
        fill="none"
        aria-hidden="true"
      >
        {/* Back card */}
        <rect
          x="78"
          y="20"
          width="60"
          height="78"
          rx="10"
          transform="rotate(-12 78 20)"
          fill="#3b0764"
          fillOpacity="0.72"
          stroke="#f0abfc"
          strokeOpacity="0.55"
          strokeWidth="1.7"
        />

        {/* Top swipeable card */}
        <motion.g
          style={{ transformOrigin: '130px 62px' }}
          animate={{ rotate: [6, 11, 6], x: [0, 4, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <rect
            x="100"
            y="14"
            width="60"
            height="78"
            rx="10"
            fill="#581c87"
            stroke="#fbcfe8"
            strokeWidth="2.2"
          />
          <rect x="108" y="22" width="44" height="39" rx="6" fill="#ec4899" fillOpacity="0.48" />
          <circle cx="130" cy="38" r="10" fill="#fde047" fillOpacity="0.92" />
          <path d="M108 61L124 45L136 55L144 47L152 61Z" fill="#2e1065" fillOpacity="0.72" />
          <rect x="108" y="68" width="31" height="4.5" rx="2.2" fill="#ffffff" />
          <rect x="108" y="77" width="20" height="3.5" rx="1.8" fill="#f9a8d4" />
        </motion.g>

        {/* Left skip badge */}
        <circle cx="48" cy="60" r="15" fill="#1e1038" fillOpacity="0.88" stroke="#fb7185" strokeWidth="2" />
        <path d="M43 55L53 65M53 55L43 65" stroke="#fb7185" strokeWidth="2.3" strokeLinecap="round" />

        {/* Right watched badge */}
        <motion.g
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '194px 52px' }}
        >
          <circle cx="194" cy="52" r="16" fill="#1e1038" fillOpacity="0.88" stroke="#4ade80" strokeWidth="2.2" />
          <path
            d="M187 52L192 57L202 47"
            stroke="#4ade80"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.g>

        {/* Rating pill */}
        <rect
          x="170"
          y="78"
          width="48"
          height="19"
          rx="9.5"
          fill="#2e1065"
          fillOpacity="0.82"
          stroke="#fde047"
          strokeWidth="1.2"
        />
        <text
          x="194"
          y="91"
          textAnchor="middle"
          fill="#fef08a"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          fontWeight="700"
        >
          ★ 9.5
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 240 116"
      className={`w-full ${heightClass} drop-shadow-[0_10px_24px_rgba(5,150,105,0.42)]`}
      fill="none"
      aria-hidden="true"
    >
      {/* YouTube play pill */}
      <rect x="20" y="37" width="52" height="36" rx="10" fill="#ef4444" stroke="#fecaca" strokeWidth="1.8" />
      <polygon points="41,47 41,63 55,55" fill="#ffffff" />

      {/* Connecting equalizer bars */}
      <path d="M78 55H92" stroke="#a7f3d0" strokeWidth="2" strokeDasharray="3 3" />

      <motion.rect
        x="96"
        y="42"
        width="5"
        height="26"
        rx="2.5"
        fill="#6ee7b7"
        animate={{ scaleY: [0.65, 1.15, 0.65] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '98.5px 55px' }}
      />
      <motion.rect
        x="106"
        y="29"
        width="5"
        height="52"
        rx="2.5"
        fill="#ffffff"
        animate={{ scaleY: [1, 0.55, 1] }}
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
        style={{ transformOrigin: '108.5px 55px' }}
      />
      <motion.rect
        x="116"
        y="37"
        width="5"
        height="36"
        rx="2.5"
        fill="#34d399"
        animate={{ scaleY: [0.7, 1.2, 0.7] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
        style={{ transformOrigin: '118.5px 55px' }}
      />
      <motion.rect
        x="126"
        y="44"
        width="5"
        height="22"
        rx="2.5"
        fill="#a7f3d0"
        animate={{ scaleY: [1.1, 0.6, 1.1] }}
        transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
        style={{ transformOrigin: '128.5px 55px' }}
      />

      <path d="M137 55H152" stroke="#a7f3d0" strokeWidth="2" strokeDasharray="3 3" />

      {/* Spotify circle */}
      <circle cx="182" cy="55" r="23" fill="#22c55e" stroke="#dcfce7" strokeWidth="2" />
      <path d="M170 48C179 45 190 46 196 50" stroke="#052e16" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M172 55C180 53 188 54 194 57" stroke="#052e16" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M174 62C180 60 186 61 191 63" stroke="#052e16" strokeWidth="2.2" strokeLinecap="round" />

      {/* Already in playlist pill */}
      <rect
        x="144"
        y="84"
        width="76"
        height="20"
        rx="10"
        fill="#052e16"
        fillOpacity="0.82"
        stroke="#86efac"
        strokeWidth="1.2"
      />
      <text
        x="182"
        y="97.5"
        textAnchor="middle"
        fill="#bbf7d0"
        fontFamily="JetBrains Mono, monospace"
        fontSize="8.5"
        fontWeight="700"
      >
        ✓ EN LISTA
      </text>
    </svg>
  );
}
