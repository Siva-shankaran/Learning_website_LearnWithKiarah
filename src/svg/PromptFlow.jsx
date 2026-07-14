import React from 'react'

export function PromptFlow({ size = 220, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient id="flowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F5B400" />
          <stop offset="50%" stopColor="#EC4899" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>

      {/* Main Flow Pipeline Track */}
      <path
        d="M 30,50 L 210,50 C 220,50 220,110 210,110 L 30,110 C 20,110 20,170 30,170 L 210,170"
        stroke="var(--color-border)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Animated Glowing Flow Line overlay */}
      <path
        d="M 30,50 L 210,50 C 220,50 220,110 210,110 L 30,110 C 20,110 20,170 30,170 L 210,170"
        stroke="url(#flowGrad)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="20 180"
        style={{
          animation: 'flowLine 4s linear infinite',
        }}
      />

      {/* Pipeline Nodes */}
      {/* Node 1: Prompt Input */}
      <circle cx="30" cy="50" r="12" fill="#F5B400" className="animate-pulse" />
      <text x="30" y="54" fill="#FFFFFF" fontSize="10" fontWeight="bold" textAnchor="middle">IN</text>
      <text x="30" y="32" fill="var(--color-text)" fontSize="9" fontWeight="medium" textAnchor="middle">Prompt</text>

      {/* Node 2: System Instructions */}
      <circle cx="120" cy="50" r="10" fill="#F59E0B" />
      <text x="120" y="34" fill="var(--color-text)" fontSize="8" textAnchor="middle">Role/Rules</text>

      {/* Node 3: Context Injection */}
      <circle cx="210" cy="50" r="10" fill="#EC4899" />
      <text x="210" y="34" fill="var(--color-text)" fontSize="8" textAnchor="middle">Context</text>

      {/* Node 4: Few-Shot Examples */}
      <circle cx="210" cy="110" r="10" fill="#8B5CF6" />
      <text x="210" y="130" fill="var(--color-text)" fontSize="8" textAnchor="middle">Examples</text>

      {/* Node 5: Constraints */}
      <circle cx="120" cy="110" r="10" fill="#6366F1" />
      <text x="120" y="130" fill="var(--color-text)" fontSize="8" textAnchor="middle">Constraints</text>

      {/* Node 6: Tokenizer */}
      <circle cx="30" cy="110" r="10" fill="#3B82F6" />
      <text x="30" y="130" fill="var(--color-text)" fontSize="8" textAnchor="middle">Tokenize</text>

      {/* Node 7: LLM Processing */}
      <circle cx="30" cy="170" r="10" fill="#10B981" />
      <text x="30" y="190" fill="var(--color-text)" fontSize="8" textAnchor="middle">Inference</text>

      {/* Node 8: Output Format */}
      <circle cx="120" cy="170" r="10" fill="#06B6D4" />
      <text x="120" y="190" fill="var(--color-text)" fontSize="8" textAnchor="middle">Format</text>

      {/* Node 9: Final Response */}
      <circle cx="210" cy="170" r="12" fill="#10B981" className="animate-pulse" />
      <text x="210" y="174" fill="#FFFFFF" fontSize="9" fontWeight="bold" textAnchor="middle">OUT</text>
      <text x="210" y="192" fill="var(--color-text)" fontSize="9" fontWeight="medium" textAnchor="middle">Response</text>
    </svg>
  )
}
export default PromptFlow;
