import { createContext, useContext, useState, useCallback, useMemo } from 'react'

const SearchContext = createContext(null)

export function SearchProvider({ children }) {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [filters, setFilters] = useState({
    type: 'all', // all | lesson | vocab | example
  })

  const openSearch = useCallback(() => setIsOpen(true), [])
  const closeSearch = useCallback(() => { setIsOpen(false); setQuery('') }, [])
  const toggleSearch = useCallback(() => setIsOpen(o => !o), [])

  const clearQuery = useCallback(() => setQuery(''), [])

  const highlight = useCallback((text, q) => {
    if (!q.trim()) return text
    const regex = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi')
    return text.replace(regex, '<mark>$1</mark>')
  }, [])

  const value = useMemo(() => ({
    query,
    setQuery,
    isOpen,
    openSearch,
    closeSearch,
    toggleSearch,
    clearQuery,
    filters,
    setFilters,
    highlight,
  }), [query, isOpen, filters, openSearch, closeSearch, toggleSearch, clearQuery, highlight])

  return (
    <SearchContext.Provider value={value}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used within SearchProvider')
  return ctx
}
