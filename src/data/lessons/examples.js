// ============================================================
// EXAMPLES DATA — LearnWithKiarah Prompt Engineering
// ============================================================

export const exampleCategories = [
  { id: 'all', label: 'All', icon: '✨', color: '#F5B400' },
  { id: 'chatgpt', label: 'ChatGPT', icon: '🤖', color: '#10A37F' },
  { id: 'claude', label: 'Claude', icon: '🟠', color: '#D97757' },
  { id: 'gemini', label: 'Gemini', icon: '💎', color: '#4285F4' },
  { id: 'coding', label: 'Coding', icon: '💻', color: '#6366F1' },
  { id: 'writing', label: 'Writing', icon: '✍️', color: '#EC4899' },
  { id: 'resume', label: 'Resume', icon: '📄', color: '#8B5CF6' },
  { id: 'email', label: 'Email', icon: '📧', color: '#06B6D4' },
  { id: 'research', label: 'Research', icon: '🔬', color: '#10B981' },
  { id: 'learning', label: 'Learning', icon: '📚', color: '#F59E0B' },
  { id: 'debugging', label: 'Debugging', icon: '🐛', color: '#EF4444' },
  { id: 'sql', label: 'SQL', icon: '🗄️', color: '#3B82F6' },
  { id: 'react', label: 'React', icon: '⚛️', color: '#61DAFB' },
  { id: 'optimization', label: 'Optimization', icon: '⚡', color: '#F5B400' },
]

export const promptExamples = [
  // ── CODING ──────────────────────────────────────────────
  {
    id: 'code-review',
    title: 'Code Review Expert',
    category: 'coding',
    model: 'chatgpt',
    difficulty: 'intermediate',
    tags: ['code review', 'best practices', 'refactoring'],
    rating: 4.9,
    uses: '12.4k',
    prompt: `Act as a senior software engineer with 15 years of experience in clean code and design patterns.

Review the following code and provide:
1. **Security Issues** — vulnerabilities, injection risks, exposed secrets
2. **Performance Problems** — inefficiencies, unnecessary re-renders, N+1 queries
3. **Code Smells** — violations of SOLID, DRY, or KISS principles
4. **Improvement Suggestions** — specific refactored code snippets

Format your response with clear headers and code blocks.

\`\`\`javascript
// [PASTE YOUR CODE HERE]
\`\`\``,
    response: `## Security Issues
**None detected** in this snippet.

## Performance Problems
⚠️ **Line 12**: Nested map inside render — extract to useMemo
⚠️ **Line 28**: setState inside useEffect without dependency array

## Code Smells
- **God Component**: This component handles data fetching, UI, and business logic. Extract into custom hook.
- **Magic Numbers**: Replace \`72\` with a named constant \`NAVBAR_HEIGHT\`

## Improvements
\`\`\`javascript
// Before
const data = list.map(item => item.values.map(v => v * 2))

// After  
const data = useMemo(
  () => list.map(item => item.values.map(v => v * 2)),
  [list]
)
\`\`\``,
    improvement: `Add specific code file context:
"Review the UserProfile.jsx component from a React 19 application. Focus especially on hook dependencies and re-render optimization."`,
    tokens: 847,
    complexity: 'High',
    successRate: '96%',
  },
  {
    id: 'react-component',
    title: 'React Component Generator',
    category: 'react',
    model: 'chatgpt',
    difficulty: 'beginner',
    tags: ['react', 'component', 'typescript'],
    rating: 4.8,
    uses: '8.1k',
    prompt: `You are an expert React developer specializing in React 19 and modern best practices.

Create a reusable, accessible, and well-typed React component with the following requirements:

**Component:** [COMPONENT_NAME]
**Purpose:** [DESCRIBE WHAT IT DOES]
**Props:** [LIST REQUIRED PROPS]
**Styling:** CSS Modules
**Accessibility:** Full ARIA support

Include:
- TypeScript prop types
- Default prop values
- JSDoc comments
- Example usage at the bottom`,
    response: `Here's your production-ready component:

\`\`\`tsx
interface CardProps {
  /** The card title displayed prominently */
  title: string
  /** Optional description text */
  description?: string
  /** Click handler for interactive cards */
  onClick?: () => void
  /** Visual style variant */
  variant?: 'default' | 'elevated' | 'outlined'
}

export function Card({
  title,
  description,
  onClick,
  variant = 'default'
}: CardProps) {
  return (
    <article
      className={styles[variant]}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={title}
    >
      <h3 className={styles.title}>{title}</h3>
      {description && <p className={styles.desc}>{description}</p>}
    </article>
  )
}
\`\`\``,
    improvement: `Specify the exact design system: "Use our CSS custom properties from variables.css and match the card style from our Figma component library."`,
    tokens: 623,
    complexity: 'Medium',
    successRate: '94%',
  },
  {
    id: 'debug-error',
    title: 'Error Debugger & Explainer',
    category: 'debugging',
    model: 'claude',
    difficulty: 'beginner',
    tags: ['debugging', 'error', 'explanation'],
    rating: 4.7,
    uses: '15.2k',
    prompt: `You are an expert debugger. I have the following error:

**Error Message:**
\`\`\`
[PASTE ERROR HERE]
\`\`\`

**Context:**
- Language/Framework: [e.g., React 19, Node.js 20]
- What I was trying to do: [DESCRIBE]
- Code that caused the error:
\`\`\`
[PASTE CODE HERE]
\`\`\`

Please provide:
1. **Root Cause** — what actually went wrong (in plain English)
2. **Why It Happened** — the underlying mechanism
3. **Fix** — exact corrected code
4. **Prevention** — how to avoid this in the future`,
    improvement: `Add: "Also check if this error could indicate a deeper architectural issue and suggest if a refactor is warranted."`,
    tokens: 412,
    complexity: 'Low',
    successRate: '98%',
  },
  {
    id: 'sql-query',
    title: 'SQL Query Optimizer',
    category: 'sql',
    model: 'chatgpt',
    difficulty: 'intermediate',
    tags: ['sql', 'optimization', 'database'],
    rating: 4.8,
    uses: '6.7k',
    prompt: `Act as a database administrator with expertise in PostgreSQL optimization.

Analyze and optimize the following SQL query:

\`\`\`sql
[PASTE YOUR QUERY HERE]
\`\`\`

**Database context:**
- Database: [PostgreSQL / MySQL / SQLite]
- Table sizes: [approximate row counts]
- Existing indexes: [list if known]

Provide:
1. **Performance Analysis** — explain what's slow and why
2. **Optimized Query** — rewritten query with explanation
3. **Index Recommendations** — CREATE INDEX statements if needed
4. **Execution Plan Notes** — what EXPLAIN ANALYZE would show`,
    improvement: `Paste the actual EXPLAIN ANALYZE output for the most precise optimization.`,
    tokens: 534,
    complexity: 'High',
    successRate: '91%',
  },

  // ── WRITING ─────────────────────────────────────────────
  {
    id: 'blog-post',
    title: 'Technical Blog Post Writer',
    category: 'writing',
    model: 'claude',
    difficulty: 'beginner',
    tags: ['writing', 'blog', 'technical'],
    rating: 4.6,
    uses: '9.3k',
    prompt: `You are a technical writer who specializes in making complex topics accessible and engaging.

Write a blog post with these specifications:

**Topic:** [YOUR TOPIC]
**Target audience:** [e.g., junior developers, product managers]
**Tone:** Professional but conversational — like explaining to a smart friend
**Length:** 800–1,000 words
**Format:**
- Hook opening (1 paragraph)
- 3–4 main sections with H2 headers
- Real-world examples in each section
- Code snippets if relevant
- Actionable takeaway conclusion

Avoid: jargon without explanation, passive voice, generic advice, filler phrases like "In today's world..."`,
    improvement: `Add your personal angle: "Include a personal anecdote about [YOUR EXPERIENCE] in the opening to create authentic connection."`,
    tokens: 389,
    complexity: 'Medium',
    successRate: '93%',
  },
  {
    id: 'email-professional',
    title: 'Professional Email Crafter',
    category: 'email',
    model: 'chatgpt',
    difficulty: 'beginner',
    tags: ['email', 'professional', 'communication'],
    rating: 4.9,
    uses: '22.1k',
    prompt: `You are an expert business communicator. Write a professional email based on:

**Situation:** [DESCRIBE THE SITUATION]
**Recipient:** [Their role and relationship to you]
**Goal:** [What you want to achieve]
**Tone:** [Formal / Semi-formal / Friendly]
**Key points to include:**
- [POINT 1]
- [POINT 2]
- [POINT 3]

Requirements:
- Subject line that gets opened
- Under 200 words
- Clear call to action
- No corporate buzzwords`,
    improvement: `Include: "The recipient previously replied saying [THEIR PREVIOUS RESPONSE]. Account for this context in the tone."`,
    tokens: 284,
    complexity: 'Low',
    successRate: '97%',
  },

  // ── LEARNING ─────────────────────────────────────────────
  {
    id: 'concept-explainer',
    title: 'Concept Explainer (Any Level)',
    category: 'learning',
    model: 'gemini',
    difficulty: 'beginner',
    tags: ['learning', 'explanation', 'education'],
    rating: 4.8,
    uses: '18.9k',
    prompt: `Explain [CONCEPT] to me as if I am [TARGET LEVEL]:
- Complete beginner (no background)
- Junior developer (basic programming)
- Intermediate developer (2-3 years experience)
- Senior developer (5+ years)

For my level ([YOUR LEVEL]), provide:
1. **One-sentence definition** — the simplest possible summary
2. **Analogy** — compare it to something from everyday life
3. **How it works** — step-by-step, no assumptions
4. **Why it matters** — practical real-world impact
5. **Example** — concrete, runnable code or scenario
6. **Common misconceptions** — what most people get wrong
7. **Next steps** — what to learn after this`,
    improvement: `Add: "After the explanation, generate 3 quiz questions to test my understanding, with answers hidden in a spoiler format."`,
    tokens: 298,
    complexity: 'Low',
    successRate: '96%',
  },
  {
    id: 'study-plan',
    title: 'Personalized Study Plan Creator',
    category: 'learning',
    model: 'chatgpt',
    difficulty: 'intermediate',
    tags: ['learning', 'study plan', 'curriculum'],
    rating: 4.7,
    uses: '7.4k',
    prompt: `You are a curriculum designer and learning coach. Create a personalized study plan:

**Subject:** [WHAT I WANT TO LEARN]
**Current level:** [COMPLETE BEGINNER / SOME EXPERIENCE / INTERMEDIATE]
**Goal:** [WHAT I WANT TO ACHIEVE]
**Time available:** [X hours per week]
**Timeline:** [X weeks/months]
**Learning style:** [Visual / Reading / Projects / Videos]
**Resources I have access to:** [Books, online courses, etc.]

Create:
1. **Week-by-week curriculum** with specific topics
2. **Daily time breakdown** (e.g., 30 min theory, 30 min practice)
3. **Milestone checkpoints** — how I know I'm on track
4. **Project ideas** — 3 projects that build on each other
5. **Common roadblocks** — what most learners struggle with at each stage`,
    improvement: `Specify: "I learn best by building projects. Front-load the hands-on work and keep theory minimal."`,
    tokens: 421,
    complexity: 'Medium',
    successRate: '89%',
  },

  // ── RESUME ──────────────────────────────────────────────
  {
    id: 'resume-bullet',
    title: 'Resume Bullet Point Enhancer',
    category: 'resume',
    model: 'claude',
    difficulty: 'beginner',
    tags: ['resume', 'career', 'job search'],
    rating: 4.9,
    uses: '31.7k',
    prompt: `You are a professional resume writer and career coach with 10 years of experience.

Transform my weak resume bullet points into powerful, quantified achievement statements.

**My role:** [JOB TITLE]
**Industry:** [YOUR INDUSTRY]
**Company size:** [STARTUP / MID-SIZE / ENTERPRISE]

**Weak bullets to improve:**
- [BULLET 1]
- [BULLET 2]
- [BULLET 3]

For each bullet:
1. **Start with a strong action verb** (Led, Engineered, Reduced, Scaled...)
2. **Add quantification** — %, $, users, time saved (ask me if you don't know)
3. **Show impact** — what did the business gain?
4. **Keep under 2 lines**

If you need metrics I haven't provided, ask me specific questions.`,
    improvement: `Add: "Tailor these bullets for a [TARGET ROLE] position at a [TYPE OF COMPANY]. Match keywords from this job description: [PASTE JD]"`,
    tokens: 356,
    complexity: 'Low',
    successRate: '98%',
  },

  // ── RESEARCH ─────────────────────────────────────────────
  {
    id: 'research-synthesizer',
    title: 'Research Synthesizer',
    category: 'research',
    model: 'gemini',
    difficulty: 'intermediate',
    tags: ['research', 'analysis', 'synthesis'],
    rating: 4.6,
    uses: '5.8k',
    prompt: `You are a research analyst. Synthesize the following information into a structured research brief:

**Topic:** [RESEARCH TOPIC]
**Raw information / notes:**
---
[PASTE YOUR NOTES, ARTICLES, OR DATA HERE]
---

Produce a research brief with:
1. **Executive Summary** (3 sentences max)
2. **Key Findings** (bullet points, sorted by importance)
3. **Conflicting Evidence** (where sources disagree and why)
4. **Knowledge Gaps** (what's unknown or under-researched)
5. **Practical Implications** (what this means for decision-makers)
6. **Recommended Next Steps** (3 specific actions)

Use only the information I provided. If you're uncertain, say so.`,
    improvement: `Add your audience: "Write this brief for a [AUDIENCE, e.g., non-technical executive team] who needs to make a decision about [DECISION]."`,
    tokens: 478,
    complexity: 'High',
    successRate: '88%',
  },

  // ── OPTIMIZATION ─────────────────────────────────────────
  {
    id: 'prompt-improver',
    title: 'Prompt Optimizer',
    category: 'optimization',
    model: 'claude',
    difficulty: 'intermediate',
    tags: ['meta-prompt', 'optimization', 'prompt engineering'],
    rating: 4.9,
    uses: '14.3k',
    prompt: `You are an expert prompt engineer. Analyze and optimize my prompt:

**My original prompt:**
---
[PASTE YOUR PROMPT HERE]
---

**What I'm trying to achieve:** [DESCRIBE YOUR GOAL]
**Current problem:** [WHAT'S WRONG WITH CURRENT OUTPUTS]
**Model I'm using:** [GPT-4 / Claude / Gemini]

Provide:
1. **Diagnosis** — why my prompt is underperforming
2. **Optimized prompt** — full rewritten version
3. **What changed** — explain each improvement
4. **Variations to test** — 2 alternative versions
5. **Testing strategy** — how to evaluate which version is best`,
    improvement: `Include 3 example outputs from your current prompt so I can diagnose the specific failure patterns.`,
    tokens: 389,
    complexity: 'High',
    successRate: '95%',
  },
]

export const getExamplesByCategory = (categoryId) => {
  if (categoryId === 'all') return promptExamples
  return promptExamples.filter(e => e.category === categoryId || e.model === categoryId)
}

export const getExampleById = (id) => promptExamples.find(e => e.id === id)
