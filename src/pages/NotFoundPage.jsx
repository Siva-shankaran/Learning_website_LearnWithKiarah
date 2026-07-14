import React from 'react'
import { Link } from 'react-router-dom'
import { BearMascot } from '../svg/BearMascot'
import { Button } from '../components/Button/Button'
import styles from './NotFoundPage.module.css'

export function NotFoundPage() {
  return (
    <div className={`${styles.wrapper} page-wrapper`}>
      <div className="container text-center">
        <div className={styles.visualWrapper}>
          <BearMascot size={150} />
        </div>

        <h1 className={styles.title}>404 — Chapter Not Found</h1>
        <p className={styles.subtitle}>
          Oops! It seems Kiarah didn't find this specific knowledge path. Make sure you typed the address correctly or follow the roadmap to unlock standard courses.
        </p>

        <div className={styles.actions}>
          <Button to="/prompt-engineering" variant="primary">
            Back to Roadmap
          </Button>
          <Button to="/" variant="outline">
            Go Home
          </Button>
        </div>
      </div>
    </div>
  )
}
export default NotFoundPage;
