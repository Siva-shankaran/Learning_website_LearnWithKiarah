import React, { useEffect, useRef, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import {
  FiArrowRight, FiMap, FiZap, FiBook, FiPlay, FiUsers,
  FiStar, FiCheckCircle, FiCode, FiCpu, FiTrendingUp,
  FiSearch, FiChevronRight, FiAward, FiGlobe, FiShield,
  FiTerminal, FiLayers, FiTarget, FiMail, FiSend
} from 'react-icons/fi'
import { HeroIllustration } from '../svg/HeroIllustration'
import { BearMascot } from '../svg/BearMascot'
import { BearConstruction } from '../svg/BearConstruction'
import styles from './HomePage.module.css'

/* ─────────────────────────────────────────────
   Animation Variants
───────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
}
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } }
}
const stagger = {
  visible: { transition: { staggerChildren: 0.1 } }
}
const staggerFast = {
  visible: { transition: { staggerChildren: 0.06 } }
}
const slideLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
}
const slideRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
}
const scaleIn = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
}

/* ─────────────────────────────────────────────
   Animated Counter Hook
───────────────────────────────────────────── */
function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime = null
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(ease * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

/* ─────────────────────────────────────────────
   Stat Counter Card
───────────────────────────────────────────── */
function StatCard({ icon: Icon, value, suffix, label, color, delay }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const count = useCounter(value, 1800, inView)

  return (
    <motion.div
      ref={ref}
      variants={scaleIn}
      className={styles.statCard}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <div className={styles.statIcon} style={{ '--stat-color': color }}>
        <Icon size={22} />
      </div>
      <div className={styles.statNumber}>
        {count}{suffix}
      </div>
      <div className={styles.statLabel}>{label}</div>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Chapter Card
───────────────────────────────────────────── */
function ChapterCard({ icon, title, subtitle, lessons, color, to, delay, locked }) {
  return (
    <motion.div variants={fadeUp} whileHover={{ y: -6, transition: { duration: 0.25 } }}>
      <Link to={locked ? '/construction' : to} className={styles.chapterCard} style={{ '--chapter-color': color }}>
        <div className={styles.chapterCardInner}>
          <div className={styles.chapterIcon}>{icon}</div>
          <div className={styles.chapterInfo}>
            <div className={styles.chapterTitle}>{title}</div>
            <div className={styles.chapterSubtitle}>{subtitle}</div>
          </div>
          {locked
            ? <span className={styles.chapterLocked}>Soon</span>
            : <FiChevronRight className={styles.chapterArrow} />
          }
        </div>
        <div className={styles.chapterProgress}>
          <div className={styles.chapterLessons}>{lessons} lessons</div>
          <div className={styles.chapterBar}>
            <div className={styles.chapterBarFill} style={{ width: locked ? '0%' : '0%' }} />
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Flow Node Component
───────────────────────────────────────────── */
function FlowNode({ label, sublabel, color, index, active, onClick }) {
  return (
    <motion.button
      className={`${styles.flowNode} ${active ? styles.flowNodeActive : ''}`}
      style={{ '--node-color': color }}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
    >
      <div className={styles.flowNodeDot} />
      <div className={styles.flowNodeLabel}>{label}</div>
      <div className={styles.flowNodeSublabel}>{sublabel}</div>
    </motion.button>
  )
}

/* ─────────────────────────────────────────────
   Vocab Chip
───────────────────────────────────────────── */
function VocabChip({ word, difficulty }) {
  const colors = { beginner: '#10B981', intermediate: '#F59E0B', advanced: '#EF4444' }
  return (
    <motion.span
      className={styles.vocabChip}
      style={{ '--chip-color': colors[difficulty] || '#F5B400' }}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.96 }}
      layout
    >
      {word}
    </motion.span>
  )
}

/* ─────────────────────────────────────────────
   Use Case Card
───────────────────────────────────────────── */
function UseCaseCard({ icon, title, role, description, example, color }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      className={styles.useCaseWrapper}
      variants={scaleIn}
      onClick={() => setFlipped(f => !f)}
      whileHover={{ y: -4 }}
      style={{ '--use-color': color }}
    >
      <AnimatePresence mode="wait">
        {!flipped ? (
          <motion.div
            key="front"
            className={styles.useCaseCard}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className={styles.useCaseIcon}>{icon}</div>
            <div className={styles.useCaseTitle}>{title}</div>
            <div className={styles.useCaseRole}>{role}</div>
            <div className={styles.useCaseHint}>Tap to see example →</div>
          </motion.div>
        ) : (
          <motion.div
            key="back"
            className={`${styles.useCaseCard} ${styles.useCaseCardBack}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className={styles.useCaseExample}>
              <div className={styles.useCaseExampleLabel}>Prompt Example</div>
              <p>{example}</p>
            </div>
            <div className={styles.useCaseHint}>↩ Tap to go back</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─────────────────────────────────────────────
   Contribution Graph
───────────────────────────────────────────── */
function ContributionGraph() {
  const weeks = 12
  const days = 7
  const data = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: days }, (_, d) => {
      const seed = (w * 7 + d) * 13
      const val = seed % 5
      return val
    })
  )
  const intensities = ['rgba(245,180,0,0.06)', 'rgba(245,180,0,0.2)', 'rgba(245,180,0,0.4)', 'rgba(245,180,0,0.7)', 'rgba(245,180,0,0.95)']

  return (
    <div className={styles.contribGraph}>
      {data.map((week, wi) => (
        <div key={wi} className={styles.contribWeek}>
          {week.map((val, di) => (
            <motion.div
              key={di}
              className={styles.contribCell}
              style={{ background: intensities[val] }}
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: (wi * 7 + di) * 0.003, duration: 0.3 }}
              title={`${val > 0 ? val : 0} lessons completed`}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────
   Animated Particles Background
───────────────────────────────────────────── */
function ParticleField() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 8 + 4,
    delay: Math.random() * 4
  }))

  return (
    <div className={styles.particleField} aria-hidden="true">
      {particles.map(p => (
        <motion.div
          key={p.id}
          className={styles.particle}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0, 0.6, 0],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  )
}

/* ─────────────────────────────────────────────
   Mesh Background
───────────────────────────────────────────── */
function MeshBackground() {
  return (
    <div className={styles.meshBg} aria-hidden="true">
      <div className={styles.meshOrb1} />
      <div className={styles.meshOrb2} />
      <div className={styles.meshOrb3} />
      <div className={styles.meshGrid} />
    </div>
  )
}

/* ─────────────────────────────────────────────
   MAIN HOMEPAGE
───────────────────────────────────────────── */
export function HomePage() {
  const [activeFlowNode, setActiveFlowNode] = useState(0)
  const [vocabSearch, setVocabSearch] = useState('')
  const [email, setEmail] = useState('')
  const heroRef = useRef(null)

  /* ── Scroll parallax for hero orbs ── */
  const { scrollY } = useScroll()
  const orb1Y = useTransform(scrollY, [0, 400], [0, -60])
  const orb2Y = useTransform(scrollY, [0, 400], [0, -40])

  /* ── Auto-cycle flow nodes ── */
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFlowNode(n => (n + 1) % 6)
    }, 2000)
    return () => clearInterval(interval)
  }, [])

  /* ── Data ── */
  const stats = [
    { icon: FiBook, value: 24, suffix: '+', label: 'Lessons', color: '#F5B400' },
    { icon: FiCode, value: 200, suffix: '+', label: 'Vocabulary Terms', color: '#6366F1' },
    { icon: FiLayers, value: 48, suffix: '+', label: 'Prompt Examples', color: '#10B981' },
    { icon: FiPlay, value: 12, suffix: '', label: 'Flow Diagrams', color: '#EC4899' }
  ]

  const chapters = [
    { icon: '⚡', title: 'Foundations & Tokenization', subtitle: 'How LLMs process and read text tokens', lessons: 4, color: '#F5B400', to: '/prompt-engineering/foundations/foundations-01' },
    { icon: '🧠', title: 'Prompt Anatomy', subtitle: 'System roles, context, constraints & output formatting', lessons: 5, color: '#6366F1', to: '/construction', locked: true },
    { icon: '🎯', title: 'Prompt Patterns', subtitle: 'Chain-of-thought, few-shot, zero-shot & RAG', lessons: 6, color: '#10B981', to: '/construction', locked: true },
    { icon: '🔧', title: 'Advanced Engineering', subtitle: 'Multi-agent systems, tool calling & pipelines', lessons: 5, color: '#EC4899', to: '/construction', locked: true },
    { icon: '🚀', title: 'Real-World Deployment', subtitle: 'Production-grade systems and safety guidelines', lessons: 4, color: '#06B6D4', to: '/construction', locked: true },
  ]

  const flowNodes = [
    { label: 'User Prompt', sublabel: 'Raw natural language', color: '#F5B400' },
    { label: 'System Role', sublabel: 'Persona injection', color: '#F59E0B' },
    { label: 'Context Window', sublabel: 'Background data', color: '#EC4899' },
    { label: 'Tokenizer', sublabel: 'Text → Integer IDs', color: '#8B5CF6' },
    { label: 'LLM Inference', sublabel: 'Transformer forward pass', color: '#6366F1' },
    { label: 'Structured Output', sublabel: 'Formatted response', color: '#10B981' }
  ]

  const flowNodeDescriptions = [
    'The starting point. A well-engineered user prompt includes intent, persona triggers, and output format specifications. Vague inputs produce vague outputs.',
    'The system message defines the model\'s personality, expertise level, and behavioral rules. It runs before your prompt and shapes every single response.',
    'Background documents, previous conversations, retrieved data, and current date/time injected into the context window to ground the model in facts.',
    'The tokenizer converts your text into sub-word integer IDs. Understanding tokenization explains why typos, rare words, and spacing affect quality.',
    'The transformer processes your token sequence through attention layers, updating each token\'s meaning relative to all others before predicting the next token.',
    'The model returns text in your specified format — JSON, Markdown, bullet list, SQL, or prose — exactly as defined in your prompt constraints.'
  ]

  const vocabWords = [
    { word: 'Temperature', difficulty: 'beginner' },
    { word: 'Token', difficulty: 'beginner' },
    { word: 'Context Window', difficulty: 'beginner' },
    { word: 'System Prompt', difficulty: 'beginner' },
    { word: 'Few-Shot', difficulty: 'intermediate' },
    { word: 'Chain-of-Thought', difficulty: 'intermediate' },
    { word: 'RAG', difficulty: 'intermediate' },
    { word: 'Top-P Sampling', difficulty: 'intermediate' },
    { word: 'Attention Mask', difficulty: 'advanced' },
    { word: 'Softmax', difficulty: 'advanced' },
    { word: 'Embedding Vector', difficulty: 'advanced' },
    { word: 'Fine-tuning', difficulty: 'intermediate' },
    { word: 'Hallucination', difficulty: 'beginner' },
    { word: 'Self-Attention', difficulty: 'advanced' },
    { word: 'Perplexity', difficulty: 'advanced' },
    { word: 'RLHF', difficulty: 'advanced' },
    { word: 'Logprobs', difficulty: 'advanced' },
    { word: 'Delimiter', difficulty: 'beginner' },
    { word: 'Zero-Shot', difficulty: 'intermediate' },
    { word: 'Prompt Injection', difficulty: 'intermediate' }
  ]

  const useCases = [
    {
      icon: '💻',
      title: 'Developer',
      role: 'Software Engineer',
      color: '#6366F1',
      description: 'Generate production code with exact specifications',
      example: 'Act as a Senior TypeScript engineer. Refactor this async function to use proper error handling and add JSDoc comments. Return ONLY the code block.'
    },
    {
      icon: '🎓',
      title: 'Teacher',
      role: 'Educator',
      color: '#10B981',
      description: 'Create engaging lesson plans and assessments',
      example: 'You are an experienced 8th-grade science teacher. Create a 3-question multiple-choice quiz on photosynthesis. Format as JSON with question, options[], and correct keys.'
    },
    {
      icon: '⚕️',
      title: 'Doctor',
      role: 'Healthcare',
      color: '#EF4444',
      description: 'Draft patient summaries with clinical precision',
      example: 'Summarize the following lab results into plain language a patient can understand. Avoid medical jargon. Flag any values outside normal range with [ALERT].'
    },
    {
      icon: '🎨',
      title: 'Designer',
      role: 'UX / Product',
      color: '#EC4899',
      description: 'Generate UX copy and design system docs',
      example: 'Act as a senior UX writer. Write 5 micro-copy variants for an empty state screen in a project management app. Tone: professional yet warm. Max 12 words each.'
    },
    {
      icon: '📚',
      title: 'Student',
      role: 'Learner',
      color: '#F5B400',
      description: 'Master complex topics through structured explanations',
      example: 'Explain backpropagation to me as if I understand calculus but have never seen neural networks. Use a concrete 2-layer network example with actual numbers.'
    },
    {
      icon: '🏢',
      title: 'Recruiter',
      role: 'Talent Acquisition',
      color: '#06B6D4',
      description: 'Craft compelling job descriptions and screen candidates',
      example: 'You are a senior technical recruiter. Score this resume for a React role 1-10 on: technical skills, project quality, communication, and growth trajectory. Justify each score.'
    }
  ]

  const filteredVocab = vocabWords.filter(w =>
    w.word.toLowerCase().includes(vocabSearch.toLowerCase())
  )

  return (
    <div className={styles.page}>

      {/* ╔═══════════════════════════════════════════════╗
          ║  SECTION 1: HERO                              ║
          ╚═══════════════════════════════════════════════╝ */}
      <section className={styles.hero} ref={heroRef}>
        <MeshBackground />
        <ParticleField />

        <div className={styles.heroInner}>
          {/* ── Left: Text content ── */}
          <motion.div
            className={styles.heroText}
            variants={stagger}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={fadeUp} className={styles.heroBadge}>
              <span className={styles.heroBadgeDot} />
              <span>Prompt Engineering Mastery Platform</span>
            </motion.div>

            <motion.h1 variants={fadeUp} className={styles.heroTitle}>
              Learn to engineer<br />
              <span className={styles.heroTitleGrad}>AI prompts</span><br />
              that actually work
            </motion.h1>

            <motion.p variants={fadeUp} className={styles.heroSub}>
              From tokenization fundamentals to production-grade multi-agent pipelines.
              Visual lessons, interactive diagrams, and real-world templates — no fluff.
            </motion.p>

            <motion.div variants={fadeUp} className={styles.heroActions}>
              <Link to="/prompt-engineering/foundations/foundations-01" className={styles.heroCta}>
                Start Learning Free
                <FiArrowRight />
              </Link>
              <Link to="/prompt-engineering" className={styles.heroCtaSecondary}>
                <FiMap size={16} />
                View Roadmap
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className={styles.heroTrust}>
              <div className={styles.heroTrustItem}>
                <FiCheckCircle size={14} />
                <span>No account required</span>
              </div>
              <div className={styles.heroTrustItem}>
                <FiCheckCircle size={14} />
                <span>Free forever</span>
              </div>
              <div className={styles.heroTrustItem}>
                <FiCheckCircle size={14} />
                <span>Mobile-friendly</span>
              </div>
            </motion.div>
          </motion.div>

          {/* ── Right: Hero Illustration ── */}
          <motion.div
            className={styles.heroVisual}
            variants={slideRight}
            initial="hidden"
            animate="visible"
          >
            <div className={styles.heroIllustrationWrap}>
              <HeroIllustration />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className={styles.scrollIndicator}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className={styles.scrollDot} />
        </motion.div>
      </section>

      {/* ╔═══════════════════════════════════════════════╗
          ║  SECTION 2: STATS                             ║
          ╚═══════════════════════════════════════════════╝ */}
      <section className={styles.statsSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.statsGrid}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {stats.map((s, i) => (
              <StatCard key={i} {...s} delay={i * 0.1} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════╗
          ║  SECTION 3: LEARNING ROADMAP                  ║
          ╚═══════════════════════════════════════════════╝ */}
      <section className={styles.section}>
        <div className={styles.container}>
          <motion.div
            className={styles.sectionHeader}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.div variants={fadeUp} className={styles.sectionBadge}>
              <FiMap size={13} /> Structured Curriculum
            </motion.div>
            <motion.h2 variants={fadeUp} className={styles.sectionTitle}>
              A clear path from zero<br />to production-ready
            </motion.h2>
            <motion.p variants={fadeUp} className={styles.sectionSub}>
              Each chapter unlocks sequentially. No guessing what to learn next.
            </motion.p>
          </motion.div>

          <motion.div
            className={styles.chaptersGrid}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {chapters.map((ch, i) => (
              <ChapterCard key={i} {...ch} />
            ))}
          </motion.div>

          <motion.div
            className={styles.sectionCta}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link to="/prompt-engineering" className={styles.outlineCta}>
              See full roadmap <FiArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════╗
          ║  SECTION 4: PROMPT FLOW DIAGRAM               ║
          ╚═══════════════════════════════════════════════╝ */}
      <section className={styles.flowSection}>
        <div className={styles.container}>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.div variants={fadeUp} className={styles.sectionBadge}>
              <FiCpu size={13} /> Interactive Pipeline
            </motion.div>
            <motion.h2 variants={fadeUp} className={styles.sectionTitle}>
              See inside a prompt pipeline
            </motion.h2>
            <motion.p variants={fadeUp} className={styles.sectionSub}>
              Click each node to understand what happens at every stage of LLM inference.
            </motion.p>
          </motion.div>

          <div className={styles.flowDiagram}>
            {/* Nodes row */}
            <div className={styles.flowNodesRow}>
              {flowNodes.map((node, i) => (
                <React.Fragment key={i}>
                  <FlowNode
                    {...node}
                    index={i}
                    active={activeFlowNode === i}
                    onClick={() => setActiveFlowNode(i)}
                  />
                  {i < flowNodes.length - 1 && (
                    <motion.div
                      className={`${styles.flowConnector} ${activeFlowNode > i ? styles.flowConnectorActive : ''}`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.15 + 0.3, duration: 0.4 }}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Description panel */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFlowNode}
                className={styles.flowDescription}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <div className={styles.flowDescIcon} style={{ color: flowNodes[activeFlowNode].color }}>
                  <div className={styles.flowDescDot} style={{ background: flowNodes[activeFlowNode].color }} />
                  <span>{flowNodes[activeFlowNode].label}</span>
                </div>
                <p className={styles.flowDescText}>{flowNodeDescriptions[activeFlowNode]}</p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════╗
          ║  SECTION 5: VOCABULARY PREVIEW                ║
          ╚═══════════════════════════════════════════════╝ */}
      <section className={styles.section}>
        <div className={styles.container}>
          <motion.div
            className={styles.vocabSection}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className={styles.vocabLeft}>
              <motion.div variants={fadeUp} className={styles.sectionBadge}>
                <FiBook size={13} /> Glossary
              </motion.div>
              <motion.h2 variants={fadeUp} className={styles.sectionTitle}>
                200+ terms,<br />zero confusion
              </motion.h2>
              <motion.p variants={fadeUp} className={styles.sectionSub}>
                Every AI concept explained clearly, with difficulty levels, real examples, and related terms.
              </motion.p>
              <motion.div variants={fadeUp} className={styles.vocabSearchWrap}>
                <div className={styles.vocabSearch}>
                  <FiSearch size={15} className={styles.vocabSearchIcon} />
                  <input
                    type="text"
                    placeholder="Search vocabulary..."
                    value={vocabSearch}
                    onChange={e => setVocabSearch(e.target.value)}
                    className={styles.vocabSearchInput}
                  />
                </div>
              </motion.div>
              <motion.div variants={fadeUp}>
                <Link to="/prompt-engineering/vocabulary" className={styles.outlineCta}>
                  Browse all terms <FiArrowRight size={15} />
                </Link>
              </motion.div>
            </div>

            <motion.div
              className={styles.vocabRight}
              variants={stagger}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <AnimatePresence>
                <motion.div className={styles.vocabCloud} layout>
                  {filteredVocab.map((w, i) => (
                    <VocabChip key={w.word} {...w} />
                  ))}
                  {filteredVocab.length === 0 && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={styles.vocabEmpty}
                    >
                      No matching terms
                    </motion.p>
                  )}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════╗
          ║  SECTION 6: USE CASES                         ║
          ╚═══════════════════════════════════════════════╝ */}
      <section className={styles.section}>
        <div className={styles.container}>
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.div variants={fadeUp} className={styles.sectionBadge}>
              <FiUsers size={13} /> Real-World Cases
            </motion.div>
            <motion.h2 variants={fadeUp} className={styles.sectionTitle}>
              Built for every professional
            </motion.h2>
            <motion.p variants={fadeUp} className={styles.sectionSub}>
              Tap any card to see a real prompt template used by that role.
            </motion.p>
          </motion.div>

          <motion.div
            className={styles.useCasesGrid}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            {useCases.map((uc, i) => (
              <UseCaseCard key={i} {...uc} />
            ))}
          </motion.div>

          <motion.div
            className={styles.sectionCta}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Link to="/prompt-engineering/real-world" className={styles.outlineCta}>
              See all case studies <FiArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════╗
          ║  SECTION 7: DAILY PROGRESS (CONTRIBUTION)    ║
          ╚═══════════════════════════════════════════════╝ */}
      <section className={styles.progressSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.progressInner}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className={styles.progressText}>
              <motion.div variants={fadeUp} className={styles.sectionBadge}>
                <FiTrendingUp size={13} /> Daily Streak
              </motion.div>
              <motion.h2 variants={fadeUp} className={styles.sectionTitle}>
                Track your learning<br />momentum
              </motion.h2>
              <motion.p variants={fadeUp} className={styles.sectionSub}>
                Consistency builds mastery. Your progress is saved locally so you never lose your streak.
              </motion.p>
              <motion.div variants={fadeUp} className={styles.progressStats}>
                <div className={styles.progressStat}>
                  <span className={styles.progressStatNum}>0</span>
                  <span className={styles.progressStatLabel}>Day streak</span>
                </div>
                <div className={styles.progressStat}>
                  <span className={styles.progressStatNum}>0</span>
                  <span className={styles.progressStatLabel}>Lessons done</span>
                </div>
                <div className={styles.progressStat}>
                  <span className={styles.progressStatNum}>0%</span>
                  <span className={styles.progressStatLabel}>Complete</span>
                </div>
              </motion.div>
              <motion.div variants={fadeUp}>
                <Link to="/prompt-engineering/foundations/foundations-01" className={styles.heroCta} style={{ display: 'inline-flex', marginTop: '1.5rem' }}>
                  Start your first lesson <FiArrowRight />
                </Link>
              </motion.div>
            </div>
            <motion.div variants={slideRight} className={styles.progressGraph}>
              <div className={styles.contribHeader}>
                <span>Contribution Graph</span>
                <div className={styles.contribLegend}>
                  <span>Less</span>
                  {['rgba(245,180,0,0.06)', 'rgba(245,180,0,0.2)', 'rgba(245,180,0,0.4)', 'rgba(245,180,0,0.7)', 'rgba(245,180,0,0.95)'].map((c, i) => (
                    <div key={i} className={styles.contribLegendCell} style={{ background: c }} />
                  ))}
                  <span>More</span>
                </div>
              </div>
              <ContributionGraph />
              <div className={styles.contribDays}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════╗
          ║  SECTION 8: CONSTRUCTION — Bear Building      ║
          ╚═══════════════════════════════════════════════╝ */}
      <section className={styles.constructionSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.constructionInner}
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <motion.div variants={slideLeft} className={styles.constructionVisual}>
              <BearConstruction size={220} />
            </motion.div>
            <div className={styles.constructionText}>
              <motion.div variants={fadeUp} className={styles.sectionBadge}>
                <FiLayers size={13} /> Coming Soon
              </motion.div>
              <motion.h2 variants={fadeUp} className={styles.sectionTitle}>
                More chapters<br />under construction
              </motion.h2>
              <motion.p variants={fadeUp} className={styles.sectionSub}>
                Kiarah is busy building more knowledge modules. Advanced prompt patterns, chain-of-thought reasoning, RAG pipelines, and multi-agent orchestration are on the way.
              </motion.p>
              <motion.div variants={fadeUp} className={styles.constructionModules}>
                {['Prompt Patterns', 'Chain-of-Thought', 'RAG Pipelines', 'Agent Orchestration', 'Safety & Alignment', 'LLM Evaluation'].map((m, i) => (
                  <div key={i} className={styles.constructionModule}>
                    <div className={styles.constructionModuleDot} />
                    <span>{m}</span>
                    <span className={styles.constructionModuleTag}>Soon</span>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════╗
          ║  SECTION 9: FINAL CTA                         ║
          ╚═══════════════════════════════════════════════╝ */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <motion.div
            className={styles.ctaCard}
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
          >
            <div className={styles.ctaGlow} />
            <div className={styles.ctaContent}>
              <div className={styles.ctaBear}>
                <BearMascot size={56} />
              </div>
              <h2 className={styles.ctaTitle}>
                Ready to master prompt engineering?
              </h2>
              <p className={styles.ctaDesc}>
                Join thousands of developers, educators, and professionals learning to write prompts that consistently produce professional-grade results.
              </p>
              <div className={styles.ctaActions}>
                <Link to="/prompt-engineering/foundations/foundations-01" className={styles.heroCta}>
                  Begin Chapter 1 Free <FiArrowRight />
                </Link>
                <Link to="/prompt-engineering/vocabulary" className={styles.heroCtaSecondary}>
                  <FiBook size={16} />
                  Browse Vocabulary
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ╔═══════════════════════════════════════════════╗
          ║  FOOTER                                       ║
          ╚═══════════════════════════════════════════════╝ */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            {/* Brand */}
            <div className={styles.footerBrand}>
              <div className={styles.footerLogo}>
                <BearMascot size={36} />
                <span>LearnWith<strong>Kiarah</strong></span>
              </div>
              <p className={styles.footerTagline}>
                A premium prompt engineering platform built for the AI era.
              </p>
              <div className={styles.footerNewsletter}>
                <div className={styles.footerNewsletterInput}>
                  <FiMail size={15} />
                  <input
                    type="email"
                    placeholder="Get notified when new chapters drop"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                  />
                  <button onClick={() => setEmail('')} aria-label="Subscribe">
                    <FiSend size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* Links */}
            <div className={styles.footerLinks}>
              <div className={styles.footerLinkGroup}>
                <div className={styles.footerLinkGroupTitle}>Course</div>
                <Link to="/prompt-engineering" className={styles.footerLink}>Roadmap</Link>
                <Link to="/prompt-engineering/foundations/foundations-01" className={styles.footerLink}>Foundations</Link>
                <Link to="/prompt-engineering/vocabulary" className={styles.footerLink}>Vocabulary</Link>
                <Link to="/prompt-engineering/examples" className={styles.footerLink}>Examples</Link>
              </div>
              <div className={styles.footerLinkGroup}>
                <div className={styles.footerLinkGroupTitle}>Features</div>
                <Link to="/prompt-engineering/flows" className={styles.footerLink}>Prompt Flows</Link>
                <Link to="/prompt-engineering/real-world" className={styles.footerLink}>Case Studies</Link>
                <Link to="/construction" className={styles.footerLink}>Coming Soon</Link>
              </div>
            </div>
          </div>

          <div className={styles.footerBottom}>
            <span>© 2025 LearnWithKiarah. Built with 🍯 and React.</span>
            <span>Free forever. No data collected.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
export default HomePage
