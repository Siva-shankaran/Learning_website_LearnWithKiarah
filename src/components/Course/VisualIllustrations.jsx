import React from 'react'
import styles from './VisualIllustrations.module.css'

export function VisualIllustrations({ lessonId, className = '' }) {
  switch (lessonId) {
    
    // ── 1. How LLMs Process Your Prompt (Tokenization Flow) ─────
    case 'foundations-01':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 220" className={styles.svgAsset}>
            <defs>
              <linearGradient id="tokenGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5B400" />
                <stop offset="100%" stopColor="#6366F1" />
              </linearGradient>
            </defs>
            {/* Input Box */}
            <rect x="20" y="70" width="130" height="80" rx="12" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2" />
            <text x="85" y="105" textAnchor="middle" fill="var(--color-text)" fontWeight="bold" fontSize="14">Prompt Text</text>
            <text x="85" y="130" textAnchor="middle" fill="var(--color-text-muted)" fontSize="11">"Jupiter is far"</text>

            {/* Pipeline Line 1 */}
            <path d="M 150 110 L 210 110" stroke="var(--color-border)" strokeWidth="3" fill="none" />
            <polygon points="210,110 200,105 200,115" fill="var(--color-border)" />

            {/* Tokenizer Box */}
            <rect x="210" y="55" width="160" height="110" rx="16" fill="rgba(99, 102, 241, 0.08)" stroke="#6366F1" strokeWidth="2.5" />
            <text x="290" y="85" textAnchor="middle" fill="#6366F1" fontWeight="bold" fontSize="15">✂️ Tokenizer</text>
            
            {/* Animated Blade/Split Line inside Tokenizer */}
            <line x1="290" y1="100" x2="290" y2="145" stroke="#EC4899" strokeWidth="2" strokeDasharray="3 3">
              <animate attributeName="opacity" values="0.2;1;0.2" dur="1.5s" repeatCount="indefinite" />
            </line>
            <text x="250" y="125" fill="var(--color-text)" fontSize="12">Jupi</text>
            <text x="310" y="125" fill="var(--color-text)" fontSize="12">ter</text>

            {/* Pipeline Line 2 */}
            <path d="M 370 110 L 430 110" stroke="var(--color-border)" strokeWidth="3" fill="none" />
            <polygon points="430,110 420,105 420,115" fill="var(--color-border)" />

            {/* Output ID Vectors */}
            <rect x="430" y="70" width="150" height="80" rx="12" fill="var(--color-surface)" stroke="#10B981" strokeWidth="2" />
            <text x="505" y="100" textAnchor="middle" fill="#10B981" fontWeight="bold" fontSize="14">Token IDs</text>
            <text x="505" y="130" textAnchor="middle" fill="var(--color-text-secondary)" fontFamily="monospace" fontSize="13">[13904, 492, 908]</text>

            {/* Flow Pulses */}
            <circle r="4" fill="#F5B400" x="0" y="0">
              <animateMotion path="M 150 110 L 430 110" dur="3s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>
      )

    // ── 2. Vector Embeddings (Concept Coordinate Space) ─────────
    case 'foundations-02':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 240" className={styles.svgAsset}>
            {/* Grid Axes */}
            <line x1="80" y1="20" x2="80" y2="200" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="80" y1="200" x2="520" y2="200" stroke="var(--color-border)" strokeWidth="2" />
            
            <text x="60" y="30" fill="var(--color-text-muted)" fontSize="10">Royalty</text>
            <text x="510" y="218" fill="var(--color-text-muted)" fontSize="10">Gender (Masculinity)</text>

            {/* Concept Vectors */}
            {/* King: (400, 50) */}
            <circle cx="420" cy="60" r="6" fill="#6366F1" />
            <text x="432" y="64" fill="var(--color-text)" fontWeight="bold" fontSize="12">King (x=0.9, y=0.8)</text>
            <line x1="80" y1="200" x2="420" y2="60" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Queen: (160, 50) */}
            <circle cx="180" cy="60" r="6" fill="#EC4899" />
            <text x="110" y="64" fill="var(--color-text)" fontWeight="bold" fontSize="12">Queen (0.1, 0.8)</text>
            <line x1="80" y1="200" x2="180" y2="60" stroke="#EC4899" strokeWidth="1.5" strokeDasharray="3 3" />

            {/* Man: (420, 150) */}
            <circle cx="420" cy="160" r="6" fill="#3B82F6" />
            <text x="432" y="164" fill="var(--color-text)" fontSize="12">Man (0.9, 0.2)</text>
            <line x1="80" y1="200" x2="420" y2="160" stroke="#3B82F6" strokeWidth="1.5" />

            {/* Woman: (180, 150) */}
            <circle cx="180" cy="160" r="6" fill="#F59E0B" />
            <text x="120" y="164" fill="var(--color-text)" fontSize="12">Woman (0.1, 0.2)</text>
            <line x1="80" y1="200" x2="180" y2="160" stroke="#F59E0B" strokeWidth="1.5" />

            {/* Math Formula Vector Indicator */}
            <path d="M 420 160 Q 300 130 180 160" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
            <text x="300" y="125" textAnchor="middle" fill="#10B981" fontWeight="bold" fontSize="11">King - Man + Woman = Queen</text>
          </svg>
        </div>
      )

    // ── 3. Attention Focus Mechanisms (Linkages Matrix) ─────────
    case 'foundations-03':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 220" className={styles.svgAsset}>
            {/* Tokens list */}
            {['The', 'bank', 'of', 'the', 'river'].map((word, idx) => (
              <g key={idx} transform={`translate(${100 + idx * 85}, 0)`}>
                <rect x="0" y="30" width="70" height="35" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
                <text x="35" y="52" textAnchor="middle" fill="var(--color-text)" fontSize="13" fontWeight="500">{word}</text>
                
                <rect x="0" y="150" width="70" height="35" rx="6" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
                <text x="35" y="172" textAnchor="middle" fill="var(--color-text)" fontSize="13" fontWeight="500">{word}</text>
              </g>
            ))}

            {/* Heavy Attention Linkages from 'bank' to 'river' */}
            {/* Bank is index 1. River is index 4. */}
            <path d="M 220 65 C 220 110, 475 110, 475 150" fill="none" stroke="#6366F1" strokeWidth="4" opacity="0.8" />
            <path d="M 220 65 C 220 110, 220 110, 220 150" fill="none" stroke="var(--color-border)" strokeWidth="1.5" opacity="0.3" />
            <path d="M 220 65 C 220 110, 305 110, 305 150" fill="none" stroke="var(--color-border)" strokeWidth="1.5" opacity="0.3" />
            
            {/* Subtext info */}
            <text x="300" y="115" textAnchor="middle" fill="#6366F1" fontWeight="bold" fontSize="12" filter="url(#neonGlow)">
              82% Attention Weight (Disambiguation Link)
            </text>
          </svg>
        </div>
      )

    // ── 4. Temperature & Sampling (Probability Distribution) ────
    case 'foundations-04':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 220" className={styles.svgAsset}>
            {/* Probability axis */}
            <line x1="80" y1="20" x2="80" y2="180" stroke="var(--color-border)" strokeWidth="2" />
            <line x1="80" y1="180" x2="520" y2="180" stroke="var(--color-border)" strokeWidth="2" />
            
            {/* Candidate Tokens */}
            <text x="140" y="198" textAnchor="middle" fill="var(--color-text)" fontSize="12">coffee</text>
            <text x="240" y="198" textAnchor="middle" fill="var(--color-text)" fontSize="12">tea</text>
            <text x="340" y="198" textAnchor="middle" fill="var(--color-text)" fontSize="12">water</text>
            <text x="440" y="198" textAnchor="middle" fill="var(--color-text)" fontSize="12">laptop</text>

            {/* Temperature 0.2 (High focus) vs Temperature 0.9 (Flattened) */}
            {/* Coffee (0.2=high, 0.9=mid) */}
            <rect x="110" y="40" width="60" height="140" fill="#6366F1" opacity="0.8" rx="4" />
            <rect x="120" y="90" width="40" height="90" fill="#EC4899" opacity="0.8" rx="4" />
            
            {/* Tea */}
            <rect x="210" y="120" width="60" height="60" fill="#6366F1" opacity="0.8" rx="4" />
            <rect x="220" y="110" width="40" height="70" fill="#EC4899" opacity="0.8" rx="4" />

            {/* Water */}
            <rect x="310" y="150" width="60" height="30" fill="#6366F1" opacity="0.8" rx="4" />
            <rect x="320" y="130" width="40" height="50" fill="#EC4899" opacity="0.8" rx="4" />

            {/* Laptop */}
            <rect x="410" y="178" width="60" height="2" fill="#6366F1" opacity="0.8" rx="4" />
            <rect x="420" y="165" width="40" height="15" fill="#EC4899" opacity="0.8" rx="4" />

            {/* Key labels */}
            <rect x="480" y="30" width="12" height="12" fill="#6366F1" rx="2" />
            <text x="500" y="41" fill="var(--color-text)" fontSize="10">Temp = 0.2 (Predictable)</text>

            <rect x="480" y="55" width="12" height="12" fill="#EC4899" rx="2" />
            <text x="500" y="66" fill="var(--color-text)" fontSize="10">Temp = 0.9 (Creative)</text>
          </svg>
        </div>
      )

    // ── 5. Anatomy of a Prompt (Modular Blocks) ─────────────────
    case 'structures-01':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 220" className={styles.svgAsset}>
            {/* Roles block */}
            <rect x="30" y="30" width="160" height="50" rx="8" fill="rgba(99, 102, 241, 0.12)" stroke="#6366F1" strokeWidth="1.5" />
            <text x="110" y="60" textAnchor="middle" fill="#6366F1" fontWeight="bold" fontSize="13">🎭 Role / Persona</text>
            
            {/* Task block */}
            <rect x="210" y="30" width="180" height="50" rx="8" fill="rgba(16, 185, 129, 0.12)" stroke="#10B981" strokeWidth="1.5" />
            <text x="300" y="60" textAnchor="middle" fill="#10B981" fontWeight="bold" fontSize="13">🎯 Task / Action</text>

            {/* Context block */}
            <rect x="410" y="30" width="160" height="50" rx="8" fill="rgba(245, 158, 11, 0.12)" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="490" y="60" textAnchor="middle" fill="#F59E0B" fontWeight="bold" fontSize="13">📖 Context / Data</text>

            {/* Constraints block */}
            <rect x="30" y="120" width="160" height="50" rx="8" fill="rgba(239, 68, 68, 0.12)" stroke="#EF4444" strokeWidth="1.5" />
            <text x="110" y="150" textAnchor="middle" fill="#EF4444" fontWeight="bold" fontSize="13">🚫 Constraints</text>

            {/* Examples block */}
            <rect x="210" y="120" width="180" height="50" rx="8" fill="rgba(139, 92, 246, 0.12)" stroke="#8B5CF6" strokeWidth="1.5" />
            <text x="300" y="150" textAnchor="middle" fill="#8B5CF6" fontWeight="bold" fontSize="13">✨ Few-Shot Examples</text>

            {/* Output formatting */}
            <rect x="410" y="120" width="160" height="50" rx="8" fill="rgba(236, 72, 153, 0.12)" stroke="#EC4899" strokeWidth="1.5" />
            <text x="490" y="150" textAnchor="middle" fill="#EC4899" fontWeight="bold" fontSize="13">🏁 Output Format</text>

            {/* Flow arrows combining */}
            <path d="M 110 80 L 110 120" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M 300 80 L 300 120" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M 490 80 L 490 120" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 3" />
          </svg>
        </div>
      )

    // ── 6. Zero-Shot vs Few-Shot (Context Mapping) ───────────────
    case 'structures-02':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 230" className={styles.svgAsset}>
            {/* Split Screen Line */}
            <line x1="300" y1="20" x2="300" y2="210" stroke="var(--color-border)" strokeWidth="2" strokeDasharray="4 4" />
            
            {/* Left side: Zero-shot */}
            <text x="150" y="40" textAnchor="middle" fill="var(--color-text)" fontWeight="bold" fontSize="14">Zero-Shot (Direct Ask)</text>
            <rect x="40" y="60" width="220" height="60" rx="8" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
            <text x="50" y="85" fill="var(--color-text-secondary)" fontSize="11">"Translate 'hello' to German."</text>
            <text x="50" y="105" fill="var(--color-text-faint)" fontSize="10">No examples provided</text>

            <path d="M 150 120 L 150 150" stroke="var(--color-border)" strokeWidth="2" />
            <polygon points="150,150 146,142 154,142" fill="var(--color-border)" />
            
            <rect x="70" y="150" width="160" height="45" rx="8" fill="rgba(239, 68, 68, 0.08)" stroke="#EF4444" strokeWidth="1.5" />
            <text x="150" y="177" textAnchor="middle" fill="#EF4444" fontWeight="bold" fontSize="12">Cold guess / Low confidence</text>

            {/* Right side: Few-shot */}
            <text x="450" y="40" textAnchor="middle" fill="var(--color-text)" fontWeight="bold" fontSize="14">Few-Shot (With Examples)</text>
            <rect x="340" y="60" width="220" height="75" rx="8" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
            <text x="350" y="80" fill="var(--color-text-secondary)" fontSize="10">Input: Apple -&gt; Output: Fruit</text>
            <text x="350" y="98" fill="var(--color-text-secondary)" fontSize="10">Input: Carrot -&gt; Output: Veggie</text>
            <text x="350" y="116" fill="var(--color-text-secondary)" fontSize="10">Input: Banana -&gt; Output: ?</text>

            <path d="M 450 135 L 450 150" stroke="var(--color-border)" strokeWidth="2" />
            <polygon points="450,150 446,142 454,142" fill="var(--color-border)" />
            
            <rect x="370" y="150" width="160" height="45" rx="8" fill="rgba(16, 185, 129, 0.08)" stroke="#10B981" strokeWidth="1.5" />
            <text x="450" y="177" textAnchor="middle" fill="#10B981" fontWeight="bold" fontSize="12">Pattern lock / High confidence</text>
          </svg>
        </div>
      )

    // ── 7. Chain of Thought Prompting (Reasoning Node Tree) ──────
    case 'structures-03':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 230" className={styles.svgAsset}>
            {/* Input node */}
            <rect x="40" y="90" width="120" height="50" rx="8" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
            <text x="100" y="115" textAnchor="middle" fill="var(--color-text)" fontWeight="bold" fontSize="13">Logical Prompt</text>
            
            {/* Arrow branching */}
            <path d="M 160 115 L 220 70" stroke="var(--color-border)" strokeWidth="1.5" />
            <path d="M 160 115 L 220 160" stroke="var(--color-border)" strokeWidth="1.5" />

            {/* Direct reasoning path (Failure case) */}
            <rect x="220" y="45" width="140" height="50" rx="8" fill="rgba(239, 68, 68, 0.08)" stroke="#EF4444" strokeWidth="1.5" />
            <text x="290" y="70" textAnchor="middle" fill="#EF4444" fontSize="11">Direct Answer: "15"</text>
            <text x="290" y="85" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9">❌ (Wrong calculation)</text>

            {/* CoT Path (Reasoning bubbles) */}
            <rect x="220" y="135" width="140" height="50" rx="8" fill="rgba(99, 102, 241, 0.08)" stroke="#6366F1" strokeWidth="1.5" />
            <text x="290" y="157" textAnchor="middle" fill="#6366F1" fontWeight="bold" fontSize="11">Step 1: Alice has 5...</text>
            <text x="290" y="172" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="10">Step 2: Bob gives 12...</text>

            <path d="M 360 160 L 410 160" stroke="var(--color-border)" strokeWidth="1.5" />
            <polygon points="410,160 402,156 402,164" fill="var(--color-border)" />

            <rect x="410" y="135" width="150" height="50" rx="8" fill="rgba(16, 185, 129, 0.08)" stroke="#10B981" strokeWidth="1.5" />
            <text x="485" y="157" textAnchor="middle" fill="#10B981" fontWeight="bold" fontSize="11">Final Answer: "17"</text>
            <text x="485" y="172" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9">✅ (100% Accurate)</text>
          </svg>
        </div>
      )

    // ── 8. Role & Persona Prompting ( costume wardrobe slots ) ──
    case 'advanced-01':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 230" className={styles.svgAsset}>
            {/* Personas Wardrobe */}
            {['👨‍💻 Developer', '👩‍⚕️ Doctor', '📈 Marketing Expert'].map((role, idx) => (
              <g key={idx} transform={`translate(${40 + idx * 180}, 30)`}>
                <rect x="0" y="0" width="150" height="90" rx="12" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
                <text x="75" y="40" textAnchor="middle" fill="var(--color-text)" fontWeight="bold" fontSize="13">{role}</text>
                <text x="75" y="65" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10">
                  {idx === 0 ? 'Code & RCA' : idx === 1 ? 'Diagnostics' : 'Copywriter'}
                </text>
                <circle cx="75" cy="85" r="4" fill={idx === 0 ? '#6366F1' : idx === 1 ? '#10B981' : '#F59E0B'} />
              </g>
            ))}

            {/* Connecting lines merging into prompt input slot */}
            <path d="M 115 120 L 290 170" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M 295 120 L 295 170" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 3" />
            <path d="M 475 120 L 300 170" stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 3" />

            {/* Target active slot */}
            <rect x="200" y="170" width="190" height="45" rx="8" fill="rgba(99, 102, 241, 0.08)" stroke="#6366F1" strokeWidth="2" />
            <text x="295" y="197" textAnchor="middle" fill="#6366F1" fontWeight="bold" fontSize="13">Active Persona Slot</text>
          </svg>
        </div>
      )

    // ── 9. Meta-Prompting & Self-Correction (Audit Feedback Loop) ──
    case 'advanced-02':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 230" className={styles.svgAsset}>
            {/* Output Generation Box */}
            <rect x="40" y="70" width="140" height="80" rx="12" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="2" />
            <text x="110" y="105" textAnchor="middle" fill="var(--color-text)" fontWeight="bold" fontSize="14">AI Response</text>
            <text x="110" y="130" textAnchor="middle" fill="var(--color-text-muted)" fontSize="10">Draft content...</text>

            {/* Audit Path (Forward arrow) */}
            <path d="M 180 90 L 260 90" stroke="#6366F1" strokeWidth="2.5" />
            <polygon points="260,90 250,85 250,95" fill="#6366F1" />
            <text x="220" y="80" textAnchor="middle" fill="#6366F1" fontSize="10">Analyze</text>

            {/* Auditor Box */}
            <rect x="260" y="55" width="160" height="110" rx="16" fill="rgba(245, 158, 11, 0.08)" stroke="#F59E0B" strokeWidth="2.5" />
            <text x="340" y="85" textAnchor="middle" fill="#F59E0B" fontWeight="bold" fontSize="14">🔍 Critic Auditor</text>
            <text x="340" y="115" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="10">"Check constraints &</text>
            <text x="340" y="135" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="10">correct mistakes"</text>

            {/* Feedback Correction Path (Backward curved arrow) */}
            <path d="M 340 165 C 340 210, 110 210, 110 150" fill="none" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
            <polygon points="110,150 106,158 114,158" fill="#10B981" />
            <text x="225" y="198" textAnchor="middle" fill="#10B981" fontWeight="bold" fontSize="10">Apply Correction Loop</text>
          </svg>
        </div>
      )

    // ── 10. Prompt Chaining & Pipelines (Assembly Line) ──────────
    case 'advanced-03':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 230" className={styles.svgAsset}>
            {/* Step 1: Prompt 1 */}
            <rect x="30" y="60" width="130" height="90" rx="12" fill="var(--color-surface)" stroke="var(--color-border)" strokeWidth="1.5" />
            <text x="95" y="90" textAnchor="middle" fill="var(--color-text)" fontWeight="bold" fontSize="12">Stage 1: Extract</text>
            <text x="95" y="115" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9">Raw text data</text>
            <rect x="45" y="130" width="100" height="12" fill="rgba(99, 102, 241, 0.15)" rx="2" />
            
            {/* Connector 1 */}
            <path d="M 160 105 L 220 105" stroke="var(--color-border)" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="220,105 212,101 212,109" fill="var(--color-border)" />

            {/* Step 2: Prompt 2 */}
            <rect x="220" y="60" width="140" height="90" rx="12" fill="var(--color-surface)" stroke="#F59E0B" strokeWidth="2" />
            <text x="290" y="90" textAnchor="middle" fill="#F59E0B" fontWeight="bold" fontSize="12">Stage 2: Audit JSON</text>
            <text x="290" y="115" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9">Format checks</text>
            <rect x="240" y="130" width="100" height="12" fill="rgba(245, 158, 11, 0.15)" rx="2" />

            {/* Connector 2 */}
            <path d="M 360 105 L 420 105" stroke="var(--color-border)" strokeWidth="2" strokeDasharray="3 3" />
            <polygon points="420,105 412,101 412,109" fill="var(--color-border)" />

            {/* Step 3: Prompt 3 */}
            <rect x="420" y="60" width="130" height="90" rx="12" fill="var(--color-surface)" stroke="#10B981" strokeWidth="1.5" />
            <text x="485" y="90" textAnchor="middle" fill="#10B981" fontWeight="bold" fontSize="12">Stage 3: Write</text>
            <text x="485" y="115" textAnchor="middle" fill="var(--color-text-muted)" fontSize="9">Final output format</text>
            <rect x="435" y="130" width="100" height="12" fill="rgba(16, 185, 129, 0.15)" rx="2" />
          </svg>
        </div>
      )

    // ── 11. AI Agent Workflows (Collaborative Room) ──────────────
    case 'advanced-04':
      return (
        <div className={`${styles.illustrationContainer} ${className}`}>
          <svg viewBox="0 0 600 230" className={styles.svgAsset}>
            {/* Coordinator Node */}
            <rect x="220" y="30" width="160" height="50" rx="12" fill="rgba(99, 102, 241, 0.08)" stroke="#6366F1" strokeWidth="2.5" />
            <text x="300" y="60" textAnchor="middle" fill="#6366F1" fontWeight="bold" fontSize="13">🕵️ Coordinator Agent</text>
            
            {/* Paths down */}
            <path d="M 300 80 L 170 140" stroke="var(--color-border)" strokeWidth="1.5" />
            <path d="M 300 80 L 430 140" stroke="var(--color-border)" strokeWidth="1.5" />

            {/* Specialist Agent 1 */}
            <rect x="80" y="140" width="160" height="55" rx="8" fill="var(--color-surface)" stroke="#10B981" strokeWidth="1.5" />
            <text x="160" y="165" textAnchor="middle" fill="#10B981" fontWeight="bold" fontSize="12">🔍 Search Specialist</text>
            <text x="160" y="183" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="10">Runs queries & API checks</text>

            {/* Specialist Agent 2 */}
            <rect x="360" y="140" width="160" height="55" rx="8" fill="var(--color-surface)" stroke="#F59E0B" strokeWidth="1.5" />
            <text x="440" y="165" textAnchor="middle" fill="#F59E0B" fontWeight="bold" fontSize="12">💻 Executor Specialist</text>
            <text x="440" y="183" textAnchor="middle" fill="var(--color-text-secondary)" fontSize="10">Runs sandbox code & tests</text>
          </svg>
        </div>
      )

    default:
      return null
  }
}
export default VisualIllustrations;
