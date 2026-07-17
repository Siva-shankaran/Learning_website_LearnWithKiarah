import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiCheckCircle, FiChevronRight, FiChevronLeft, FiLayers, FiAlertCircle, FiCheck, FiX } from 'react-icons/fi'
import { useProgress } from '../context/ProgressContext'
import { allFoundationsLessons } from '../data/lessons/foundations'
import { allStructuresLessons } from '../data/lessons/structures'
import { allAdvancedLessons } from '../data/lessons/advanced'
import { getAllLessons } from '../data/lessons/roadmap'
import { ContentBlock } from '../components/Course/ContentBlock'
import { QuizBlock } from '../components/Course/QuizBlock'
import { VisualIllustrations } from '../components/Course/VisualIllustrations'
import { InteractivePlayground } from '../components/Course/InteractivePlayground'
import { Button } from '../components/Button/Button'
import styles from './FoundationsPage.module.css'

export function FoundationsPage() {
  const { moduleId, lessonId } = useParams()
  const navigate = useNavigate()
  const { completeLesson, isLessonComplete, isLessonUnlocked } = useProgress()

  const allLessons = getAllLessons()
  const allLessonsData = [
    ...(allFoundationsLessons || []),
    ...(allStructuresLessons || []),
    ...(allAdvancedLessons || [])
  ]

  const lessonData = allLessonsData.find(l => l.id === lessonId) || allFoundationsLessons[0]
  const completed = isLessonComplete(lessonData.id)

  // Example tabs switcher state
  const [activeTab, setActiveTab] = useState('easy')

  useEffect(() => {
    // Reset to first tab when lesson changes
    setActiveTab('easy')
    window.scrollTo(0, 0)
  }, [lessonId])

  const handleComplete = () => {
    completeLesson(lessonData.id)
    
    // Auto-navigate to next unlocked lesson in any module
    const currentIndex = allLessons.findIndex(l => l.id === lessonData.id)
    if (currentIndex !== -1 && currentIndex < allLessons.length - 1) {
      const nextLesson = allLessons[currentIndex + 1]
      // Determine module route prefix
      const nextModuleId = nextLesson.id.split('-')[0]
      // Redirect to next module or page
      if (nextLesson.route) {
        navigate(nextLesson.route)
      } else {
        navigate(`/prompt-engineering/${nextModuleId}/${nextLesson.id}`)
      }
    } else {
      navigate('/prompt-engineering')
    }
  }

  // Define tab headers
  const tabs = [
    { id: 'easy', label: 'Easy Example' },
    { id: 'medium', label: 'Medium Example' },
    { id: 'advanced', label: 'Advanced Example' },
    { id: 'industry', label: 'Real Industry' },
    { id: 'comparison', label: 'Comparison' },
    { id: 'interview', label: 'Interview Prep' }
  ]

  const activeTabData = lessonData.examples ? lessonData.examples[activeTab] : null

  return (
    <div className={styles.lessonWrapper}>
      {/* Visual-First Header */}
      <header className={styles.header}>
        <h1 className={styles.title}>{lessonData.title}</h1>
        <p className={styles.subtitle}>{lessonData.subtitle}</p>
        <div className={styles.meta}>
          <span className={styles.metaItem}>⏱️ {lessonData.duration}</span>
          <span className={styles.metaItem}>🏷️ {lessonData.difficulty}</span>
        </div>
      </header>

      {/* 1. VISUAL-FIRST: Animated SVG Illustration */}
      <section className={styles.visualSection}>
        <div className={styles.sectionHeader}>
          <FiLayers className={styles.sectionIcon} />
          <h3>1. Animated Visual Paradigm</h3>
        </div>
        <VisualIllustrations lessonId={lessonData.id} />
      </section>

      {/* 2. Content Blocks (Intro & Core Explanations) */}
      <section className={styles.explanationSection}>
        <div className={styles.content}>
          {lessonData.sections && lessonData.sections.map((section, idx) => (
            <ContentBlock key={section.id || idx} section={section} />
          ))}
        </div>
      </section>

      {/* 3. MULTIPLE EXAMPLES: Structured Tabs */}
      {lessonData.examples && (
        <section className={styles.examplesSection}>
          <div className={styles.examplesHeader}>
            <span className={styles.examplesBadge}>MULTIPLE SCENARIOS</span>
            <h3>2. Conceptual Case Scenarios</h3>
            <p>Explore how this concept scales from basic queries to real-world production incident response.</p>
          </div>

          {/* Tabs header bar */}
          <div className={styles.tabsBar}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${styles.tabButton} ${activeTab === tab.id ? styles.tabButtonActive : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Active Tab content display */}
          {activeTabData && (
            <div className={styles.tabContentArea}>
              <div className={styles.tabHeadingGroup}>
                <h4>{activeTabData.title}</h4>
                <p className={styles.tabDescription}>{activeTabData.description}</p>
              </div>

              {activeTabData.isComparison ? (
                /* Comparison split screen layout */
                <div className={styles.comparisonGrid}>
                  <div className={styles.comparisonColWrong}>
                    <div className={styles.colHeader}>
                      <FiX className={styles.iconWrong} />
                      <span>Weak / Generic Prompt</span>
                    </div>
                    <pre className={styles.promptCode}>{activeTabData.weakPrompt}</pre>
                    <div className={styles.colHeader}>
                      <span>AI Output</span>
                    </div>
                    <p className={styles.responseParagraph}>{activeTabData.weakResponse}</p>
                  </div>
                  
                  <div className={styles.comparisonColCorrect}>
                    <div className={styles.colHeader}>
                      <FiCheck className={styles.iconCorrect} />
                      <span>Optimized / Structured Prompt</span>
                    </div>
                    <pre className={styles.promptCode}>{activeTabData.strongPrompt}</pre>
                    <div className={styles.colHeader}>
                      <span>AI Output</span>
                    </div>
                    <p className={styles.responseParagraph}>{activeTabData.strongResponse}</p>
                  </div>
                </div>
              ) : (
                /* Single Example standard layout */
                <div className={styles.singleExampleBox}>
                  <div className={styles.exampleHeader}>
                    <span>Prompt Input</span>
                  </div>
                  <pre className={styles.promptCode}>{activeTabData.prompt}</pre>
                  <div className={styles.exampleHeader}>
                    <span>AI Output</span>
                  </div>
                  <pre className={styles.outputCode}>{activeTabData.response}</pre>
                </div>
              )}
            </div>
          )}
        </section>
      )}

      {/* 4. INTERACTIVE PLAYGROUND */}
      <section className={styles.playgroundSection}>
        <InteractivePlayground lessonId={lessonData.id} />
      </section>

      {/* 5. INTERACTIVE ASSESSMENT QUIZ */}
      {lessonData.hasQuiz && lessonData.quiz && (
        <section className={styles.quizSection}>
          <QuizBlock quiz={lessonData.quiz} lessonId={lessonData.id} />
        </section>
      )}

      {/* Chapter completion action footer */}
      <footer className={styles.footer}>
        <div className={styles.footerDivider} />
        <div className={styles.footerActions}>
          <Button
            onClick={handleComplete}
            variant={completed ? 'secondary' : 'primary'}
            size="lg"
            icon={FiCheckCircle}
          >
            {completed ? 'Completed (Next Chapter)' : 'Mark Chapter Complete'}
          </Button>
        </div>
      </footer>
    </div>
  )
}
export default FoundationsPage;
