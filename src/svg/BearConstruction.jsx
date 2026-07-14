import React from 'react'

export function BearConstruction({ size = 200, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="honeyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5B400" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Grid background */}
      <path d="M10 30 H190 M10 70 H190 M10 110 H190 M10 150 H190" stroke="var(--color-border)" strokeWidth="0.5" strokeDasharray="3 3" />
      <path d="M30 10 V190 M70 10 V190 M110 10 V190 M150 10 V190" stroke="var(--color-border)" strokeWidth="0.5" strokeDasharray="3 3" />

      {/* Scaffold / Construction lines */}
      <line x1="30" y1="170" x2="170" y2="170" stroke="#9CA3AF" strokeWidth="4" strokeLinecap="round" />
      <line x1="50" y1="170" x2="50" y2="80" stroke="#9CA3AF" strokeWidth="3" />
      <line x1="150" y1="170" x2="150" y2="80" stroke="#9CA3AF" strokeWidth="3" />
      <line x1="40" y1="90" x2="160" y2="90" stroke="#9CA3AF" strokeWidth="3" />

      {/* Hanging Hard Hat */}
      <path d="M40 85 C40 75, 60 75, 60 85 Z" fill="#F5B400" />
      <rect x="36" y="84" width="28" height="3" rx="1" fill="#D49A00" />

      {/* Honeycomb bricks (building library) */}
      <g transform="translate(10, 0)">
        <polygon points="120,165 135,157 150,165 150,180 135,188 120,180" fill="url(#honeyGrad)" stroke="#FFFFFF" strokeWidth="2" />
        <polygon points="100,165 115,157 130,165 130,180 115,188 100,180" fill="url(#honeyGrad)" stroke="#FFFFFF" strokeWidth="2" />
        <polygon points="110,148 125,140 140,148 140,163 125,171 110,163" fill="url(#honeyGrad)" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" className="animate-pulse" />
      </g>

      {/* Construction Bear */}
      <g transform="translate(-10, 0)">
        {/* Ears */}
        <circle cx="75" cy="115" r="14" fill="#4B382A" />
        <circle cx="125" cy="115" r="14" fill="#4B382A" />

        {/* Head */}
        <circle cx="100" cy="135" r="30" fill="#5C4033" />

        {/* Safety Helmet */}
        <path d="M80 120 C80 100, 120 100, 120 120 Z" fill="#F5B400" />
        <rect x="74" y="118" width="52" height="4" rx="2" fill="#D49A00" />
        <rect x="94" y="105" width="12" height="15" fill="#F5B400" />

        {/* Eyes */}
        <circle cx="90" cy="132" r="4" fill="#111827" />
        <circle cx="110" cy="132" r="4" fill="#111827" />

        {/* Snout */}
        <ellipse cx="100" cy="142" rx="10" ry="7" fill="#D2B48C" />
        <circle cx="100" cy="139" r="3" fill="#111827" />

        {/* Body */}
        <path d="M80 165 C80 155, 120 155, 120 165 L125 195 H75 Z" fill="#5C4033" />
        {/* Safety Vest */}
        <path d="M82 165 L92 195 H108 L118 165 Z" fill="#F59E0B" />
        <rect x="90" y="172" width="20" height="3" fill="#FFFFFF" />
        <rect x="88" y="184" width="24" height="3" fill="#FFFFFF" />

        {/* Bear Arm holding trowel */}
        <path d="M115 170 C125 170, 130 160, 125 155 L118 160 Z" fill="#4B382A" />
        {/* Trowel (Cement Tool) */}
        <g transform="translate(125, 145) rotate(15)">
          <path d="M0 0 L15 -5 L10 10 Z" fill="#9CA3AF" stroke="#4B5563" strokeWidth="1" />
          <rect x="-5" y="-2" width="6" height="4" rx="1" fill="#D2B48C" />
        </g>
      </g>
    </svg>
  )
}
export default BearConstruction;
