import React from 'react'

export function BearLearning({ size = 150, className = '' }) {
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
        <linearGradient id="bookGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
      </defs>

      {/* Stack of books background */}
      <rect x="50" y="145" width="100" height="15" rx="3" fill="#10B981" />
      <line x1="55" y1="152" x2="145" y2="152" stroke="#FFFFFF" strokeWidth="2" opacity="0.6" />
      <rect x="40" y="160" width="120" height="20" rx="4" fill="url(#bookGrad)" />
      <line x1="45" y1="170" x2="155" y2="170" stroke="#FFFFFF" strokeWidth="2.5" opacity="0.6" />

      {/* Learning Bear */}
      <g transform="translate(0, -10)">
        {/* Ears */}
        <circle cx="65" cy="85" r="16" fill="#4B382A" />
        <circle cx="135" cy="85" r="16" fill="#4B382A" />

        {/* Head */}
        <circle cx="100" cy="110" r="40" fill="#5C4033" />

        {/* Smart Glasses */}
        <rect x="74" y="95" width="20" height="14" rx="5" stroke="#F5B400" strokeWidth="3" fill="none" />
        <rect x="106" y="95" width="20" height="14" rx="5" stroke="#F5B400" strokeWidth="3" fill="none" />
        <line x1="94" y1="102" x2="106" y2="102" stroke="#F5B400" strokeWidth="3" />

        {/* Eyes (Curious, happy) */}
        <circle cx="84" cy="102" r="5" fill="#111827" />
        <circle cx="82" cy="100" r="1.5" fill="#FFFFFF" />
        <circle cx="116" cy="102" r="5" fill="#111827" />
        <circle cx="114" cy="100" r="1.5" fill="#FFFFFF" />

        {/* Snout */}
        <ellipse cx="100" cy="120" rx="12" ry="8" fill="#D2B48C" />
        <circle cx="100" cy="117" r="3" fill="#111827" />

        {/* Body */}
        <path d="M70 150 C70 140, 130 140, 130 150 L135 180 H65 Z" fill="#5C4033" />

        {/* Open book held by bear */}
        <path d="M60 142 Q80 135 100 145 Q120 135 140 142 L135 160 Q118 153 100 162 Q82 153 65 160 Z" fill="#F9FAFB" stroke="#9CA3AF" strokeWidth="1" />
        <path d="M100 145 V162" stroke="#D1D5DB" strokeWidth="1" />
      </g>
    </svg>
  )
}
export default BearLearning;
