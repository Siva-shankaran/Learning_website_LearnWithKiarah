import React, { useEffect, useState } from 'react'
import { BearLoading } from '../../svg/BearLoading'
import styles from './LoadingScreen.module.css'

export function LoadingScreen({ onComplete }) {
  const [textVisible, setTextVisible] = useState(false)
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    // Stage 1: Bear walks, honey drips (0s - 1.2s)
    
    // Stage 2: Show the brand title "LearnWithKiarah" (1.2s)
    const titleTimer = setTimeout(() => {
      setTextVisible(true)
    }, 1200)

    // Stage 3: Trigger fade out (2.4s)
    const fadeTimer = setTimeout(() => {
      setFadeOut(true)
    }, 2400)

    // Stage 4: Trigger completion to parent App shell (2.8s)
    const completeTimer = setTimeout(() => {
      if (onComplete) onComplete()
    }, 2800)

    return () => {
      clearTimeout(titleTimer)
      clearTimeout(fadeTimer)
      clearTimeout(completeTimer)
    }
  }, [onComplete])

  return (
    <div className={`${styles.container} ${fadeOut ? styles.fadeOut : ''}`}>
      <div className={styles.content}>
        <div className={styles.bearWrapper}>
          <BearLoading size={140} />
        </div>
        
        <h1 className={`${styles.brandTitle} ${textVisible ? styles.visible : ''}`}>
          LearnWith<span>Kiarah</span>
        </h1>
        
        <div className={styles.loadingBarTrack}>
          <div className={styles.loadingBarProgress} />
        </div>
      </div>
    </div>
  )
}
export default LoadingScreen;
