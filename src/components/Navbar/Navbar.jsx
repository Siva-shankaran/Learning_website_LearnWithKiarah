import React, { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { FiSun, FiMoon, FiMenu, FiX } from 'react-icons/fi'
import { useTheme } from '../../context/ThemeContext'
import { useProgress } from '../../context/ProgressContext'
import { useSearch } from '../../context/SearchContext'
import { SearchBar } from '../SearchBar/SearchBar'
import { ProgressBar } from '../ProgressBar/ProgressBar'
import { BearMascot } from '../../svg/BearMascot'
import { getAllLessons } from '../../data/lessons/roadmap'
import styles from './Navbar.module.css'

export function Navbar({ onMenuToggle, isMobileMenuOpen }) {
  const { isDark, toggleTheme } = useTheme()
  const { getOverallProgress } = useProgress()
  const { openSearch } = useSearch()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const allLessons = getAllLessons()
  const progressPercent = getOverallProgress(allLessons.length)

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.navbarScrolled : ''}`}>
      {/* Top progress indicator showing learning path status */}
      <ProgressBar progress={progressPercent} height={3} animated={false} />

      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <BearMascot size={32} />
          <span className={styles.logoText}>
            LearnWith<span>Kiarah</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className={styles.desktopNav}>
          <NavLink to="/" className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}>
            Home
          </NavLink>
          <NavLink to="/prompt-engineering" className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}>
            Roadmap
          </NavLink>
          <NavLink to="/prompt-engineering/vocabulary" className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}>
            Vocabulary
          </NavLink>
          <NavLink to="/prompt-engineering/examples" className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}>
            Examples
          </NavLink>
          <NavLink to="/prompt-engineering/flows" className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}>
            Flows
          </NavLink>
          <NavLink to="/prompt-engineering/real-world" className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}>
            Real World
          </NavLink>
          <NavLink to="/construction" className={({ isActive }) => (isActive ? styles.activeLink : styles.link)}>
            Resources
          </NavLink>
        </nav>

        {/* Quick action controls (Search, Theme, Menu) */}
        <div className={styles.actions}>
          <SearchBar className={styles.desktopSearch} />

          <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle dark mode">
            {isDark ? <FiSun /> : <FiMoon />}
          </button>

          <button onClick={onMenuToggle} className={styles.menuBtn} aria-label="Toggle mobile menu">
            {isMobileMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  )
}
export default Navbar;
