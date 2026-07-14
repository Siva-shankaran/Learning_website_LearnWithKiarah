import React from 'react'

export function AnimatedFlowLines({ height = 80, width = "100%", className = '' }) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 100 80"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="flowLineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F5B400" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Dotted path background */}
      <path
        d="M 50,0 Q 30,40 50,80"
        stroke="var(--color-border)"
        strokeWidth="3"
        strokeDasharray="4 4"
        strokeLinecap="round"
      />

      {/* Animated glowing drop moving down */}
      <path
        d="M 50,0 Q 30,40 50,80"
        stroke="url(#flowLineGrad)"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="15 65"
        style={{
          animation: 'flowLine 3s linear infinite',
        }}
      />
    </svg>
  )
}
export default AnimatedFlowLines;
