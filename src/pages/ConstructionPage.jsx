import React from 'react'
import { Link } from 'react-router-dom'
import { BearConstruction } from '../svg/BearConstruction'
import { Button } from '../components/Button/Button'
import styles from './ConstructionPage.module.css'

export function ConstructionPage() {
  return (
    <div className={`${styles.wrapper} page-wrapper`}>
      <div className="container text-center">
        <div className={styles.visualWrapper}>
          <BearConstruction size={180} />
        </div>

        <h1 className={styles.title}>🚧 Under Construction</h1>
        <p className={styles.subtitle}>
          Kiarah is busy building the next knowledge library segments. The upcoming lessons about Advanced Prompt Structures, Chain-of-Thought, and Agent Orchestras will be unlocked soon!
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
export default ConstructionPage;
