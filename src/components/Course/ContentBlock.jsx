import React from 'react'
import { CodeBlock } from './CodeBlock'
import { Card } from '../Card/Card'
import { Badge } from '../Badge/Badge'
import { FiAlertCircle, FiInfo, FiTrendingUp, FiCheck, FiBookOpen } from 'react-icons/fi'
import styles from './ContentBlock.module.css'

export function ContentBlock({ section }) {
  if (!section) return null

  switch (section.type) {
    case 'intro':
      return (
        <div className={styles.introBlock}>
          <h2 className={styles.introTitle}>{section.title}</h2>
          <p className={styles.introContent}>{section.content}</p>
        </div>
      )

    case 'text':
      return (
        <p
          className={styles.paragraph}
          dangerouslySetInnerHTML={{
            __html: section.body
              .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
              .replace(/`(.*?)`/g, '<code>$1</code>'),
          }}
        />
      )

    case 'example-prompt':
      return (
        <div className={styles.examplePrompt}>
          <span className={styles.exampleLabel}>{section.label}</span>
          <pre className={styles.exampleBody}>{section.body}</pre>
        </div>
      )

    case 'callout':
      const isAnalogy = section.variant === 'analogy'
      return (
        <div className={`${styles.callout} ${styles[section.variant || 'info']}`}>
          <div className={styles.calloutIcon}>
            {isAnalogy ? <FiBookOpen /> : <FiInfo />}
          </div>
          <div className={styles.calloutContent}>
            {section.title && <h4 className={styles.calloutTitle}>{section.title}</h4>}
            <p
              dangerouslySetInnerHTML={{
                __html: section.body
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/`(.*?)`/g, '<code>$1</code>'),
              }}
            />
          </div>
        </div>
      )

    case 'flow-simple':
      return (
        <div className={styles.simpleFlow}>
          {section.steps.map((step, idx) => (
            <React.Fragment key={idx}>
              <div className={styles.flowStep}>
                <div className={styles.flowStepIcon}>{step.icon}</div>
                <div className={styles.flowStepLabel}>{step.label}</div>
                <div className={styles.flowStepDesc}>{step.desc}</div>
              </div>
              {idx < section.steps.length - 1 && (
                <div className={styles.flowArrow}>──►</div>
              )}
            </React.Fragment>
          ))}
        </div>
      )

    case 'concept':
      return (
        <div className={styles.conceptBlock}>
          <h3 className={styles.blockTitle}>{section.title}</h3>
          {section.flow && (
            <div className={styles.conceptFlow}>
              {section.flow.map((node, idx) => (
                <React.Fragment key={idx}>
                  <div className={styles.conceptNode}>{node}</div>
                  {idx < section.flow.length - 1 && <span className={styles.connector}>──►</span>}
                </React.Fragment>
              ))}
            </div>
          )}
          <div className={styles.conceptBody}>
            {section.content.map((item, idx) => (
              <ContentBlock key={idx} section={item} />
            ))}
          </div>
        </div>
      )

    case 'analogy':
      return (
        <Card className={styles.analogyCard} hoverEffect={false}>
          <div className={styles.analogyHeader}>
            <span className={styles.analogyIcon}>{section.icon}</span>
            <h4 className={styles.analogyTitle}>{section.title}</h4>
          </div>
          <ul className={styles.analogyList}>
            {section.points.map((pt, idx) => (
              <li key={idx} className={styles.analogyPoint}>
                <span className={styles.bullet}>•</span>
                <span
                  dangerouslySetInnerHTML={{
                    __html: pt
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      .replace(/`(.*?)`/g, '<code>$1</code>')
                      .replace(/"(.*?)"/g, '<em>"$1"</em>'),
                  }}
                />
              </li>
            ))}
          </ul>
        </Card>
      )

    case 'steps':
      return (
        <div className={styles.stepsSection}>
          <h3 className={styles.blockTitle}>{section.title}</h3>
          {section.flow && (
            <div className={styles.conceptFlow}>
              {section.flow.map((node, idx) => (
                <React.Fragment key={idx}>
                  <div className={styles.conceptNode}>{node}</div>
                  {idx < section.flow.length - 1 && <span className={styles.connector}>──►</span>}
                </React.Fragment>
              ))}
            </div>
          )}
          <div className={styles.stepsGrid}>
            {section.steps.map((step, idx) => (
              <div key={idx} className={styles.stepCard}>
                <div className={styles.stepHeader}>
                  <span className={styles.stepNum}>Step {step.number}</span>
                  <h4 className={styles.stepTitle}>{step.title}</h4>
                </div>
                <p
                  className={styles.stepBody}
                  dangerouslySetInnerHTML={{
                    __html: step.body
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      .replace(/`(.*?)`/g, '<code>$1</code>'),
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      )

    case 'token-table':
      return (
        <div className={styles.tokenSection}>
          <h3 className={styles.blockTitle}>{section.title}</h3>
          <div className={styles.tokenSimulator}>
            <div className={styles.simulatorHeader}>
              <span>Tokenizer Input:</span>
              <code className={styles.simulatorInput}>"{section.input}"</code>
            </div>
            <div className={styles.tokensGrid}>
              {section.tokens.map((tok, idx) => (
                <div key={idx} className={styles.tokenChunkCard}>
                  <div className={styles.tokenText}>{tok.chunk}</div>
                  <div className={styles.tokenId}>{tok.id}</div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.tokenNotes}>
            {section.notes.map((note, idx) => (
              <p
                key={idx}
                className={styles.tokenNote}
                dangerouslySetInnerHTML={{
                  __html: note
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/`(.*?)`/g, '<code>$1</code>'),
                }}
              />
            ))}
          </div>
          {section.summary && <p className={styles.tokenSummary}>{section.summary}</p>}
        </div>
      )

    case 'diagram-text':
      return (
        <div className={styles.diagramSection}>
          <h3 className={styles.blockTitle}>{section.title}</h3>
          {section.flow && (
            <div className={styles.conceptFlow}>
              {section.flow.map((node, idx) => (
                <React.Fragment key={idx}>
                  <div className={styles.conceptNode}>{node}</div>
                  {idx < section.flow.length - 1 && <span className={styles.connector}>──►</span>}
                </React.Fragment>
              ))}
            </div>
          )}
          <div className={styles.diagramBody}>
            {section.content.map((item, idx) => (
              <ContentBlock key={idx} section={item} />
            ))}
          </div>
        </div>
      )

    case 'dictionary-visual':
      return (
        <div className={styles.dictionaryVisual}>
          <h5 className={styles.dictionaryTitle}>AI Vocabulary Dictionary</h5>
          <div className={styles.dictionaryTableContainer}>
            <table className={styles.dictionaryTable}>
              <thead>
                <tr>
                  <th>Dictionary Index ID</th>
                  <th>Text Fragment</th>
                  <th>Lookup Match Rule</th>
                </tr>
              </thead>
              <tbody>
                {section.entries.map((entry, idx) => (
                  <tr key={idx}>
                    <td className={styles.dicId}>{entry.id}</td>
                    <td className={styles.dicText}>{entry.text}</td>
                    <td className={styles.dicMatch}>{entry.match}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )

    case 'cases':
      return (
        <div className={styles.casesSection}>
          <h3 className={styles.blockTitle}>{section.title}</h3>
          <p className={styles.casesIntro}>{section.intro}</p>
          <div className={styles.casesGrid}>
            {section.cases.map((c, idx) => (
              <Card key={idx} className={`${styles.caseCard} ${styles[c.variant]}`} hoverEffect={false}>
                <div className={styles.caseHeader}>
                  <h4 className={styles.caseTitle}>{c.label}</h4>
                  {c.badge && <Badge variant="warning">{c.badge}</Badge>}
                </div>
                <div className={styles.caseDetails}>
                  <div className={styles.caseField}>
                    <span className={styles.caseLabel}>Input String:</span>
                    <code className={styles.caseValue}>{c.input}</code>
                  </div>
                  <div className={styles.caseField}>
                    <span className={styles.caseLabel}>Token Division:</span>
                    <code className={styles.caseValueCode}>{c.division}</code>
                  </div>
                  <div className={styles.caseField}>
                    <span className={styles.caseLabel}>Index IDs Output:</span>
                    <code className={styles.caseValueCode}>{c.ids}</code>
                  </div>
                  <div className={styles.caseField}>
                    <span className={styles.caseLabel}>Token Cost:</span>
                    <Badge variant={c.tokens === 1 ? 'success' : 'error'}>{c.tokens} Token</Badge>
                  </div>
                </div>
                {c.explanation && <p className={styles.caseExplanation}>{c.explanation}</p>}
              </Card>
            ))}
          </div>
          {section.extras && (
            <div className={styles.casesExtras}>
              {section.extras.map((extra, idx) => (
                <div key={idx} className={styles.extraBlock}>
                  <h4 className={styles.extraTitle}>{extra.title}</h4>
                  <pre className={styles.extraCode}>{extra.code}</pre>
                </div>
              ))}
            </div>
          )}
        </div>
      )

    case 'code-concept':
      return (
        <div className={styles.codeConcept}>
          <h3 className={styles.blockTitle}>{section.title}</h3>
          <p className={styles.codeConceptIntro}>{section.intro}</p>
          <CodeBlock code={section.code} language={section.language || 'javascript'} />
          <ul className={styles.conceptList}>
            {section.points.map((pt, idx) => (
              <li
                key={idx}
                className={styles.conceptPoint}
                dangerouslySetInnerHTML={{
                  __html: pt
                    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                    .replace(/`(.*?)`/g, '<code>$1</code>'),
                }}
              />
            ))}
          </ul>
        </div>
      )

    case 'diagram-comparison':
      return (
        <div className={styles.diagramComparison}>
          <h3 className={styles.blockTitle}>{section.title}</h3>
          <p className={styles.comparisonIntro}>{section.intro}</p>
          <div className={styles.comparisonGrid}>
            <div className={styles.comparisonColumn}>
              <h4 className={styles.columnTitle}>How it works step-by-step:</h4>
              <ol className={styles.comparisonSteps}>
                {section.steps.map((st, idx) => (
                  <li key={idx}>
                    <span className={styles.stepIndex}>{st.number}</span>
                    <p
                      dangerouslySetInnerHTML={{
                        __html: st.body
                          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                          .replace(/`(.*?)`/g, '<code>$1</code>')
                          .replace(/"(.*?)"/g, '<em>"$1"</em>'),
                      }}
                    />
                  </li>
                ))}
              </ol>
            </div>
          </div>
          {section.contextExample && (
            <div className={styles.contextExampleBlock}>
              <h5 className={styles.contextHeader}>Example Sentence Context:</h5>
              <div className={styles.contextText}>"{section.contextExample.text}"</div>
              <p className={styles.contextExplanation}>{section.contextExample.explanation}</p>
            </div>
          )}
        </div>
      )

    case 'summary':
      return (
        <Card className={styles.summaryCard} hoverEffect={false}>
          <div className={styles.summaryHeader}>
            <FiTrendingUp className={styles.summaryIcon} />
            <h3 className={styles.summaryTitle}>{section.title}</h3>
          </div>
          <ul className={styles.summaryList}>
            {section.points.map((pt, idx) => (
              <li key={idx} className={styles.summaryPoint}>
                <FiCheck className={styles.checkIcon} />
                <span
                  dangerouslySetInnerHTML={{
                    __html: pt
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      .replace(/`(.*?)`/g, '<code>$1</code>'),
                  }}
                />
              </li>
            ))}
          </ul>
        </Card>
      )

    case 'coming-soon':
      return (
        <div className={styles.comingSoon}>
          <h4 className={styles.comingSoonTitle}>{section.title}</h4>
          <p className={styles.comingSoonText}>
            🚧 More content is currently under development for this section. Check back soon for updates!
          </p>
        </div>
      )

    default:
      return null
  }
}
export default ContentBlock;
