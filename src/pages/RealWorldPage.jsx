import React, { useState } from 'react'
import { FiUsers, FiCpu, FiTrendingUp, FiCheckCircle, FiChevronRight, FiMaximize2, FiMinimize2 } from 'react-icons/fi'
import { characters } from '../data/lessons/realWorld'
import { Card } from '../components/Card/Card'
import { Badge } from '../components/Badge/Badge'
import styles from './RealWorldPage.module.css'

export function RealWorldPage() {
  const [activeCharId, setActiveCharId] = useState(characters[0].id)
  const [isPromptExpanded, setIsPromptExpanded] = useState(false)

  const activeChar = characters.find(c => c.id === activeCharId) || characters[0]
  const scene = activeChar.scenario

  return (
    <div className={`${styles.wrapper} page-wrapper`}>
      <section className={styles.headerSection}>
        <div className="container text-center">
          <h1 className={styles.title}>Real-World Case Studies</h1>
          <p className={styles.subtitle}>
            Learn how professionals across industries engineer high-converting prompt pipelines.
          </p>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className="container">
          {/* Avatar / Character tabs */}
          <div className={styles.tabsContainer}>
            <div className={styles.charTabs}>
              {characters.map(char => (
                <button
                  key={char.id}
                  onClick={() => {
                    setActiveCharId(char.id)
                    setIsPromptExpanded(false)
                  }}
                  className={`${styles.charTab} ${activeCharId === char.id ? styles.activeTab : ''}`}
                  style={{ '--char-color': char.color }}
                >
                  <span className={styles.tabIcon}>{char.icon}</span>
                  <span className={styles.tabLabel}>{char.name}</span>
                  <span className={styles.tabRole}>{char.role}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Profile Card & Scenario Details */}
          <div className={styles.scenarioGrid}>
            <div className={styles.sidebarPanel}>
              <Card className={styles.profileCard} hoverEffect={false}>
                <div className={styles.profileHeader}>
                  <span className={styles.profileAvatar} style={{ backgroundColor: `${activeChar.color}15` }}>
                    {activeChar.icon}
                  </span>
                  <div>
                    <h3 className={styles.profileName}>{activeChar.name}</h3>
                    <Badge variant="primary">{activeChar.role}</Badge>
                  </div>
                </div>
                <p className={styles.profileBio}>{activeChar.bio}</p>

                <div className={styles.scenarioMeta}>
                  <div className={styles.metaRow}>
                    <span className={styles.metaLabel}>Active Scenario:</span>
                    <strong className={styles.metaVal}>{scene.title}</strong>
                  </div>
                  <div className={styles.metaRow}>
                    <span className={styles.metaLabel}>Prompt Length:</span>
                    <strong className={styles.metaVal}>{scene.tokens} Tokens</strong>
                  </div>
                  <div className={styles.metaRow}>
                    <span className={styles.metaLabel}>Complexity:</span>
                    <Badge variant={scene.difficulty}>{scene.complexity}</Badge>
                  </div>
                  <div className={styles.metaRow}>
                    <span className={styles.metaLabel}>Success Rate:</span>
                    <Badge variant="success">{scene.successRate}</Badge>
                  </div>
                </div>
              </Card>
            </div>

            {/* Prompt Comparison View */}
            <div className={styles.comparisonArea}>
              <div className={styles.situationBlock}>
                <h4>The Challenge:</h4>
                <p>{scene.situation}</p>
              </div>

              {/* Weak vs Strong comparison cards */}
              <div className={styles.cardsGrid}>
                {/* Weak Prompt Card */}
                <Card className={`${styles.comparisonCard} ${styles.weakCard}`} hoverEffect={false}>
                  <div className={styles.comparisonHeader}>
                    <span className={styles.badgeLabel}>❌ Simple / Weak Prompt</span>
                  </div>
                  <div className={styles.comparisonBody}>
                    <pre className={styles.promptText}>"{scene.weakPrompt}"</pre>
                  </div>
                  <div className={styles.resultBlock}>
                    <span className={styles.resultLabel}>Typical LLM Output:</span>
                    <p className={styles.resultPreview}>{scene.weakResult}</p>
                  </div>
                </Card>

                {/* Strong Engineered Prompt Card */}
                <Card className={`${styles.comparisonCard} ${styles.strongCard}`} hoverEffect={false}>
                  <div className={styles.comparisonHeader}>
                    <span className={styles.badgeLabel}>✅ Engineered / Strong Prompt</span>
                    <button
                      onClick={() => setIsPromptExpanded(prev => !prev)}
                      className={styles.expandBtn}
                      aria-label="Expand prompt"
                    >
                      {isPromptExpanded ? <FiMinimize2 /> : <FiMaximize2 />}
                    </button>
                  </div>
                  <div className={`${styles.comparisonBody} ${isPromptExpanded ? styles.expandedPromptBody : ''}`}>
                    <pre className={styles.promptText}>{scene.strongPrompt}</pre>
                  </div>
                  <div className={styles.resultBlock}>
                    <span className={styles.resultLabel}>Structured Output:</span>
                    <div className={styles.strongResultBox}>
                      <pre className={styles.strongResultPre}>{scene.strongResult}</pre>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Success takeaway */}
              <div className={styles.takeawayCard}>
                <div className={styles.takeawayIcon}>⚡</div>
                <div className={styles.takeawayText}>
                  <h5>Why it works:</h5>
                  <p>{scene.improvement}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
export default RealWorldPage;
