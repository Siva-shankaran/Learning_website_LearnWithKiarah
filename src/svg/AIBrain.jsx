import React from 'react'

export function AIBrain({ size = 200, className = '' }) {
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
        <linearGradient id="brainGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5B400" />
          <stop offset="50%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
        <filter id="brainGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Brain Outline/Shape */}
      <path
        d="M100 30 
           C65 30, 45 45, 45 75 
           C45 88, 52 95, 52 105 
           C52 120, 35 125, 35 145 
           C35 165, 60 175, 100 175 
           C140 175, 165 165, 165 145 
           C165 125, 148 120, 148 105 
           C148 95, 155 88, 155 75 
           C155 45, 135 30, 100 30 Z"
        stroke="url(#brainGrad)"
        strokeWidth="2.5"
        strokeDasharray="4 4"
        fill="none"
        opacity="0.4"
      />

      {/* Internal Neural Connections (Lines) */}
      <g stroke="var(--color-border)" strokeWidth="1" opacity="0.3">
        <line x1="70" y1="60" x2="100" y2="50" />
        <line x1="70" y1="60" x2="85" y2="90" />
        <line x1="100" y1="50" x2="130" y2="60" />
        <line x1="130" y1="60" x2="115" y2="90" />
        <line x1="85" y1="90" x2="115" y2="90" />
        <line x1="85" y1="90" x2="70" y2="120" />
        <line x1="115" y1="90" x2="130" y2="120" />
        <line x1="70" y1="120" x2="100" y2="110" />
        <line x1="130" y1="120" x2="100" y2="110" />
        <line x1="100" y1="110" x2="100" y2="150" />
        <line x1="70" y1="120" x2="75" y2="155" />
        <line x1="130" y1="120" x2="125" y2="155" />
        <line x1="75" y1="155" x2="100" y2="150" />
        <line x1="125" y1="155" x2="100" y2="150" />
      </g>

      {/* Nodes / Synapses */}
      <g filter="url(#brainGlow)">
        {/* Top/Frontal Lobe */}
        <circle cx="100" cy="50" r="5" fill="#F5B400" className="animate-pulse" />
        <circle cx="70" cy="60" r="4" fill="#F59E0B" />
        <circle cx="130" cy="60" r="4" fill="#F59E0B" />

        {/* Mid Brain / Processing center */}
        <circle cx="85" cy="90" r="5.5" fill="#6366F1" style={{ animationDelay: '0.5s' }} className="animate-pulse" />
        <circle cx="115" cy="90" r="5.5" fill="#6366F1" style={{ animationDelay: '0.8s' }} className="animate-pulse" />
        <circle cx="100" cy="110" r="6" fill="#F5B400" />

        {/* Lower Brain / Memory recall */}
        <circle cx="70" cy="120" r="4" fill="#10B981" />
        <circle cx="130" cy="120" r="4" fill="#10B981" />
        <circle cx="75" cy="155" r="5" fill="#EC4899" className="animate-pulse" />
        <circle cx="125" cy="155" r="5" fill="#EC4899" className="animate-pulse" />
        <circle cx="100" cy="150" r="7" fill="url(#brainGrad)" style={{ animation: 'float 2s infinite ease-in-out' }} />
      </g>

      {/* Data pulses along the connections */}
      <circle cx="100" cy="50" r="2" fill="#FFFFFF">
        <animate attributeName="cx" values="100;70;85;100" dur="4s" repeatCount="indefinite" />
        <animate attributeName="cy" values="50;60;90;110" dur="4s" repeatCount="indefinite" />
      </circle>
      <circle cx="100" cy="50" r="2" fill="#FFFFFF">
        <animate attributeName="cx" values="100;130;115;100" dur="4s" repeatCount="indefinite" />
        <animate attributeName="cy" values="50;60;90;110" dur="4s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}
export default AIBrain;
