import React, { useState } from 'react'
import { PromptFlow } from '../svg/PromptFlow'
import { Card } from '../components/Card/Card'
import { Badge } from '../components/Badge/Badge'
import styles from './FlowsPage.module.css'

export function FlowsPage() {
  const [activeStep, setActiveStep] = useState(0)

  const steps = [
    {
      title: '1. Core Prompt (Directives)',
      desc: 'The starting instruction. This tells the LLM what to do (e.g. "Summarize", "Translate", "Refactor"). Keeping this action-focused yields the best base performance.',
      icon: '📝',
      color: '#F5B400',
    },
    {
      title: '2. System Role (Persona)',
      desc: 'Injecting a specific professional persona (e.g. "Act as a Senior React Engineer") shifts the vocabulary space, making technical answers significantly more relevant.',
      icon: '🤖',
      color: '#F59E0B',
    },
    {
      title: '3. Background Context',
      desc: 'Providing background specifications (e.g. "This code is for React 19, running on Vite") prevents the model from choosing obsolete libraries or syntax rules.',
      icon: '🏢',
      color: '#EC4899',
    },
    {
      title: '4. Few-Shot Examples',
      desc: 'Providing sample input/output pairs directly in the text body helps teach the model complex grammar rules or output formats without full weight fine-tuning.',
      icon: '✨',
      color: '#8B5CF6',
    },
    {
      title: '5. Hard Constraints',
      desc: 'Setting hard boundaries (e.g. "Under 50 words", "Do NOT use clichés like game-changer") is crucial for safety, brand tone alignment, and billing token budgets.',
      icon: '🔒',
      color: '#6366F1',
    },
    {
      title: '6. Output Formatting',
      desc: 'Instructing the model to return specifically formatted structures (like raw JSON or Markdown tables) makes the result parseable by downstream software.',
      icon: '🗂️',
      color: '#06B6D4',
    },
  ]

  return (
    <div className={`${styles.wrapper} page-wrapper`}>
      <section className={styles.headerSection}>
        <div className="container text-center">
          <h1 className={styles.title}>Interactive Prompt Flows</h1>
          <p className={styles.subtitle}>
            Visualize the exact pipeline structure of production-grade prompts. Click steps to see how they impact the flow.
          </p>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className="container">
          <div className={styles.layoutGrid}>
            {/* Visualizer SVG panel */}
            <div className={styles.visualizerPanel}>
              <Card className={styles.visualizerCard} hoverEffect={false}>
                <div className={styles.visualizerHeader}>
                  <div className={styles.pulsePoint} />
                  <span>Pipeline Flow Simulator</span>
                </div>
                <div className={styles.svgWrapper}>
                  <PromptFlow size={300} />
                </div>
                <div className={styles.visualizerLegend}>
                  <p>
                    The golden pulse represents the prompt data moving through system layers, tokenization, and model inference.
                  </p>
                </div>
              </Card>
            </div>

            {/* Steps details timeline list */}
            <div className={styles.stepsArea}>
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`${styles.stepCardWrapper} ${activeStep === idx ? styles.activeStepWrapper : ''}`}
                >
                  <Card className={styles.stepCard} hoverEffect={true}>
                    <div className={styles.stepHeader}>
                      <span className={styles.stepIcon} style={{ backgroundColor: `${step.color}15`, color: step.color }}>
                        {step.icon}
                      </span>
                      <h3 className={styles.stepTitle}>{step.title}</h3>
                    </div>
                    <p className={styles.stepDesc}>{step.desc}</p>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
export default FlowsPage;
