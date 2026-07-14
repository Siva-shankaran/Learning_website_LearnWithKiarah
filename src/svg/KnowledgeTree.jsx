import React from 'react'

export function KnowledgeTree({ size = 200, className = '' }) {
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
        <linearGradient id="trunkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#4B382A" />
          <stop offset="100%" stopColor="#302217" />
        </linearGradient>
        <linearGradient id="leafGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5B400" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>

      {/* Ground */}
      <path d="M20 180 H180" stroke="var(--color-border)" strokeWidth="4" strokeLinecap="round" />
      <path d="M40 180 C60 176, 140 176, 160 180" fill="var(--color-border-light)" />

      {/* Trunk and Branches */}
      <path
        d="M95 180 
           L95 130 
           C95 110, 70 100, 60 85
           L70 85
           C75 95, 92 105, 95 120
           L98 120
           C98 100, 110 85, 125 70
           L132 75
           C122 88, 105 105, 105 125
           L105 180 Z"
        fill="url(#trunkGrad)"
      />
      <path
        d="M80 110
           C65 95, 50 90, 45 75
           L52 75
           C57 85, 70 90, 80 102 Z"
        fill="url(#trunkGrad)"
      />
      <path
        d="M115 115
           C130 100, 145 95, 150 80
           L157 82
           C152 95, 137 100, 115 110 Z"
        fill="url(#trunkGrad)"
      />

      {/* Glowing Leaf nodes (Honeycomb Hexagons representing knowledge pieces) */}
      {/* Node 1: Top Center */}
      <polygon points="100,30 112,23 124,30 124,44 112,51 100,44" fill="url(#leafGrad)" className="animate-pulse" />
      
      {/* Node 2: Mid Left */}
      <polygon points="50,65 62,58 74,65 74,79 62,86 50,79" fill="url(#leafGrad)" style={{ animationDelay: '0.3s' }} className="animate-pulse" />
      
      {/* Node 3: Mid Right */}
      <polygon points="135,60 147,53 159,60 159,74 147,81 135,74" fill="url(#leafGrad)" style={{ animationDelay: '0.6s' }} className="animate-pulse" />
      
      {/* Node 4: Outer Left */}
      <polygon points="25,95 37,88 49,95 49,109 37,116 25,109" fill="url(#leafGrad)" style={{ animationDelay: '0.9s' }} className="animate-pulse" />

      {/* Node 5: Outer Right */}
      <polygon points="160,95 172,88 184,95 184,109 172,116 160,109" fill="url(#leafGrad)" style={{ animationDelay: '1.2s' }} className="animate-pulse" />

      {/* Floating Sparkles (Data bits) */}
      <circle cx="60" cy="40" r="2.5" fill="#F5B400" className="animate-float" />
      <circle cx="140" cy="35" r="3" fill="#10B981" style={{ animationDelay: '0.5s' }} className="animate-float" />
      <circle cx="90" cy="70" r="2" fill="#F59E0B" className="animate-pulse" />
      <circle cx="110" cy="90" r="2.5" fill="#6366F1" style={{ animationDelay: '0.8s' }} className="animate-pulse" />
    </svg>
  )
}
export default KnowledgeTree;
