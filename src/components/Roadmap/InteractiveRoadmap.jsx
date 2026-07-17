import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiLock, FiCheckCircle, FiBookOpen, FiPlay, FiStar, FiFlag } from 'react-icons/fi'
import { useProgress } from '../../context/ProgressContext'
import { roadmapModules, getAllLessons } from '../../data/lessons/roadmap'
import styles from './InteractiveRoadmap.module.css'

export function InteractiveRoadmap() {
  const navigate = useNavigate()
  const { isLessonComplete, isLessonUnlocked, progress } = useProgress()
  const allLessons = getAllLessons()

  const [hoveredNode, setHoveredNode] = useState(null)
  const [zoomScale, setZoomScale] = useState(1)
  const [zoomCenter, setZoomCenter] = useState({ x: 500, y: 300 })

  // Define skill tree nodes (main chapters and individual lessons)
  const nodes = [
    // 0. Start Node
    {
      id: 'start',
      label: 'Start Journey',
      type: 'start',
      desc: 'Embark on your Prompt Engineering mastery path.',
      x: 60,
      y: 300,
      icon: <FiPlay />,
      unlocked: true,
      completed: true,
    },

    // 1. Foundations Module Lessons
    {
      id: 'foundations-01',
      label: '1. AI Basics',
      type: 'lesson',
      moduleId: 'foundations',
      desc: 'Tokenization, token IDs, and subword splitting.',
      x: 180,
      y: 160,
      icon: '🧠',
      unlocked: isLessonUnlocked('foundations-01', allLessons),
      completed: isLessonComplete('foundations-01'),
      route: '/prompt-engineering/foundations/foundations-01',
    },
    {
      id: 'foundations-02',
      label: '2. Concept Space',
      type: 'lesson',
      moduleId: 'foundations',
      desc: 'Vector embeddings and geometry of word meaning.',
      x: 210,
      y: 250,
      icon: '📐',
      unlocked: isLessonUnlocked('foundations-02', allLessons),
      completed: isLessonComplete('foundations-02'),
      route: '/prompt-engineering/foundations/foundations-02',
    },
    {
      id: 'foundations-03',
      label: '3. Attention Focus',
      type: 'lesson',
      moduleId: 'foundations',
      desc: 'How transformer attention weights token importance.',
      x: 210,
      y: 350,
      icon: '🔍',
      unlocked: isLessonUnlocked('foundations-03', allLessons),
      completed: isLessonComplete('foundations-03'),
      route: '/prompt-engineering/foundations/foundations-03',
    },
    {
      id: 'foundations-04',
      label: '4. Parameters & Sampling',
      type: 'lesson',
      moduleId: 'foundations',
      desc: 'Temperature, Top-P, and Top-K controls.',
      x: 180,
      y: 440,
      icon: '🎛️',
      unlocked: isLessonUnlocked('foundations-04', allLessons),
      completed: isLessonComplete('foundations-04'),
      route: '/prompt-engineering/foundations/foundations-04',
    },

    // 2. Vocabulary Glossary (Unlocked if Foundations-04 is completed)
    {
      id: 'vocabulary',
      label: 'Glossary',
      type: 'page',
      desc: 'Master 200+ essential prompt engineering terms.',
      x: 360,
      y: 300,
      icon: '📚',
      unlocked: isLessonComplete('foundations-04'),
      completed: progress.completedLessons.length >= 4,
      route: '/prompt-engineering/vocabulary',
    },

    // 3. Prompt Structures Lessons
    {
      id: 'structures-01',
      label: '5. Prompt Anatomy',
      type: 'lesson',
      moduleId: 'structures',
      desc: 'Anatomy of high-quality prompts: Roles, context, tasks.',
      x: 500,
      y: 180,
      icon: '🏗️',
      unlocked: isLessonUnlocked('structures-01', allLessons) && isLessonComplete('foundations-04'),
      completed: isLessonComplete('structures-01'),
      route: '/prompt-engineering/structures/structures-01',
    },
    {
      id: 'structures-02',
      label: '6. Zero/Few Shotting',
      type: 'lesson',
      moduleId: 'structures',
      desc: 'Zero-shot vs Few-shot prompts with clear visual contexts.',
      x: 530,
      y: 300,
      icon: '🎯',
      unlocked: isLessonUnlocked('structures-02', allLessons) && isLessonComplete('foundations-04'),
      completed: isLessonComplete('structures-02'),
      route: '/prompt-engineering/structures/structures-02',
    },
    {
      id: 'structures-03',
      label: '7. Chain of Thought',
      type: 'lesson',
      moduleId: 'structures',
      desc: 'Direct AI logic reasoning step-by-step.',
      x: 500,
      y: 420,
      icon: '🔗',
      unlocked: isLessonUnlocked('structures-03', allLessons) && isLessonComplete('foundations-04'),
      completed: isLessonComplete('structures-03'),
      route: '/prompt-engineering/structures/structures-03',
    },

    // 4. Advanced Prompting Lessons
    {
      id: 'advanced-01',
      label: '8. Roles & Personas',
      type: 'lesson',
      moduleId: 'advanced',
      desc: 'Deploy expert personas to steer formatting and tone.',
      x: 680,
      y: 160,
      icon: '🎭',
      unlocked: isLessonUnlocked('advanced-01', allLessons) && isLessonComplete('structures-03'),
      completed: isLessonComplete('advanced-01'),
      route: '/prompt-engineering/advanced/advanced-01',
    },
    {
      id: 'advanced-02',
      label: '9. Self-Correction',
      type: 'lesson',
      moduleId: 'advanced',
      desc: 'Audit patterns, verification prompts, and critique loops.',
      x: 710,
      y: 250,
      icon: '🔄',
      unlocked: isLessonUnlocked('advanced-02', allLessons) && isLessonComplete('structures-03'),
      completed: isLessonComplete('advanced-02'),
      route: '/prompt-engineering/advanced/advanced-02',
    },
    {
      id: 'advanced-03',
      label: '10. Prompt Chaining',
      type: 'lesson',
      moduleId: 'advanced',
      desc: 'Assemble pipelines where prompts consume previous JSON.',
      x: 710,
      y: 350,
      icon: '⛓️',
      unlocked: isLessonUnlocked('advanced-03', allLessons) && isLessonComplete('structures-03'),
      completed: isLessonComplete('advanced-03'),
      route: '/prompt-engineering/advanced/advanced-03',
    },
    {
      id: 'advanced-04',
      label: '11. AI Agents',
      type: 'lesson',
      moduleId: 'advanced',
      desc: 'ReAct loops, function calls, and multi-agent coordination.',
      x: 680,
      y: 440,
      icon: '🤖',
      unlocked: isLessonUnlocked('advanced-04', allLessons) && isLessonComplete('structures-03'),
      completed: isLessonComplete('advanced-04'),
      route: '/prompt-engineering/advanced/advanced-04',
    },

    // 5. Examples Library
    {
      id: 'examples',
      label: 'Examples Library',
      type: 'page',
      desc: '15+ categories of production prompts and code.',
      x: 840,
      y: 200,
      icon: '✨',
      unlocked: isLessonComplete('advanced-04'),
      completed: false,
      route: '/prompt-engineering/examples',
    },

    // 6. Animated Flows
    {
      id: 'flows',
      label: 'Animated Pipelines',
      type: 'page',
      desc: 'Dynamic animations showing prompt executions.',
      x: 840,
      y: 400,
      icon: '🔀',
      unlocked: isLessonComplete('advanced-04'),
      completed: false,
      route: '/prompt-engineering/flows',
    },

    // 7. Real World Cases
    {
      id: 'real-world',
      label: 'Case Studies',
      type: 'page',
      desc: 'Hands-on scenarios across 10 industry roles.',
      x: 940,
      y: 300,
      icon: '🌍',
      unlocked: isLessonComplete('advanced-04'),
      completed: false,
      route: '/prompt-engineering/real-world',
    },

    // 8. Exercises & Interviews (Final destination)
    {
      id: 'exercises',
      label: 'Final Arena',
      type: 'exercises',
      desc: 'Interactive exercises, projects, and interview prep.',
      x: 1040,
      y: 300,
      icon: <FiFlag />,
      unlocked: isLessonComplete('advanced-04'),
      completed: false,
      route: '/construction',
    },
  ]

  // Define paths connecting nodes
  const connections = [
    // Start -> Foundations lessons
    { from: 'start', to: 'foundations-01' },
    { from: 'start', to: 'foundations-02' },
    { from: 'start', to: 'foundations-03' },
    { from: 'start', to: 'foundations-04' },

    // Foundations lessons -> Glossary
    { from: 'foundations-01', to: 'vocabulary' },
    { from: 'foundations-02', to: 'vocabulary' },
    { from: 'foundations-03', to: 'vocabulary' },
    { from: 'foundations-04', to: 'vocabulary' },

    // Glossary -> Structures lessons
    { from: 'vocabulary', to: 'structures-01' },
    { from: 'vocabulary', to: 'structures-02' },
    { from: 'vocabulary', to: 'structures-03' },

    // Structures lessons -> Advanced lessons
    { from: 'structures-01', to: 'advanced-01' },
    { from: 'structures-02', to: 'advanced-02' },
    { from: 'structures-03', to: 'advanced-03' },
    { from: 'structures-03', to: 'advanced-04' },

    // Advanced lessons -> Examples & Flows
    { from: 'advanced-01', to: 'examples' },
    { from: 'advanced-02', to: 'examples' },
    { from: 'advanced-03', to: 'flows' },
    { from: 'advanced-04', to: 'flows' },

    // Examples & Flows -> Case Studies
    { from: 'examples', to: 'real-world' },
    { from: 'flows', to: 'real-world' },

    // Case Studies -> Final Arena
    { from: 'real-world', to: 'exercises' },
  ]

  const handleNodeClick = (node) => {
    if (!node.unlocked) return

    // Trigger brief zoom effect towards node coordinates
    setZoomScale(1.4)
    setZoomCenter({ x: node.x, y: node.y })

    setTimeout(() => {
      setZoomScale(1)
      if (node.route) {
        navigate(node.route)
      }
    }, 450)
  }

  // Helper to determine node progress status
  const getNodeStatus = (node) => {
    if (!node.unlocked) return 'locked'
    if (node.completed) return 'completed'
    // It's the current lesson if it's unlocked and not completed
    return 'current'
  }

  // Draw smooth cubic bezier paths between node coordinates
  const makeBezierCurve = (x1, y1, x2, y2) => {
    const midX = (x1 + x2) / 2
    return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`
  }

  const activeNodeData = hoveredNode ? nodes.find(n => n.id === hoveredNode) : null

  return (
    <div className={styles.roadmapContainer}>
      <div className={styles.svgWrapper}>
        <svg
          viewBox="0 0 1120 600"
          className={styles.roadmapSvg}
          style={{
            transform: `scale(${zoomScale})`,
            transformOrigin: `${zoomCenter.x}px ${zoomCenter.y}px`,
            transition: 'transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          <defs>
            <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            
            <linearGradient id="unlockedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--color-primary)" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>

            <linearGradient id="completedGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#059669" />
            </linearGradient>

            <linearGradient id="currentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F5B400" />
              <stop offset="100%" stopColor="#D97706" />
            </linearGradient>
          </defs>

          {/* Connection Lines (Curved Paths) */}
          <g>
            {connections.map((conn, idx) => {
              const fromNode = nodes.find(n => n.id === conn.from)
              const toNode = nodes.find(n => n.id === conn.to)
              if (!fromNode || !toNode) return null

              const status = getNodeStatus(toNode)
              let strokeColor = 'rgba(255, 255, 255, 0.08)'
              let glowEffect = false
              let isFlowing = false

              if (status === 'completed') {
                strokeColor = '#10B981'
                glowEffect = true
              } else if (status === 'current') {
                strokeColor = '#F5B400'
                glowEffect = true
                isFlowing = true
              } else if (fromNode.completed && toNode.unlocked) {
                strokeColor = 'var(--color-primary)'
                glowEffect = true
                isFlowing = true
              }

              const isHovered = hoveredNode === fromNode.id || hoveredNode === toNode.id
              const pathData = makeBezierCurve(fromNode.x, fromNode.y, toNode.x, toNode.y)

              return (
                <g key={idx}>
                  {/* Glow underlay */}
                  {glowEffect && (
                    <path
                      d={pathData}
                      fill="none"
                      stroke={strokeColor}
                      strokeWidth={isHovered ? 8 : 4}
                      opacity={isHovered ? 0.4 : 0.2}
                      filter="url(#neonGlow)"
                    />
                  )}
                  {/* Main path line */}
                  <path
                    d={pathData}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isHovered ? 3.5 : 2}
                    className={isFlowing ? styles.flowingLine : ''}
                    style={{
                      transition: 'stroke-width 0.3s, stroke 0.3s',
                    }}
                  />
                </g>
              )
            })}
          </g>

          {/* Interactive Nodes */}
          <g>
            {nodes.map((node) => {
              const status = getNodeStatus(node)
              const isHovered = hoveredNode === node.id

              let nodeClass = styles.nodeLocked
              let strokeColor = 'rgba(255, 255, 255, 0.15)'
              let pulseClass = ''

              if (status === 'completed') {
                nodeClass = styles.nodeCompleted
                strokeColor = '#10B981'
              } else if (status === 'current') {
                nodeClass = styles.nodeCurrent
                strokeColor = '#F5B400'
                pulseClass = styles.pulseRing
              } else if (node.unlocked) {
                nodeClass = styles.nodeUnlocked
                strokeColor = 'var(--color-primary)'
              }

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  className={`${styles.nodeGroup} ${nodeClass} ${isHovered ? styles.nodeHovered : ''}`}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                  onClick={() => handleNodeClick(node)}
                >
                  {/* Pulsing Gold Glow for Current Node */}
                  {status === 'current' && (
                    <circle
                      r="28"
                      fill="none"
                      stroke="#F5B400"
                      strokeWidth="2"
                      className={pulseClass}
                    />
                  )}

                  {/* Outer circle frame */}
                  <circle
                    r={isHovered ? 25 : 21}
                    fill="var(--color-surface)"
                    stroke={strokeColor}
                    strokeWidth={isHovered ? 3 : 2}
                    filter={isHovered || status === 'current' ? 'url(#neonGlow)' : ''}
                    className={styles.nodeCircle}
                  />

                  {/* Node Icon */}
                  <g className={styles.nodeIconWrapper}>
                    {status === 'completed' ? (
                      <FiCheckCircle className={styles.iconCompleted} size={isHovered ? 20 : 16} />
                    ) : status === 'locked' ? (
                      <FiLock className={styles.iconLocked} size={isHovered ? 16 : 14} />
                    ) : typeof node.icon === 'string' ? (
                      <text
                        textAnchor="middle"
                        y="5"
                        fontSize={isHovered ? '18px' : '15px'}
                        className={styles.emojiText}
                      >
                        {node.icon}
                      </text>
                    ) : (
                      <g className={styles.iconGeneric}>
                        {node.icon}
                      </g>
                    )}
                  </g>

                  {/* Floating Title (Only shown below node) */}
                  <text
                    textAnchor="middle"
                    y="38"
                    className={styles.nodeLabelText}
                    style={{
                      fill: status === 'locked' ? 'var(--color-text-faint)' : 'var(--color-text)',
                      fontWeight: status === 'current' ? 'bold' : 'normal',
                    }}
                  >
                    {node.label}
                  </text>
                </g>
              )
            })}
          </g>
        </svg>
      </div>

      {/* Floating Description Details Tooltip Card */}
      <div
        className={`${styles.detailsCard} ${activeNodeData ? styles.detailsCardActive : ''}`}
      >
        {activeNodeData && (
          <>
            <div className={styles.cardHeader}>
              <span className={styles.cardTypeBadge}>
                {activeNodeData.type.toUpperCase()}
              </span>
              <span className={styles.cardStatusBadge} data-status={getNodeStatus(activeNodeData)}>
                {getNodeStatus(activeNodeData).toUpperCase()}
              </span>
            </div>
            <h3 className={styles.cardTitle}>{activeNodeData.label.replace(/^\d+\.\s*/, '')}</h3>
            <p className={styles.cardDesc}>{activeNodeData.desc}</p>
            {activeNodeData.unlocked ? (
              <div className={styles.cardFooter}>
                <span className={styles.clickActionText}>
                  {getNodeStatus(activeNodeData) === 'completed' ? 'Click to Replay Lesson' : 'Click to Enter Arena'}
                </span>
                <FiBookOpen size={14} />
              </div>
            ) : (
              <div className={styles.cardFooterLocked}>
                <FiLock size={14} />
                <span>Locked. Complete previous modules to unlock.</span>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}
export default InteractiveRoadmap;
