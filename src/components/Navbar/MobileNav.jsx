import React from 'react'
import { NavLink } from 'react-router-dom'
import { FiHome, FiMap, FiBookOpen, FiPlay, FiUsers } from 'react-icons/fi'
import styles from './MobileNav.module.css'

export function MobileNav() {
  return (
    <nav className={styles.mobileNav}>
      <NavLink to="/" className={({ isActive }) => (isActive ? styles.activeItem : styles.item)}>
        <FiHome className={styles.icon} />
        <span>Home</span>
      </NavLink>
      <NavLink to="/prompt-engineering" className={({ isActive }) => (isActive ? styles.activeItem : styles.item)}>
        <FiMap className={styles.icon} />
        <span>Roadmap</span>
      </NavLink>
      <NavLink to="/prompt-engineering/vocabulary" className={({ isActive }) => (isActive ? styles.activeItem : styles.item)}>
        <FiBookOpen className={styles.icon} />
        <span>Vocab</span>
      </NavLink>
      <NavLink to="/prompt-engineering/flows" className={({ isActive }) => (isActive ? styles.activeItem : styles.item)}>
        <FiPlay className={styles.icon} />
        <span>Flows</span>
      </NavLink>
      <NavLink to="/prompt-engineering/real-world" className={({ isActive }) => (isActive ? styles.activeItem : styles.item)}>
        <FiUsers className={styles.icon} />
        <span>Cases</span>
      </NavLink>
    </nav>
  )
}
export default MobileNav;
