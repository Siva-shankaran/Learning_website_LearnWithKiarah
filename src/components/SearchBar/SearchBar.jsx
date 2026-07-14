import React, { useEffect, useRef } from 'react'
import { FiSearch, FiX } from 'react-icons/fi'
import { useSearch } from '../../context/SearchContext'
import styles from './SearchBar.module.css'

export function SearchBar({ placeholder = 'Search lessons, terms, examples...', className = '' }) {
  const { query, setQuery, isOpen, closeSearch, openSearch } = useSearch()
  const inputRef = useRef(null)

  useEffect(() => {
    // Focus input on search modal open
    if (isOpen && inputRef.current) {
      inputRef.current.focus()
    }
  }, [isOpen])

  // CMD/CTRL + K listener to trigger search
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        openSearch()
      } else if (e.key === 'Escape') {
        closeSearch()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [openSearch, closeSearch])

  return (
    <div className={`${styles.searchWrapper} ${className}`}>
      <div className={styles.searchBar} onClick={openSearch}>
        <FiSearch className={styles.searchIcon} />
        <span className={styles.placeholderText}>{placeholder}</span>
        <kbd className={styles.shortcut}>Ctrl K</kbd>
      </div>

      {isOpen && (
        <div className={styles.modalOverlay} onClick={closeSearch}>
          <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div className={styles.modalHeader}>
              <FiSearch className={styles.modalSearchIcon} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                className={styles.modalInput}
              />
              {query && (
                <button onClick={() => setQuery('')} className={styles.clearBtn} aria-label="Clear search">
                  <FiX />
                </button>
              )}
              <button onClick={closeSearch} className={styles.closeBtn}>
                ESC
              </button>
            </div>
            {query && (
              <div className={styles.helperText}>
                Press <strong>Enter</strong> to view all results for "{query}"
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
export default SearchBar;
