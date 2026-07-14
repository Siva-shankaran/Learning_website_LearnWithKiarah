import React from 'react'
import { motion } from 'framer-motion'
import styles from './Card.module.css'

export function Card({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  glass = false,
  ...props
}) {
  const cardClass = `${styles.card} ${glass ? styles.glass : ''} ${
    hoverEffect ? styles.hoverable : ''
  } ${className}`

  if (onClick) {
    return (
      <motion.div
        className={cardClass}
        onClick={onClick}
        whileHover={hoverEffect ? { y: -6, scale: 1.01 } : {}}
        whileTap={hoverEffect ? { scale: 0.99 } : {}}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        role="button"
        tabIndex={0}
        {...props}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={cardClass} {...props}>
      {children}
    </div>
  )
}
export default Card;
