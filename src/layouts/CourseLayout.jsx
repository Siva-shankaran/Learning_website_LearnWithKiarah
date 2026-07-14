import React from 'react'
import { Link, NavLink, useParams, Outlet } from 'react-router-dom'
import { FiLock, FiCheckCircle, FiBookOpen, FiArrowLeft } from 'react-icons/fi'
import { useProgress } from '../context/ProgressContext'
import { roadmapModules, getAllLessons } from '../data/lessons/roadmap'
import styles from './CourseLayout.module.css'

export function CourseLayout() {
  const { moduleId } = useParams()
  const { isLessonComplete, isLessonUnlocked } = useProgress()

  const allLessons = getAllLessons()
  const currentModule = roadmapModules.find(m => m.id === moduleId) || roadmapModules[0]
  const moduleLessons = currentModule.lessons || []

  return (
    <div className={styles.container}>
      {/* Course Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <Link to="/prompt-engineering" className={styles.backBtn}>
            <FiArrowLeft />
            <span>All Chapters</span>
          </Link>
          <h2 className={styles.moduleTitle}>
            <span>{currentModule.icon}</span> {currentModule.title}
          </h2>
          <p className={styles.moduleDesc}>{currentModule.subtitle}</p>
        </div>

        <nav className={styles.lessonNav}>
          <div className={styles.navLabel}>Lessons</div>
          {moduleLessons.map(lesson => {
            const unlocked = isLessonUnlocked(lesson.id, allLessons)
            const completed = isLessonComplete(lesson.id)

            if (!unlocked) {
              return (
                <div key={lesson.id} className={`${styles.navItem} ${styles.locked}`}>
                  <FiLock className={styles.statusIcon} />
                  <div className={styles.lessonMeta}>
                    <span className={styles.lessonTitle}>{lesson.title}</span>
                    <span className={styles.duration}>{lesson.duration}</span>
                  </div>
                </div>
              )
            }

            return (
              <NavLink
                key={lesson.id}
                to={`/prompt-engineering/${currentModule.id}/${lesson.id}`}
                className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
              >
                {completed ? (
                  <FiCheckCircle className={`${styles.statusIcon} ${styles.completedIcon}`} />
                ) : (
                  <FiBookOpen className={styles.statusIcon} />
                )}
                <div className={styles.lessonMeta}>
                  <span className={styles.lessonTitle}>{lesson.title}</span>
                  <span className={styles.duration}>{lesson.duration}</span>
                </div>
              </NavLink>
            )
          })}
        </nav>
      </aside>

      {/* Course Main Content */}
      <main className={styles.contentArea}>
        <div className={styles.contentInner}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}
export default CourseLayout;
