import React from 'react'

/**
 * Premium Hero Visual — A cute, charming cartoon bear mascot sitting
 * and holding a honey dipper next to a honey jar and honeycomb.
 *
 * Integrated with compact floating prompt engineering cards
 * and glowing connection nodes. Beautiful, clean, and highly responsive.
 */
export function HeroIllustration({ className = '' }) {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 500 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        {/* ── Filters & Glows ── */}
        <filter id="c-glow-honey" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <filter id="c-shadow-card" x="-8%" y="-8%" width="116%" height="116%">
          <feDropShadow dx="0" dy="6" stdDeviation="12" floodColor="rgba(0,0,0,0.18)" />
        </filter>

        {/* ── Gradients ── */}
        <linearGradient id="bear-fur" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C68A4C" />
          <stop offset="100%" stopColor="#9E622B" />
        </linearGradient>
        <linearGradient id="bear-inner-ear" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FCA5A5" />
          <stop offset="100%" stopColor="#F87171" />
        </linearGradient>
        <linearGradient id="honey-gold" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="jar-glass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.08)" />
        </linearGradient>
        <linearGradient id="card-glass" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(17,24,39,0.85)" />
          <stop offset="100%" stopColor="rgba(10,11,14,0.92)" />
        </linearGradient>
        <linearGradient id="line-glow-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5B400" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#F5B400" stopOpacity="0" />
        </linearGradient>

        <radialGradient id="bg-glow" cx="50%" cy="55%" r="45%">
          <stop offset="0%" stopColor="rgba(245,180,0,0.08)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
      </defs>

      {/* ── Background Glow ── */}
      <circle cx="250" cy="270" r="220" fill="url(#bg-glow)" />

      {/* ── Glowing Connection Lines ── */}
      <path d="M 80,105 Q 160,200 210,230" stroke="rgba(245,180,0,0.12)" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <path d="M 420,95 Q 340,200 290,230" stroke="rgba(245,180,0,0.12)" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <path d="M 80,410 Q 150,380 200,340" stroke="rgba(99,102,241,0.12)" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />
      <path d="M 420,410 Q 350,380 300,340" stroke="rgba(16,185,129,0.12)" strokeWidth="1.5" strokeDasharray="3 4" fill="none" />

      {/* ── Floating Star Sparkles ── */}
      <g fill="#FBBF24">
        {/* Star 1 */}
        <path d="M 130,220 L 132,225 L 137,227 L 132,229 L 130,234 L 128,229 L 123,227 L 128,225 Z" opacity="0.8">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur="2s" repeatCount="indefinite" />
        </path>
        {/* Star 2 */}
        <path d="M 370,200 L 372,205 L 377,207 L 372,209 L 370,214 L 368,209 L 363,207 L 368,205 Z" opacity="0.8">
          <animate attributeName="opacity" values="0.9;0.3;0.9" dur="2.5s" repeatCount="indefinite" />
        </path>
        {/* Star 3 (near honeycombs) */}
        <path d="M 90,320 L 91,323 L 94,324 L 91,325 L 90,328 L 89,325 L 86,324 L 89,323 Z" opacity="0.7" />
        {/* Star 4 (near jar) */}
        <path d="M 410,340 L 411,343 L 414,344 L 411,345 L 410,348 L 409,345 L 406,344 L 409,343 Z" opacity="0.7" />
      </g>

      {/* ══════════════════════════════════════
          CUTE BEAR MASCOT (sitting in center)
         ══════════════════════════════════════ */}
      <g transform="translate(0, 5)">

        {/* ── Ground shadow ── */}
        <ellipse cx="250" cy="425" rx="75" ry="12" fill="rgba(0,0,0,0.15)" />

        {/* ── Left & Right sitting legs ── */}
        {/* Left Foot */}
        <ellipse cx="185" cy="415" rx="20" ry="16" fill="#A2662F" stroke="#874D1C" strokeWidth="1.5" />
        <ellipse cx="185" cy="417" rx="13" ry="10" fill="#FFF2E2" />
        <circle cx="177" cy="402" r="3.5" fill="#FFF2E2" />
        <circle cx="185" cy="400" r="3.5" fill="#FFF2E2" />
        <circle cx="193" cy="402" r="3.5" fill="#FFF2E2" />

        {/* Right Foot */}
        <ellipse cx="315" cy="415" rx="20" ry="16" fill="#A2662F" stroke="#874D1C" strokeWidth="1.5" />
        <ellipse cx="315" cy="417" rx="13" ry="10" fill="#FFF2E2" />
        <circle cx="307" cy="402" r="3.5" fill="#FFF2E2" />
        <circle cx="315" cy="400" r="3.5" fill="#FFF2E2" />
        <circle cx="323" cy="402" r="3.5" fill="#FFF2E2" />

        {/* ── Body ── */}
        <path d="M 210,320 C 190,360 195,415 250,420 C 305,415 310,360 290,320 Z" fill="url(#bear-fur)" stroke="#874D1C" strokeWidth="1.8" />
        {/* White tummy patch */}
        <ellipse cx="250" cy="378" rx="26" ry="28" fill="#FFF2E2" />

        {/* ── Arms ── */}
        {/* Left Arm (holding dipper) */}
        <path d="M 206,335 C 175,340 165,360 180,370 C 195,372 205,355 206,345" fill="#A2662F" stroke="#874D1C" strokeWidth="1.5" />
        {/* Right Arm (resting/waving) */}
        <path d="M 294,335 C 325,340 335,360 320,370 C 305,372 295,355 294,345" fill="#A2662F" stroke="#874D1C" strokeWidth="1.5" />

        {/* ── Head ── */}
        <circle cx="250" cy="270" r="58" fill="url(#bear-fur)" stroke="#874D1C" strokeWidth="1.8" />

        {/* ── Hair Tuft ── */}
        <path d="M 242,213 C 242,203 248,198 250,198 C 252,198 258,203 258,213 Z" fill="#A2662F" stroke="#874D1C" strokeWidth="1.5" />
        <path d="M 247,213 C 247,206 251,203 253,203 C 255,203 259,206 259,213 Z" fill="#A2662F" />

        {/* ── Ears ── */}
        {/* Left Ear */}
        <circle cx="198" cy="224" r="18" fill="#A2662F" stroke="#874D1C" strokeWidth="1.8" />
        <circle cx="198" cy="224" r="10" fill="url(#bear-inner-ear)" />
        {/* Right Ear */}
        <circle cx="302" cy="224" r="18" fill="#A2662F" stroke="#874D1C" strokeWidth="1.8" />
        <circle cx="302" cy="224" r="10" fill="url(#bear-inner-ear)" />

        {/* ── Muzzle ── */}
        <ellipse cx="250" cy="290" rx="18" ry="14" fill="#FFF2E2" stroke="#D1A780" strokeWidth="1" />
        {/* Cute nose */}
        <ellipse cx="250" cy="283" rx="6" ry="4" fill="#2C231E" />
        {/* Smile mouth & pink tongue */}
        <path d="M 242,290 C 242,298 258,298 258,290" fill="none" stroke="#2C231E" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M 246,293 C 246,302 254,302 254,293 Z" fill="#E11D48" />

        {/* ── Eyes ── */}
        {/* Left Eye */}
        <circle cx="228" cy="265" r="7.5" fill="#2C231E" />
        <circle cx="230.5" cy="262.5" r="2.5" fill="#FFFFFF" />
        <circle cx="226" cy="267" r="1" fill="#FFFFFF" />
        {/* Right Eye */}
        <circle cx="272" cy="265" r="7.5" fill="#2C231E" />
        <circle cx="274.5" cy="262.5" r="2.5" fill="#FFFFFF" />
        <circle cx="270" cy="267" r="1" fill="#FFFFFF" />

        {/* ── Blush Cheeks ── */}
        <ellipse cx="212" cy="278" rx="7" ry="4" fill="#F87171" opacity="0.45" />
        <ellipse cx="288" cy="278" rx="7" ry="4" fill="#F87171" opacity="0.45" />

        {/* ── Honey Dipper (held in Left Hand) ── */}
        <g transform="translate(136, 320) rotate(-15)">
          <rect x="25" y="-2" width="22" height="4" rx="1" fill="#D1A780" />
          <ellipse cx="25" cy="0" rx="6" ry="8" fill="#B28259" />
          {/* Dipper rings */}
          <rect x="21" y="-5" width="2" height="10" fill="#8C5C38" />
          <rect x="24" y="-7" width="2" height="14" fill="#8C5C38" />
          <rect x="27" y="-5" width="2" height="10" fill="#8C5C38" />
          {/* Honey on dipper */}
          <path d="M 18,0 C 18,6 32,6 32,0 C 32,-4 18,-4 18,0" fill="url(#honey-gold)" opacity="0.85" filter="url(#c-glow-honey)" />
          {/* Dripping honey drop */}
          <path d="M 23,2 C 23,2 21,8 25,12 C 29,8 27,2 27,2 Z" fill="url(#honey-gold)" filter="url(#c-glow-honey)">
            <animate attributeName="transform" type="translate" values="0,0; 0,3; 0,0" dur="2s" repeatCount="indefinite" />
          </path>
        </g>

        {/* ── Honeycomb (Left of bear) ── */}
        <g transform="translate(112, 385)" fill="#F59E0B" stroke="#D97706" strokeWidth="1">
          {/* Hexagon 1 */}
          <polygon points="12,0 24,7 24,21 12,28 0,21 0,7" fill="#FBBF24" />
          {/* Hexagon 2 */}
          <polygon points="26,10 38,17 38,31 26,38 14,31 14,17" fill="#FBBF24" opacity="0.9" />
          {/* Hexagon 3 */}
          <polygon points="6,16 18,23 18,37 6,44 -6,37 -6,23" fill="#D97706" opacity="0.85" />
          {/* Honey drip on honeycomb */}
          <path d="M 15,22 Q 18,28 22,25 Q 26,32 20,38" fill="none" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
        </g>

        {/* ── Honey Jar (Right of bear) ── */}
        <g transform="translate(340, 372)">
          {/* Jar base (honey content) */}
          <rect x="4" y="10" width="30" height="34" rx="6" fill="url(#honey-gold)" stroke="#D97706" strokeWidth="1.2" />
          {/* Glass jar highlights */}
          <rect x="2" y="8" width="34" height="38" rx="8" fill="url(#hv-token-stream)" opacity="0.1" stroke="url(#jar-glass)" strokeWidth="1.5" />
          {/* Jar cap/lid (rippled) */}
          <rect x="0" y="3" width="38" height="6" rx="3" fill="#374151" stroke="#1F2937" strokeWidth="1" />
          <path d="M 6,9 C 6,9 12,12 19,9 C 26,12 32,9 32,9" stroke="#1F2937" strokeWidth="1.5" fill="none" />
          {/* Label */}
          <rect x="8" y="20" width="22" height="12" rx="2" fill="#FFF2E2" stroke="#D1A780" strokeWidth="0.8" />
          <text x="19" y="28" fill="#D97706" fontSize="5.5" fontWeight="700" textAnchor="middle" fontFamily="system-ui">HONEY</text>
        </g>

      </g>

      {/* ══════════════════════════════════════
          COMPACT FLOATING KNOWLEDGE CARDS
         ══════════════════════════════════════ */}

      {/* ── Card 1: Tokenization (top-left) ── */}
      <g filter="url(#c-shadow-card)" transform="translate(12, 35)">
        <rect width="138" height="64" rx="10" fill="url(#card-glass)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <rect width="138" height="2" fill="url(#honey-gold)" rx="1" />
        <rect x="10" y="12" width="22" height="22" rx="5" fill="rgba(245,180,0,0.1)" />
        <text x="21" y="26" fill="#F5B400" fontSize="10" textAnchor="middle" fontFamily="system-ui">⚡</text>
        <text x="38" y="21" fill="rgba(255,255,255,0.9)" fontSize="8.5" fontWeight="700" fontFamily="system-ui">Tokenization</text>
        <text x="38" y="31" fill="rgba(255,255,255,0.4)" fontSize="7" fontFamily="system-ui">Text → Integer IDs</text>
        <rect x="10" y="44" width="118" height="2.5" rx="1" fill="rgba(255,255,255,0.06)" />
        <rect x="10" y="44" width="92" height="2.5" rx="1" fill="url(#honey-gold)" />
      </g>

      {/* ── Card 2: Prompt Flow (top-right) ── */}
      <g filter="url(#c-shadow-card)" transform="translate(348, 25)">
        <rect width="140" height="64" rx="10" fill="url(#card-glass)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <rect width="140" height="2" fill="url(#honey-gold)" rx="1" />
        <text x="12" y="18" fill="rgba(255,255,255,0.45)" fontSize="6.5" fontWeight="700" fontFamily="system-ui" letterSpacing="0.05em">PROMPT FLOW</text>
        {/* Nodes */}
        <circle cx="18" cy="32" r="5" fill="#F5B400" />
        <line x1="23" y1="32" x2="37" y2="32" stroke="rgba(245,180,0,0.4)" strokeWidth="1" />
        <circle cx="42" cy="32" r="5" fill="#6366F1" />
        <line x1="47" y1="32" x2="61" y2="32" stroke="rgba(99,102,241,0.4)" strokeWidth="1" />
        <circle cx="66" cy="32" r="5" fill="#10B981" />
        <text x="12" y="52" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="system-ui">Input → Context → Output</text>
      </g>

      {/* ── Card 3: Temperature (bottom-left) ── */}
      <g filter="url(#c-shadow-card)" transform="translate(10, 405)">
        <rect width="134" height="66" rx="10" fill="url(#card-glass)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <rect width="134" height="2" fill="url(#honey-gold)" rx="1" />
        <text x="12" y="18" fill="rgba(255,255,255,0.9)" fontSize="8.5" fontWeight="700" fontFamily="system-ui">Temperature</text>
        <text x="12" y="28" fill="rgba(255,255,255,0.35)" fontSize="7" fontFamily="system-ui">Creativity (0.0 → 2.0)</text>
        <rect x="12" y="38" width="90" height="3" rx="1.5" fill="rgba(255,255,255,0.08)" />
        <rect x="12" y="38" width="60" height="3" rx="1.5" fill="url(#honey-gold)" />
        <circle cx="72" cy="39.5" r="4.5" fill="#F5B400" filter="url(#c-glow-honey)" />
        <text x="110" y="42" fill="#F5B400" fontSize="8.5" fontWeight="700" fontFamily="system-ui">0.7</text>
      </g>

      {/* ── Card 4: Context Window (bottom-right) ── */}
      <g filter="url(#c-shadow-card)" transform="translate(354, 405)">
        <rect width="136" height="66" rx="10" fill="url(#card-glass)" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <rect width="136" height="2" fill="url(#honey-gold)" rx="1" />
        <text x="12" y="18" fill="rgba(255,255,255,0.9)" fontSize="8.5" fontWeight="700" fontFamily="system-ui">Context Window</text>
        <text x="12" y="28" fill="rgba(255,255,255,0.35)" fontSize="6.5" fontFamily="system-ui">Max content standard</text>
        <text x="12" y="52" fill="#10B981" fontSize="18" fontWeight="800" fontFamily="system-ui">128K</text>
        <text x="56" y="48" fill="rgba(255,255,255,0.25)" fontSize="7" fontFamily="system-ui">GPT-4o</text>
      </g>

      {/* ── Neural connections (Node pulses) ── */}
      <circle cx="210" cy="230" r="4" fill="#FBBF24" filter="url(#c-glow-honey)">
        <animate attributeName="r" values="3.5;6.5;3.5" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.7;1;0.7" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="290" cy="230" r="4" fill="#FBBF24" filter="url(#c-glow-honey)">
        <animate attributeName="r" values="3.5;6.5;3.5" dur="2.4s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="1;0.6;1" dur="2.4s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

export default HeroIllustration
