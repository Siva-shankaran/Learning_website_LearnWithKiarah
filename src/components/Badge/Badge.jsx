import React from 'react'
import styles from './Badge.module.css'

export function Badge({
  children,
  variant = 'default', // default | primary | success | warning | error | info | beginner | intermediate | advanced
  size = 'md', // sm | md
  className = '',
  ...props
}) {
  return (
    <span
      className={`${styles.badge} ${styles[variant]} ${styles[size]} ${className}`}
      {...props}
    >
      {children}
    </span>
  )
}
export default Badge;
