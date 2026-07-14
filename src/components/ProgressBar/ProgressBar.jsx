import React from 'react'
import styles from './ProgressBar.module.css'

export function ProgressBar({ progress = 0, height = 4, animated = true }) {
  return (
    <div
      className={styles.barTrack}
      style={{ height: `${height}px` }}
      role="progressbar"
      aria-valuenow={progress}
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <div
        className={`${styles.barFill} ${animated ? styles.animated : ''}`}
        style={{
          width: `${progress}%`,
          '--progress-width': `${progress}%`,
        }}
      />
    </div>
  )
}
export default ProgressBar;
