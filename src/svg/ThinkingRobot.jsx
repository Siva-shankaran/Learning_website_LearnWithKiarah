import React from 'react'

export function ThinkingRobot({ size = 180, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} animate-float`}
    >
      <defs>
        <linearGradient id="robotGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#D1D5DB" />
          <stop offset="100%" stopColor="#9CA3AF" />
        </linearGradient>
        <filter id="eyeGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Robot Antenna */}
      <line x1="100" y1="50" x2="100" y2="25" stroke="#4B5563" strokeWidth="4" />
      <circle cx="100" cy="20" r="8" fill="#F5B400" filter="url(#eyeGlow)" className="animate-pulse" />

      {/* Robot Head */}
      <rect x="50" y="50" width="100" height="75" rx="20" fill="url(#robotGrad)" stroke="#4B5563" strokeWidth="4" />

      {/* Ears */}
      <rect x="38" y="72" width="12" height="30" rx="4" fill="#4B5563" />
      <rect x="150" y="72" width="12" height="30" rx="4" fill="#4B5563" />

      {/* Screen Face */}
      <rect x="62" y="62" width="76" height="50" rx="10" fill="#111827" />

      {/* Smart Glowing Eyes */}
      <ellipse cx="82" cy="85" rx="8" ry="4" fill="#10B981" filter="url(#eyeGlow)" />
      <ellipse cx="118" cy="85" rx="8" ry="4" fill="#10B981" filter="url(#eyeGlow)" />
      
      {/* Blinking overlay */}
      <path d="M 74,85 L 90,85 M 110,85 L 126,85" stroke="#111827" strokeWidth="2.5" strokeLinecap="round" opacity="0" className="animate-pulse" />

      {/* Mouth (Thinking Pattern / Sine Wave) */}
      <path
        d="M 80,102 Q 90,96 100,102 T 120,102"
        stroke="#10B981"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
        filter="url(#eyeGlow)"
      />

      {/* Neck */}
      <rect x="88" y="125" width="24" height="15" fill="#4B5563" />

      {/* Body */}
      <path d="M 60,140 C 60,135 140,135 140,140 L 150,190 H 50 Z" fill="url(#robotGrad)" stroke="#4B5563" strokeWidth="4" />
      <rect x="75" y="150" width="50" height="25" rx="5" fill="#1F2937" />

      {/* Body indicator dots */}
      <circle cx="87" cy="162" r="3" fill="#F5B400" className="animate-pulse" />
      <circle cx="100" cy="162" r="3" fill="#EF4444" style={{ animationDelay: '0.4s' }} className="animate-pulse" />
      <circle cx="113" cy="162" r="3" fill="#3B82F6" style={{ animationDelay: '0.8s' }} className="animate-pulse" />
    </svg>
  )
}
export default ThinkingRobot;
