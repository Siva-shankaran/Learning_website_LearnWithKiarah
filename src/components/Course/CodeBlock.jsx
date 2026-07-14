import React, { useState } from 'react'
import { FiCopy, FiCheck } from 'react-icons/fi'
import styles from './CodeBlock.module.css'

export function CodeBlock({ code, language = 'plaintext', title }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <span className={styles.lang}>{title || language}</span>
        <button onClick={handleCopy} className={styles.copyBtn} aria-label="Copy code">
          {copied ? <FiCheck className={styles.checkIcon} /> : <FiCopy />}
          <span>{copied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>
      <div className={styles.codeContainer}>
        <pre className={styles.pre}>
          <code className={styles.code}>{code}</code>
        </pre>
      </div>
    </div>
  )
}
export default CodeBlock;
