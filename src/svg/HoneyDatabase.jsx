import React from 'react'

export function HoneyDatabase({ size = 180, className = '' }) {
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
        <linearGradient id="honeyDbGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5B400" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Honeycomb database slots (honey pots stacked or honeycomb grid) */}
      {/* Top pot */}
      <g transform="translate(10, 0)">
        {/* Pot 1: Left */}
        <g transform="translate(30, 40)">
          <ellipse cx="30" cy="15" rx="20" ry="6" fill="#D49A00" />
          <path d="M10 15 C10 40, 50 40, 50 15 Z" fill="url(#honeyDbGrad)" stroke="#C48F00" strokeWidth="2" />
          <rect x="18" y="5" width="24" height="4" rx="2" fill="#FCD34D" />
        </g>

        {/* Pot 2: Right */}
        <g transform="translate(90, 40)">
          <ellipse cx="30" cy="15" rx="20" ry="6" fill="#D49A00" />
          <path d="M10 15 C10 40, 50 40, 50 15 Z" fill="url(#honeyDbGrad)" stroke="#C48F00" strokeWidth="2" />
          <rect x="18" y="5" width="24" height="4" rx="2" fill="#FCD34D" />
        </g>

        {/* Pot 3: Center Bottom */}
        <g transform="translate(60, 95)">
          <ellipse cx="30" cy="15" rx="22" ry="7" fill="#D49A00" />
          <path d="M8 15 C8 45, 52 45, 52 15 Z" fill="url(#honeyDbGrad)" stroke="#C48F00" strokeWidth="2.5" />
          <rect x="16" y="4" width="28" height="5" rx="2" fill="#FCD34D" />
        </g>
      </g>

      {/* Database cylinders overlay/indicator bars */}
      <path d="M40 160 H160" stroke="var(--color-border)" strokeWidth="4" strokeLinecap="round" />
      
      {/* Sparkles / Data stream */}
      <circle cx="100" cy="80" r="3" fill="#F5B400" className="animate-pulse" />
      <circle cx="70" cy="120" r="2" fill="#F59E0B" className="animate-pulse" />
      <circle cx="130" cy="120" r="2.5" fill="#6366F1" className="animate-pulse" />
    </svg>
  )
}
export default HoneyDatabase;
