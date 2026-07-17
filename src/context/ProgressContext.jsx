import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const ProgressContext = createContext(null)

const STORAGE_KEY = 'lwk-progress'

const defaultProgress = {
  completedLessons: [],
  currentLesson: null,
  lastVisited: null,
  quizScores: {},
  totalTimeSpent: 0,
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? { ...defaultProgress, ...JSON.parse(stored) } : defaultProgress
    } catch {
      return defaultProgress
    }
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
  }, [progress])

  const completeLesson = useCallback((lessonId) => {
    setProgress(p => ({
      ...p,
      completedLessons: p.completedLessons.includes(lessonId)
        ? p.completedLessons
        : [...p.completedLessons, lessonId],
      lastVisited: lessonId,
    }))
  }, [])

  const setCurrentLesson = useCallback((lessonId) => {
    setProgress(p => ({ ...p, currentLesson: lessonId, lastVisited: lessonId }))
  }, [])

  const saveQuizScore = useCallback((lessonId, score) => {
    setProgress(p => ({
      ...p,
      quizScores: { ...p.quizScores, [lessonId]: score },
    }))
  }, [])

  const isLessonComplete = useCallback((lessonId) => {
    return progress.completedLessons.includes(lessonId)
  }, [progress.completedLessons])

  const isLessonUnlocked = useCallback((lessonId, allLessons) => {
    const lesson = allLessons.find(l => l.id === lessonId)
    if (!lesson) return false
    if (lesson.order === 1) return true
    // Find previous lesson in the same module prefix (e.g. 'foundations-' or 'structures-')
    const prefix = lessonId.split('-')[0]
    const prev = allLessons.find(l => l.order === lesson.order - 1 && l.id.startsWith(prefix))
    return prev ? progress.completedLessons.includes(prev.id) : false
  }, [progress.completedLessons])

  const getOverallProgress = useCallback((totalLessons) => {
    return totalLessons > 0
      ? Math.round((progress.completedLessons.length / totalLessons) * 100)
      : 0
  }, [progress.completedLessons])

  const resetProgress = useCallback(() => {
    setProgress(defaultProgress)
  }, [])

  return (
    <ProgressContext.Provider value={{
      progress,
      completeLesson,
      setCurrentLesson,
      saveQuizScore,
      isLessonComplete,
      isLessonUnlocked,
      getOverallProgress,
      resetProgress,
    }}>
      {children}
    </ProgressContext.Provider>
  )
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within ProgressProvider')
  return ctx
}
