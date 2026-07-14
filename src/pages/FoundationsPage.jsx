import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiCheckCircle, FiChevronRight, FiChevronLeft } from 'react-icons/fi'
import { useProgress } from '../context/ProgressContext'
import { foundationsLesson01 } from '../data/lessons/foundations'
import { getAllLessons } from '../data/lessons/roadmap'
import { ContentBlock } from '../components/Course/ContentBlock'
import { QuizBlock } from '../components/Course/QuizBlock'
import { Button } from '../components/Button/Button'
import styles from './FoundationsPage.module.css'

export function FoundationsPage() {
  const { lessonId } = useParams()
  const navigate = useNavigate()
  const { completeLesson, isLessonComplete, isLessonUnlocked } = useProgress()

  const allLessons = getAllLessons()
  // Currently, we only have the tokenization content in foundationsLesson01.
  // We'll fall back to foundationsLesson01 if the ID doesn't match, or show placeholder messages.
  const lessonData = lessonId === 'foundations-01' ? foundationsLesson01 : foundationsLesson01

  // Mark lesson as read on load (except if there is a quiz, which the user must complete,
  // but let's allow manual marking complete or auto-unlock after quiz).
  const completed = isLessonComplete(lessonData.id)

  const handleComplete = () => {
    completeLesson(lessonData.id)
    
    // Auto-navigate to roadmap or next unlocked lesson
    const nextLesson = allLessons.find(l => l.order === lessonData.order + 1 && l.module === lessonData.module)
    if (nextLesson) {
      navigate(`/prompt-engineering/${nextLesson.module}/${nextLesson.id}`)
    } else {
      navigate('/prompt-engineering')
    }
  }

  return (
    <div className={styles.lessonWrapper}>
      {/* Lesson Header */}
      <header className={styles.header}>
        <h1 className={styles.title}>{lessonData.title}</h1>
        <p className={styles.subtitle}>{lessonData.subtitle}</p>
        <div className={styles.meta}>
          <span className={styles.metaItem}>⏱️ {lessonData.duration}</span>
          <span className={styles.metaItem}>🏷️ {lessonData.difficulty}</span>
        </div>
      </header>

      {/* Lesson Body Content sections */}
      <div className={styles.content}>
        {lessonData.sections.map((section, idx) => (
          <ContentBlock key={section.id || idx} section={section} />
        ))}
      </div>

      {/* Interactive Quiz assessment */}
      {lessonData.hasQuiz && (
        <section className={styles.quizSection}>
          <QuizBlock quiz={lessonData.quiz} lessonId={lessonData.id} />
        </section>
      )}

      {/* Completion CTA */}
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
