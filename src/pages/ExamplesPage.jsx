import React, { useState, useMemo } from 'react'
import { FiChevronDown, FiChevronUp, FiCpu, FiTag, FiCopy, FiTrendingUp } from 'react-icons/fi'
import { promptExamples, exampleCategories } from '../data/lessons/examples'
import { Card } from '../components/Card/Card'
import { Badge } from '../components/Badge/Badge'
import { CodeBlock } from '../components/Course/CodeBlock'
import styles from './ExamplesPage.module.css'

export function ExamplesPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [expandedCardId, setExpandedCardId] = useState(null)

  // Filtered prompt list
  const filteredExamples = useMemo(() => {
    if (activeCategory === 'all') return promptExamples
    return promptExamples.filter(
      item => item.category === activeCategory || item.model === activeCategory
    )
  }, [activeCategory])

  const toggleExpand = (id) => {
    setExpandedCardId(expandedCardId === id ? null : id)
  }

  return (
    <div className={`${styles.wrapper} page-wrapper`}>
      <section className={styles.headerSection}>
        <div className="container text-center">
          <h1 className={styles.title}>Production Prompt Examples</h1>
          <p className={styles.subtitle}>
            Explore and copy hand-crafted prompting templates tested across multiple LLMs.
          </p>

          {/* Swipeable categories tab bar */}
          <div className={styles.categoryBarContainer}>
            <div className={styles.categoryBar}>
              {exampleCategories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id)
                    setExpandedCardId(null)
                  }}
                  className={`${styles.categoryTab} ${activeCategory === cat.id ? styles.activeTab : ''}`}
                >
                  <span className={styles.tabIcon}>{cat.icon}</span>
                  <span className={styles.tabLabel}>{cat.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className="container container--narrow">
          <div className={styles.resultsInfo}>
            Found <strong>{filteredExamples.length}</strong> matching templates
          </div>

          <div className={styles.examplesList}>
            {filteredExamples.map(item => {
              const isExpanded = expandedCardId === item.id

              return (
                <Card
                  key={item.id}
                  className={`${styles.exampleCard} ${isExpanded ? styles.expandedCard : ''}`}
                  hoverEffect={!isExpanded}
                  onClick={() => !isExpanded && toggleExpand(item.id)}
                >
                  <div className={styles.cardHeader} onClick={() => isExpanded && toggleExpand(item.id)}>
                    <div className={styles.headerLeft}>
                      <div className={styles.titleBlock}>
                        <h3 className={styles.cardTitle}>{item.title}</h3>
                        <div className={styles.badgeGroup}>
                          <Badge variant="beginner">{item.difficulty}</Badge>
                          <Badge variant="primary" className={styles.modelBadge}>
                            {item.model}
                          </Badge>
                        </div>
                      </div>
                      <p className={styles.tagsText}>
                        <FiTag className={styles.tagIcon} />
                        {item.tags.join(', ')}
                      </p>
                    </div>

                    <button className={styles.expandToggle} aria-label={isExpanded ? 'Collapse' : 'Expand'}>
                      {isExpanded ? <FiChevronUp /> : <FiChevronDown />}
                    </button>
                  </div>

                  {isExpanded ? (
                    <div className={styles.expandedContent}>
                      {/* Original Prompt Copyable block */}
                      <div className={styles.sectionBlock}>
                        <h4 className={styles.sectionHeaderTitle}>The Prompt Template</h4>
                        <CodeBlock code={item.prompt} language="markdown" title="Copy Template" />
                      </div>

                      {/* AI Response Preview */}
                      <div className={styles.sectionBlock}>
                        <h4 className={styles.sectionHeaderTitle}>Sample LLM Output</h4>
                        <div className={styles.responseContainer}>
                          <pre className={styles.responsePre}>{item.response}</pre>
                        </div>
                      </div>

                      {/* Prompt Metrics panel */}
                      <div className={styles.metricsPanel}>
                        <div className={styles.metric}>
                          <span className={styles.metricLabel}>Avg. Tokens</span>
                          <span className={styles.metricVal}>{item.tokens}</span>
                        </div>
                        <div className={styles.metric}>
                          <span className={styles.metricLabel}>Complexity</span>
                          <span className={styles.metricVal}>{item.complexity}</span>
                        </div>
                        <div className={styles.metric}>
                          <span className={styles.metricLabel}>Success Rate</span>
                          <span className={styles.metricVal}>{item.successRate}</span>
                        </div>
                      </div>

                      {/* Optimization Tip */}
                      <div className={styles.tipBlock}>
                        <div className={styles.tipIcon}>💡</div>
                        <div className={styles.tipText}>
                          <h5>Optimization Tip:</h5>
                          <p>{item.improvement}</p>
                        </div>
                      </div>

                      <div className={styles.collapseActions}>
                        <button onClick={() => toggleExpand(item.id)} className={styles.collapseBtn}>
                          Collapse Template
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className={styles.previewSnippet}>
                      <p>{item.prompt.slice(0, 140)}...</p>
                      <span className={styles.readMoreLink}>Click to open template & parameters</span>
                    </div>
                  )}
                </Card>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
export default ExamplesPage;
