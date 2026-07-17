import React, { useState } from 'react'
import { Card } from '../Card/Card'
import { Button } from '../Button/Button'
import { FiPlay, FiSettings, FiCopy, FiCheck } from 'react-icons/fi'
import styles from './InteractivePlayground.module.css'

export function InteractivePlayground({ lessonId }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = (text) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // ── WIDGET 1: Tokenizer Simulator (foundations-01) ──
  const TokenSimulator = () => {
    const [text, setText] = useState('Jupiter is far from Earth!')
    
    // Simple mock tokenization rules
    const getTokens = (input) => {
      if (!input) return []
      const words = input.trim().split(/\s+/)
      return words.flatMap((word, idx) => {
        // Mock subword split for specific words
        const cleaned = word.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"")
        const punctuation = word.slice(cleaned.length)
        let parts = []
        
        if (cleaned.toLowerCase() === 'jupiter') {
          parts = [{ chunk: 'Jupi', id: 13904 }, { chunk: 'ter', id: 492 }]
        } else if (cleaned.toLowerCase() === 'earth') {
          parts = [{ chunk: 'Ear', id: 703 }, { chunk: 'th', id: 298 }]
        } else if (cleaned.length > 5) {
          const mid = Math.floor(cleaned.length / 2)
          parts = [
            { chunk: cleaned.slice(0, mid), id: Math.floor(Math.random() * 800) + 100 },
            { chunk: cleaned.slice(mid), id: Math.floor(Math.random() * 800) + 900 }
          ]
        } else {
          parts = [{ chunk: cleaned, id: Math.floor(Math.random() * 9000) + 1000 }]
        }

        if (punctuation) {
          parts.push({ chunk: punctuation, id: 981 })
        }
        return parts
      })
    }

    const tokens = getTokens(text)

    return (
      <div className={styles.playgroundBody}>
        <div className={styles.controlGroup}>
          <label className={styles.label}>Type something to tokenize:</label>
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className={styles.input}
          />
        </div>

        <div className={styles.tokenDisplayGrid}>
          {tokens.map((tok, idx) => (
            <div key={idx} className={styles.tokenCard} style={{ borderColor: `hsl(${tok.id % 360}, 70%, 60%)` }}>
              <div className={styles.tokenChunk}>{tok.chunk}</div>
              <div className={styles.tokenId}>{tok.id}</div>
            </div>
          ))}
        </div>

        <div className={styles.metricsRow}>
          <span>Token Count: <strong>{tokens.length}</strong></span>
          <span>Character Count: <strong>{text.length}</strong></span>
          <span>Avg Char / Token: <strong>{tokens.length ? (text.length / tokens.length).toFixed(1) : 0}</strong></span>
        </div>
      </div>
    )
  }

  // ── WIDGET 2: Coordinate Space Slider (foundations-02) ──
  const CoordinateSpaceSimulator = () => {
    const [royalty, setRoyalty] = useState(50)
    const [masculinity, setMasculinity] = useState(50)

    // Calculate nearest word based on proximity in mock vector values
    const words = [
      { name: 'King', r: 90, m: 90 },
      { name: 'Queen', r: 90, m: 10 },
      { name: 'Prince', r: 75, m: 80 },
      { name: 'Princess', r: 75, m: 20 },
      { name: 'Man', r: 10, m: 90 },
      { name: 'Woman', r: 10, m: 10 },
      { name: 'Boy', r: 5, m: 75 },
      { name: 'Girl', r: 5, m: 25 },
    ]

    const getNearestWord = () => {
      let nearest = words[0]
      let minDist = Infinity
      words.forEach(w => {
        const dist = Math.sqrt(Math.pow(w.r - royalty, 2) + Math.pow(w.m - masculinity, 2))
        if (dist < minDist) {
          minDist = dist
          nearest = w
        }
      })
      return nearest.name
    }

    return (
      <div className={styles.playgroundBody}>
        <div className={styles.slidersGrid}>
          <div className={styles.controlGroup}>
            <label className={styles.label}>Royalty Axis: {royalty}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={royalty}
              onChange={(e) => setRoyalty(parseInt(e.target.value))}
              className={styles.slider}
            />
          </div>
          <div className={styles.controlGroup}>
            <label className={styles.label}>Gender Axis (Masculinity): {masculinity}%</label>
            <input
              type="range"
              min="0"
              max="100"
              value={masculinity}
              onChange={(e) => setMasculinity(parseInt(e.target.value))}
              className={styles.slider}
            />
          </div>
        </div>

        <div className={styles.vectorResultBox}>
          <div className={styles.coordinatesTag}>
            Coordinates: <code>[{ (royalty/100).toFixed(2) }, { (masculinity/100).toFixed(2) }]</code>
          </div>
          <div className={styles.vectorWordMatch}>
            Nearest concept match: <strong className={styles.matchedConceptWord}>{getNearestWord()}</strong>
          </div>
        </div>
      </div>
    )
  }

  // ── WIDGET 3: Attention Focus Shifter (foundations-03) ──
  const AttentionSimulator = () => {
    const [context, setContext] = useState('river') // river or money

    return (
      <div className={styles.playgroundBody}>
        <div className={styles.toggleRow}>
          <button
            onClick={() => setContext('river')}
            className={`${styles.toggleBtn} ${context === 'river' ? styles.toggleBtnActive : ''}`}
          >
            "The bank of the river"
          </button>
          <button
            onClick={() => setContext('money')}
            className={`${styles.toggleBtn} ${context === 'money' ? styles.toggleBtnActive : ''}`}
          >
            "The bank of the city"
          </button>
        </div>

        <div className={styles.attentionGrid}>
          <div className={styles.wordCard}>
            <span className={styles.sourceWord}>bank</span>
            <span className={styles.attentionArrow}>──►</span>
          </div>

          <div className={styles.attentionWeightsList}>
            <div className={styles.attentionRow}>
              <span>{context === 'river' ? 'river (water/flow)' : 'city (money/finance)'}</span>
              <div className={styles.progressBarWrapper}>
                <div
                  className={styles.progressBarFill}
                  style={{ width: '85%', backgroundColor: '#6366F1' }}
                />
              </div>
              <span>85% weight</span>
            </div>

            <div className={styles.attentionRow}>
              <span>{context === 'river' ? 'city' : 'river'}</span>
              <div className={styles.progressBarWrapper}>
                <div
                  className={styles.progressBarFill}
                  style={{ width: '8%', backgroundColor: 'var(--color-border)' }}
                />
              </div>
              <span>8% weight</span>
            </div>

            <div className={styles.attentionRow}>
              <span>the/of (grammatical noise)</span>
              <div className={styles.progressBarWrapper}>
                <div
                  className={styles.progressBarFill}
                  style={{ width: '7%', backgroundColor: 'var(--color-border)' }}
                />
              </div>
              <span>7% weight</span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // ── WIDGET 4: Temperature & Top-P Sampling (foundations-04) ──
  const SamplingSimulator = () => {
    const [temp, setTemp] = useState(0.5)
    const [topP, setTopP] = useState(0.8)

    const getSimulatedOutputs = () => {
      if (temp < 0.2) {
        return [
          'The capital of France is Paris. (Confidence: 99%)',
          'The capital of France is Paris. (Confidence: 99%)',
          'The capital of France is Paris. (Confidence: 99%)'
        ]
      } else if (temp > 0.8) {
        return [
          'The capital of France... well, historical archives point to Paris, though some might argue! (Confidence: 45%)',
          'Paris is the heart of France, famously containing the Eiffel Tower! (Confidence: 30%)',
          'Undeniably Paris, a cultural hub for Europe. (Confidence: 25%)'
        ]
      } else {
        return [
          'The capital of France is Paris. (Confidence: 85%)',
          'Paris is the capital city of France. (Confidence: 10%)',
          'Paris is the capital of France. (Confidence: 5%)'
        ]
      }
    }

    return (
      <div className={styles.playgroundBody}>
        <div className={styles.slidersGrid}>
          <div className={styles.controlGroup}>
            <label className={styles.label}>Temperature: {temp}</label>
            <input
              type="range"
              min="0.1"
              max="1.2"
              step="0.1"
              value={temp}
              onChange={(e) => setTemp(parseFloat(e.target.value))}
              className={styles.slider}
            />
            <span className={styles.helpText}>{temp < 0.3 ? 'Determinism / Strict Logic' : temp > 0.8 ? 'High Creativity / Randomness' : 'Balanced'}</span>
          </div>

          <div className={styles.controlGroup}>
            <label className={styles.label}>Top-P (Nucleus Cutoff): {topP}</label>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={topP}
              onChange={(e) => setTopP(parseFloat(e.target.value))}
              className={styles.slider}
            />
            <span className={styles.helpText}>Discard candidate tokens below cumulative {Math.round((1 - topP) * 100)}% tail.</span>
          </div>
        </div>

        <div className={styles.completionsBox}>
          <label className={styles.completionsLabel}>Simulated Next Word Outputs:</label>
          <ul className={styles.completionsList}>
            {getSimulatedOutputs().map((out, idx) => (
              <li key={idx} className={styles.completionItem}>{out}</li>
            ))}
          </ul>
        </div>
      </div>
    )
  }

  // ── WIDGET 5: Prompt Assembly Laboratory (structures-01) ──
  const PromptBuilderSimulator = () => {
    const [includeRole, setIncludeRole] = useState(true)
    const [includeContext, setIncludeContext] = useState(true)
    const [includeConstraints, setIncludeConstraints] = useState(true)
    const [includeFormat, setIncludeFormat] = useState(true)

    const taskText = 'Write a code review analysis of the database query optimization patch.'
    const roleText = 'You are a Senior Staff Database Reliability Engineer.'
    const contextText = 'Context: The patch addresses high latency on production MySQL tables by adding composite indexes on columns (user_id, status).'
    const constraintsText = 'Constraints: Never recommend indexes larger than 3 columns, and limit response to under 150 words.'
    const formatText = 'Output format: Provide review in clear JSON with fields: "approved", "reasons", "risk_level".'

    const getFinalPrompt = () => {
      let promptArr = []
      if (includeRole) promptArr.push(roleText)
      if (includeContext) promptArr.push(contextText)
      promptArr.push(taskText)
      if (includeConstraints) promptArr.push(constraintsText)
      if (includeFormat) promptArr.push(formatText)
      return promptArr.join('\n\n')
    }

    return (
      <div className={styles.playgroundBody}>
        <div className={styles.builderControls}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" checked={includeRole} onChange={(e) => setIncludeRole(e.target.checked)} />
            <span>Role / Persona</span>
          </label>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" checked={includeContext} onChange={(e) => setIncludeContext(e.target.checked)} />
            <span>Context Data</span>
          </label>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" checked={includeConstraints} onChange={(e) => setIncludeConstraints(e.target.checked)} />
            <span>Constraints</span>
          </label>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" checked={includeFormat} onChange={(e) => setIncludeFormat(e.target.checked)} />
            <span>Output Format</span>
          </label>
        </div>

        <div className={styles.composedPromptBox}>
          <div className={styles.boxHeader}>
            <span>Generated Prompt Template</span>
            <button
              onClick={() => handleCopy(getFinalPrompt())}
              className={styles.copyBtn}
            >
              {copied ? <FiCheck /> : <FiCopy />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <pre className={styles.promptCodeArea}>{getFinalPrompt()}</pre>
        </div>
      </div>
    )
  }

  // ── WIDGET 6: Zero vs Few-Shot Tuning (structures-02) ──
  const ShotSimulator = () => {
    const [shotType, setShotType] = useState('zero')
    const [isTesting, setIsTesting] = useState(false)
    const [confidence, setConfidence] = useState(0)

    const runTest = () => {
      setIsTesting(true)
      setConfidence(0)
      let count = 0
      const limit = shotType === 'zero' ? 62 : 94
      const interval = setInterval(() => {
        count += 4
        if (count >= limit) {
          setConfidence(limit)
          setIsTesting(false)
          clearInterval(interval)
        } else {
          setConfidence(count)
        }
      }, 30)
    }

    return (
      <div className={styles.playgroundBody}>
        <div className={styles.toggleRow}>
          <button
            onClick={() => { setShotType('zero'); setConfidence(0); }}
            className={`${styles.toggleBtn} ${shotType === 'zero' ? styles.toggleBtnActive : ''}`}
          >
            Zero-Shot Prompt
          </button>
          <button
            onClick={() => { setShotType('few'); setConfidence(0); }}
            className={`${styles.toggleBtn} ${shotType === 'few' ? styles.toggleBtnActive : ''}`}
          >
            Few-Shot (3 Examples)
          </button>
        </div>

        <div className={styles.shotResultWrapper}>
          <Button onClick={runTest} disabled={isTesting} icon={FiPlay} size="md">
            {isTesting ? 'Running inference...' : 'Evaluate Inference Accuracy'}
          </Button>

          {(confidence > 0 || isTesting) && (
            <div className={styles.shotStats}>
              <span>AI Classifier Alignment: <strong>{confidence}%</strong></span>
              <div className={styles.progressBarWrapper}>
                <div
                  className={styles.progressBarFill}
                  style={{
                    width: `${confidence}%`,
                    backgroundColor: confidence > 80 ? '#10B981' : '#F59E0B'
                  }}
                />
              </div>
              <span className={styles.helpText}>
                {shotType === 'zero'
                  ? 'Lower accuracy due to context ambiguity.'
                  : 'High accuracy due to clear formatting and examples.'}
              </span>
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── WIDGET 7: Chain of Thought Solver (structures-03) ──
  const CoTSimulator = () => {
    const [enableCoT, setEnableCoT] = useState(false)
    const [isRunning, setIsRunning] = useState(false)
    const [steps, setSteps] = useState([])

    const runProblem = () => {
      setIsRunning(true)
      setSteps([])
      
      const reasoningSteps = [
        'Parsing Math Query: "A locker has 20 apples. John takes 5. The remaining is divided into 3 boxes. How many per box?"',
        'Direct inference output: "Answer is 5"',
        'Let\'s think step by step...',
        'Step 1: John takes 5 apples, leaving 20 - 5 = 15 apples.',
        'Step 2: The remaining 15 apples are divided into 3 boxes.',
        'Step 3: 15 divided by 3 = 5 apples per box.',
        'Inference output: "Answer is 5"'
      ]

      if (!enableCoT) {
        setTimeout(() => {
          setSteps([reasoningSteps[0], 'Computing output immediately...', 'Final response: "Answer: 6" (Wrong, hallucinated calculation)'])
          setIsRunning(false)
        }, 1000)
      } else {
        let i = 0
        const interval = setInterval(() => {
          if (i < reasoningSteps.length) {
            setSteps(prev => [...prev, reasoningSteps[i]])
            i++
          } else {
            clearInterval(interval)
            setSteps(prev => [...prev, 'Final Response: "Answer: 5" (100% Accurate)'])
            setIsRunning(false)
          }
        }, 800)
      }
    }

    return (
      <div className={styles.playgroundBody}>
        <div className={styles.toggleRow}>
          <button
            onClick={() => setEnableCoT(false)}
            className={`${styles.toggleBtn} ${!enableCoT ? styles.toggleBtnActive : ''}`}
          >
            Direct Inference (Standard)
          </button>
          <button
            onClick={() => setEnableCoT(true)}
            className={`${styles.toggleBtn} ${enableCoT ? styles.toggleBtnActive : ''}`}
          >
            CoT Reasoning ("Think step-by-step")
          </button>
        </div>

        <div className={styles.shotResultWrapper}>
          <Button onClick={runProblem} disabled={isRunning} icon={FiPlay} size="md">
            {isRunning ? 'Solving...' : 'Run Math Challenge'}
          </Button>

          {steps.length > 0 && (
            <div className={styles.cotLog}>
              <div className={styles.cotLogHeader}>AI Reasoning Logs</div>
              <ul className={styles.cotLogList}>
                {steps.map((step, idx) => (
                  <li key={idx} className={styles.cotLogItem} style={{
                    color: step.includes('Wrong') ? '#EF4444' : step.includes('Accurate') ? '#10B981' : 'var(--color-text)'
                  }}>
                    {step}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    )
  }

  // Render appropriate interactive playground
  const renderWidget = () => {
    switch (lessonId) {
      case 'foundations-01': return <TokenSimulator />
      case 'foundations-02': return <CoordinateSpaceSimulator />
      case 'foundations-03': return <AttentionSimulator />
      case 'foundations-04': return <SamplingSimulator />
      case 'structures-01': return <PromptBuilderSimulator />
      case 'structures-02': return <ShotSimulator />
      case 'structures-03': return <CoTSimulator />
      default:
        return (
          <div className={styles.placeholderPlayground}>
            <span>🚀 Playground controls are active on previous modules. Interactive code sandboxes coming soon for advanced features.</span>
          </div>
        )
    }
  }

  return (
    <Card className={styles.container} hoverEffect={false}>
      <header className={styles.header}>
        <div className={styles.headerTitleGroup}>
          <FiSettings className={styles.iconSettings} />
          <h3>Interactive Concept Playground</h3>
        </div>
        <p className={styles.headerDesc}>Play with model settings below to see how the diagram concepts react in real-time.</p>
      </header>
      <div className={styles.innerWidget}>
        {renderWidget()}
      </div>
    </Card>
  )
}
export default InteractivePlayground;
