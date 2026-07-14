import React from 'react'
import { Link } from 'react-router-dom'
import styles from './Button.module.css'

export function Button({
  children,
  to,
  href,
  variant = 'primary', // primary | secondary | outline | ghost
  size = 'md', // sm | md | lg
  onClick,
  className = '',
  disabled = false,
  type = 'button',
  icon: Icon,
  iconPosition = 'left',
  ...props
}) {
  const buttonClass = `${styles.btn} ${styles[variant]} ${styles[size]} ${className}`

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className={styles.iconLeft} />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className={styles.iconRight} />}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={buttonClass} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button
      type={type}
      className={buttonClass}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {content}
    </button>
  )
}
export default Button;
