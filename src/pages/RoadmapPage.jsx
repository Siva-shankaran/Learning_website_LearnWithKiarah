import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FiLock, FiCheckCircle, FiBookOpen } from 'react-icons/fi'
import { useProgress } from '../context/ProgressContext'
import { roadmapModules, getAllLessons } from '../data/lessons/roadmap'
import { Card } from '../components/Card/Card'
import { Badge } from '../components/Badge/Badge'
import { InteractiveRoadmap } from '../components/Roadmap/InteractiveRoadmap'
import styles from './RoadmapPage.module.css'

export function RoadmapPage() {
  const navigate = useNavigate()
  const { isLessonComplete, isLessonUnlocked, getOverallProgress } = useProgress()

  const allLessons = getAllLessons()
  const progressPercent = getOverallProgress(allLessons.length)

  return (
    <div className={`${styles.wrapper} page-wrapper`}>
      <section className={styles.headerSection}>
        <div className="container text-center">
          <h1 className={styles.title}>Prompt Engineering Path</h1>
          <p className={styles.subtitle}>
            A structured path from core tokenization concepts to production-ready multi-agent design patterns.
          </p>

          <div className={styles.progressCardWrapper}>
            <Card className={styles.progressCard} hoverEffect={false}>
              <div className={styles.progressText}>
                <h3>Your Path Progress</h3>
                <p>
                  You've unlocked <strong>{allLessons.filter(l => isLessonUnlocked(l.id, allLessons)).length}</strong> of{' '}
                  <strong>{allLessons.length}</strong> lessons
                </p>
              </div>
              <div className={styles.progressVisual}>
                <div className={styles.progressCircle}>
                  <svg className={styles.progressRing} width="80" height="80">
                    <circle className={styles.ringBg} cx="40" cy="40" r="34" />
                    <circle
                      className={styles.ringFill}
                      cx="40"
                      cy="40"
                      r="34"
                      strokeDasharray={`${2 * Math.PI * 34}`}
                      strokeDashoffset={`${2 * Math.PI * 34 * (1 - progressPercent / 100)}`}
                    />
                  </svg>
                  <span className={styles.progressPercent}>{progressPercent}%</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Visual Roadmap Timeline */}
      <section className={styles.timelineSection}>
        <div className="container">
          <InteractiveRoadmap />
        </div>
      </section>
    </div>
  )
}
export default RoadmapPage;
