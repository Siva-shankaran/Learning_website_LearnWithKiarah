import React from 'react'

export function BearMascot({ size = 120, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Glow effect */}
      <defs>
        <radialGradient id="glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="honeyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5B400" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      <circle cx="100" cy="110" r="80" fill="url(#glow)" />

      {/* Bear Ears */}
      <circle cx="55" cy="55" r="22" fill="#4B382A" />
      <circle cx="55" cy="55" r="12" fill="#FFC0CB" opacity="0.7" />
      <circle cx="145" cy="55" r="22" fill="#4B382A" />
      <circle cx="145" cy="55" r="12" fill="#FFC0CB" opacity="0.7" />

      {/* Bear Head */}
      <circle cx="100" cy="95" r="50" fill="#5C4033" />

      {/* Bear Eyes (Intelligent, shiny) */}
      <circle cx="80" cy="85" r="7" fill="#111827" />
      <circle cx="78" cy="83" r="2.5" fill="#FFFFFF" />
      <circle cx="120" cy="85" r="7" fill="#111827" />
      <circle cx="118" cy="83" r="2.5" fill="#FFFFFF" />

      {/* Smart Glasses */}
      <rect x="68" y="77" width="24" height="16" rx="6" stroke="#F5B400" strokeWidth="3.5" fill="none" />
      <rect x="108" y="77" width="24" height="16" rx="6" stroke="#F5B400" strokeWidth="3.5" fill="none" />
      <line x1="92" y1="85" x2="108" y2="85" stroke="#F5B400" strokeWidth="3.5" />

      {/* Snout & Nose */}
      <ellipse cx="100" cy="108" rx="18" ry="12" fill="#D2B48C" />
      <path d="M92 104 C96 99, 104 99, 108 104" fill="#111827" />
      {/* Cute Smile */}
      <path d="M92 110 C96 115, 104 115, 108 110" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Bear Body */}
      <path d="M60 140 C60 120, 140 120, 140 140 L150 190 C150 195, 50 195, 50 190 Z" fill="#5C4033" />
      {/* Cute Shirt Collar */}
      <path d="M85 138 L100 152 L115 138" stroke="#F5B400" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />

      {/* Bear Hand holding Honey Dipper */}
      <path d="M45 160 C35 155, 30 140, 45 135 L70 145 Z" fill="#4B382A" />

      {/* Honey Dipper (Honey Stick) */}
      <g transform="rotate(-15 80 130)">
        {/* Stick */}
        <rect x="76" y="70" width="8" height="85" rx="4" fill="#D2B48C" />
        {/* Dipper Head */}
        <rect x="66" y="70" width="28" height="8" rx="3" fill="#C48F00" />
        <rect x="62" y="78" width="36" height="8" rx="3" fill="#C48F00" />
        <rect x="66" y="86" width="28" height="8" rx="3" fill="#C48F00" />
        <rect x="70" y="94" width="20" height="8" rx="3" fill="#C48F00" />
        {/* Drips of Honey (Knowledge) */}
        <path d="M66 84 C66 94, 72 100, 72 90 C72 80, 66 74, 66 84Z" fill="url(#honeyGrad)" />
        <circle cx="88" cy="98" r="5" fill="url(#honeyGrad)" />
        <path d="M74 96 C74 106, 80 110, 80 102 C80 94, 74 88, 74 96Z" fill="url(#honeyGrad)" />
      </g>
    </svg>
  )
}
export default BearMascot;
