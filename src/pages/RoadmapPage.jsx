import React from 'react'
import { useNavigate } from 'react-router-dom'
import { FiLock, FiCheckCircle, FiBookOpen } from 'react-icons/fi'
import { useProgress } from '../context/ProgressContext'
import { roadmapModules, getAllLessons } from '../data/lessons/roadmap'
import { Card } from '../components/Card/Card'
import { Badge } from '../components/Badge/Badge'
import { HoneyDatabase } from '../svg/HoneyDatabase'
import styles from './RoadmapPage.module.css'

export function RoadmapPage() {
  const navigate = useNavigate()
  const { isLessonComplete, isLessonUnlocked, getOverallProgress } = useProgress()

  const allLessons = getAllLessons()
  const progressPercent = getOverallProgress(allLessons.length)

  const handleModuleClick = (module) => {
    // If module is locked, do nothing
    if (module.locked && module.order > 1) {
      const prevModule = roadmapModules.find(m => m.order === module.order - 1)
      const prevCompleted = prevModule && prevModule.lessons.every(l => isLessonComplete(l.id))
      if (!prevCompleted) return
    }

    if (module.isPage) {
      navigate(module.route)
    } else if (module.lessons && module.lessons.length > 0) {
      // Find first unlocked lesson in the module
      const firstLesson = module.lessons.find(l => isLessonUnlocked(l.id, allLessons)) || module.lessons[0]
      navigate(`/prompt-engineering/${module.id}/${firstLesson.id}`)
    } else if (module.route) {
      navigate(module.route)
    }
  }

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
        <div className="container container--narrow">
          <div className={styles.timeline}>
            <div className={styles.timelineLine} />

            {roadmapModules.map((module, idx) => {
              // Determine if entire module is unlocked
              // Module 1 is always unlocked. Subsequent modules are unlocked if previous modules lessons are all completed.
              let moduleUnlocked = true
              if (module.order > 1) {
                const prevModule = roadmapModules.find(m => m.order === module.order - 1)
                const prevCompleted = prevModule && (prevModule.isPage || (prevModule.lessons && prevModule.lessons.every(l => isLessonComplete(l.id))))
                moduleUnlocked = prevCompleted
              }

              // Determine if module lessons are completed
              const isModuleComplete =
                module.lessons && module.lessons.length > 0 && module.lessons.every(l => isLessonComplete(l.id))

              return (
                <div
                  key={module.id}
                  className={`${styles.timelineNode} ${moduleUnlocked ? styles.unlockedNode : styles.lockedNode}`}
                >
                  {/* Timeline Marker */}
                  <div className={styles.timelineMarker}>
                    <div className={styles.markerCircle}>
                      {isModuleComplete ? (
                        <FiCheckCircle className={styles.markerCheckIcon} />
                      ) : !moduleUnlocked ? (
                        <FiLock className={styles.markerLockIcon} />
                      ) : (
                        <span className={styles.markerIcon}>{module.icon}</span>
                      )}
                    </div>
                  </div>

                  {/* Timeline Card */}
                  <div className={styles.timelineContent}>
                    <Card
                      onClick={() => handleModuleClick(module)}
                      className={`${styles.moduleCard} ${!moduleUnlocked ? styles.cardLocked : ''}`}
                      hoverEffect={moduleUnlocked}
                    >
                      <div className={styles.cardHeader}>
                        <div>
                          <Badge variant={module.isComingSoon ? 'default' : moduleUnlocked ? 'primary' : 'default'} className={styles.chapterBadge}>
                            Chapter {module.order}
                          </Badge>
                          <h3 className={styles.moduleTitle}>{module.title}</h3>
                        </div>
                        {module.isComingSoon && <Badge variant="warning">Coming Soon</Badge>}
                      </div>

                      <p className={styles.moduleDesc}>{module.subtitle}</p>

                      {/* Display lessons checklist inside cards */}
                      {moduleUnlocked && module.lessons && module.lessons.length > 0 && (
                        <div className={styles.lessonsPreview}>
                          <div className={styles.previewDivider} />
                          {module.lessons.map(lesson => {
                            const completed = isLessonComplete(lesson.id)
                            const lUnlocked = isLessonUnlocked(lesson.id, allLessons)

                            return (
                              <div key={lesson.id} className={styles.lessonRow}>
                                <div className={styles.lessonTitleGroup}>
                                  {completed ? (
                                    <FiCheckCircle className={styles.lessonCheck} />
                                  ) : !lUnlocked ? (
                                    <FiLock className={styles.lessonLock} />
                                  ) : (
                                    <FiBookOpen className={styles.lessonOpen} />
                                  )}
                                  <span className={`${styles.lessonTitle} ${!lUnlocked ? styles.lessonTitleLocked : ''}`}>
                                    {lesson.title}
                                  </span>
                                </div>
                                <span className={styles.lessonDuration}>{lesson.duration}</span>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </Card>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
export default RoadmapPage;
