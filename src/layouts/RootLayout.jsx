import React, { useState } from 'react'
import { Outlet, NavLink } from 'react-router-dom'
import { Navbar } from '../components/Navbar/Navbar'
import { MobileNav } from '../components/Navbar/MobileNav'
import { LoadingScreen } from '../components/LoadingScreen/LoadingScreen'
import { useSearch } from '../context/SearchContext'
import { useLocalStorage } from '../hooks/useLocalStorage'
import { FiX, FiSearch } from 'react-icons/fi'
import styles from './RootLayout.module.css'

export function RootLayout() {
  const [loading, setLoading] = useLocalStorage('lwk-initial-load', true)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { query, setQuery, closeSearch } = useSearch()

  const handleMenuToggle = () => {
    setIsMobileMenuOpen(prev => !prev)
  }

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <div className={styles.appShell}>
          <Navbar onMenuToggle={handleMenuToggle} isMobileMenuOpen={isMobileMenuOpen} />

          {/* Mobile slide-out overlay drawer */}
          {isMobileMenuOpen && (
            <div className={styles.mobileDrawer} onClick={() => setIsMobileMenuOpen(false)}>
              <div className={styles.drawerContent} onClick={(e) => e.stopPropagation()}>
                <div className={styles.drawerHeader}>
                  <h3>Navigation</h3>
                  <button onClick={() => setIsMobileMenuOpen(false)} className={styles.closeDrawerBtn}>
                    <FiX />
                  </button>
                </div>
                <nav className={styles.drawerNav}>
                  <NavLink to="/" className={({ isActive }) => (isActive ? styles.drawerActive : styles.drawerLink)} onClick={handleLinkClick}>
                    Home
                  </NavLink>
                  <NavLink to="/prompt-engineering" className={({ isActive }) => (isActive ? styles.drawerActive : styles.drawerLink)} onClick={handleLinkClick}>
                    Roadmap
                  </NavLink>
                  <NavLink to="/prompt-engineering/vocabulary" className={({ isActive }) => (isActive ? styles.drawerActive : styles.drawerLink)} onClick={handleLinkClick}>
                    Vocabulary
                  </NavLink>
                  <NavLink to="/prompt-engineering/examples" className={({ isActive }) => (isActive ? styles.drawerActive : styles.drawerLink)} onClick={handleLinkClick}>
                    Examples
                  </NavLink>
                  <NavLink to="/prompt-engineering/flows" className={({ isActive }) => (isActive ? styles.drawerActive : styles.drawerLink)} onClick={handleLinkClick}>
                    Flows
                  </NavLink>
                  <NavLink to="/prompt-engineering/real-world" className={({ isActive }) => (isActive ? styles.drawerActive : styles.drawerLink)} onClick={handleLinkClick}>
                    Real World
                  </NavLink>
                  <NavLink to="/construction" className={({ isActive }) => (isActive ? styles.drawerActive : styles.drawerLink)} onClick={handleLinkClick}>
                    Resources
                  </NavLink>
                </nav>
              </div>
            </div>
          )}

          <main className={styles.mainContent}>
            <Outlet />
          </main>

          <MobileNav />
        </div>
      )}
    </>
  )
}
export default RootLayout;
