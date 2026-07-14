import React from 'react'

export function BearLoading({ size = 150, className = '' }) {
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
        <linearGradient id="honeyDripGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F5B400" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Walking/Bobbing group */}
      <g className="animate-bear-bob" style={{ transformOrigin: 'center bottom' }}>
        {/* Ears */}
        <circle cx="65" cy="65" r="18" fill="#4B382A" />
        <circle cx="65" cy="65" r="9" fill="#FFC0CB" opacity="0.6" />
        <circle cx="135" cy="65" r="18" fill="#4B382A" />
        <circle cx="135" cy="65" r="9" fill="#FFC0CB" opacity="0.6" />

        {/* Head */}
        <circle cx="100" cy="95" r="42" fill="#5C4033" />

        {/* Glasses */}
        <rect x="74" y="80" width="20" height="14" rx="5" stroke="#F5B400" strokeWidth="3" fill="none" />
        <rect x="106" y="80" width="20" height="14" rx="5" stroke="#F5B400" strokeWidth="3" fill="none" />
        <line x1="94" y1="87" x2="106" y2="87" stroke="#F5B400" strokeWidth="3" />

        {/* Eyes */}
        <circle cx="84" cy="87" r="5" fill="#111827" />
        <circle cx="82" cy="85" r="2" fill="#FFFFFF" />
        <circle cx="116" cy="87" r="5" fill="#111827" />
        <circle cx="114" cy="85" r="2" fill="#FFFFFF" />

        {/* Snout */}
        <ellipse cx="100" cy="105" rx="14" ry="9" fill="#D2B48C" />
        <ellipse cx="100" cy="101" rx="5" ry="3" fill="#111827" />

        {/* Body */}
        <path d="M70 135 C70 120, 130 120, 130 135 L135 180 C135 185, 65 185, 65 180 Z" fill="#5C4033" />

        {/* Honey Dipper */}
        <g transform="translate(130, 125) rotate(25)">
          <rect x="-3" y="-10" width="6" height="50" rx="3" fill="#D2B48C" />
          <rect x="-10" y="30" width="20" height="6" rx="2" fill="#C48F00" />
          <rect x="-12" y="36" width="24" height="6" rx="2" fill="#C48F00" />
          <rect x="-10" y="42" width="20" height="6" rx="2" fill="#C48F00" />
          
          {/* Dripping honey from dipper */}
          <path
            d="M-5 45 C-5 55, 5 55, 5 45 Z"
            fill="url(#honeyDripGrad)"
            style={{
              animation: 'honeyDrip 2s infinite ease-in-out',
              transformOrigin: 'top center'
            }}
          />
        </g>

        {/* Walking Legs */}
        <path
          d="M80 180 C80 195, 70 195, 70 180 Z"
          fill="#4B382A"
          style={{
            animation: 'bearWalk 1s infinite linear',
            transformOrigin: '50% 0%'
          }}
        />
        <path
          d="M120 180 C120 195, 110 195, 110 180 Z"
          fill="#4B382A"
          style={{
            animation: 'bearWalk 1s infinite linear',
            animationDelay: '0.5s',
            transformOrigin: '50% 0%'
          }}
        />
      </g>
    </svg>
  )
}
export default BearLoading;
