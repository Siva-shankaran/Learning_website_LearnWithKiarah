import React from 'react'

export function HeroBackground({ className = '' }) {
  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none -z-10 ${className}`}>
      {/* Moving mesh background container */}
      <div className="absolute inset-0 animated-bg opacity-40 dark:opacity-20" />

      {/* Floating SVG Nodes */}
      <svg className="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="nodeGlowHero" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5B400" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#F5B400" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Neural Network Nodes Floating in Background */}
        <g opacity="0.6">
          {/* Node 1 */}
          <circle cx="15%" cy="20%" r="40" fill="url(#nodeGlowHero)" />
          <circle cx="15%" cy="20%" r="6" fill="#F5B400" className="animate-float" />
          <circle cx="15%" cy="20%" r="2" fill="#FFFFFF" />

          {/* Node 2 */}
          <circle cx="85%" cy="25%" r="50" fill="url(#nodeGlowHero)" />
          <circle cx="85%" cy="25%" r="8" fill="#F59E0B" style={{ animationDelay: '1s' }} className="animate-float-slow" />
          <circle cx="85%" cy="25%" r="3" fill="#FFFFFF" />

          {/* Node 3 */}
          <circle cx="70%" cy="75%" r="35" fill="url(#nodeGlowHero)" />
          <circle cx="70%" cy="75%" r="5" fill="#6366F1" style={{ animationDelay: '2s' }} className="animate-float" />

          {/* Node 4 */}
          <circle cx="25%" cy="70%" r="45" fill="url(#nodeGlowHero)" />
          <circle cx="25%" cy="70%" r="7" fill="#10B981" style={{ animationDelay: '1.5s' }} className="animate-float-slow" />

          {/* Connection Lines (Static faint) */}
          <path
            d="M 15%,20% L 25%,70% M 85%,25% L 70%,75%"
            stroke="var(--color-border)"
            strokeWidth="0.8"
            strokeDasharray="4 8"
          />
        </g>

        {/* Small floating sparkles */}
        <g fill="#F5B400" opacity="0.3">
          <circle cx="45%" cy="15%" r="1.5" className="animate-pulse" />
          <circle cx="55%" cy="45%" r="2" style={{ animationDelay: '0.5s' }} className="animate-pulse" />
          <circle cx="35%" cy="80%" r="1" className="animate-pulse" />
          <circle cx="65%" cy="60%" r="2.5" style={{ animationDelay: '0.8s' }} className="animate-pulse" />
        </g>
      </svg>
    </div>
  )
}
export default HeroBackground;
