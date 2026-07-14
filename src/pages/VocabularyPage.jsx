import React, { useState, useMemo } from 'react'
import { FiSearch, FiBookOpen, FiBookmark, FiTag, FiTrendingUp } from 'react-icons/fi'
import { vocabularyWords, getAllLetters } from '../data/lessons/vocabulary'
import { Card } from '../components/Card/Card'
import { Badge } from '../components/Badge/Badge'
import styles from './VocabularyPage.module.css'

export function VocabularyPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedLetter, setSelectedLetter] = useState('ALL')
  const [selectedDifficulty, setSelectedDifficulty] = useState('ALL')

  const letters = useMemo(() => ['ALL', ...getAllLetters()], [])

  // Filtered Vocabulary items
  const filteredWords = useMemo(() => {
    return vocabularyWords.filter(item => {
      const matchesSearch =
        item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.definition.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.example.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesLetter = selectedLetter === 'ALL' || item.letter === selectedLetter
      const matchesDifficulty = selectedDifficulty === 'ALL' || item.difficulty === selectedDifficulty

      return matchesSearch && matchesLetter && matchesDifficulty
    })
  }, [searchQuery, selectedLetter, selectedDifficulty])

  return (
    <div className={`${styles.wrapper} page-wrapper`}>
      <section className={styles.headerSection}>
        <div className="container text-center">
          <h1 className={styles.title}>AI Prompting Glossary</h1>
          <p className={styles.subtitle}>
            Quickly lookup definitions, parameters, safety policies, and design patterns.
          </p>

          {/* Filters controls bar */}
          <div className={styles.searchBarWrapper}>
            <div className={styles.searchBar}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search over 200+ vocabulary terms..."
                className={styles.searchInput}
              />
            </div>
          </div>

          <div className={styles.difficultyFilters}>
            {['ALL', 'beginner', 'intermediate', 'advanced'].map(diff => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`${styles.filterBtn} ${selectedDifficulty === diff ? styles.activeFilter : ''}`}
              >
                {diff === 'ALL' ? 'All Levels' : diff}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.mainSection}>
        <div className="container">
          <div className={styles.layoutGrid}>
            {/* Sticky Letter Sidebar selector */}
            <aside className={styles.sidebar}>
              <div className={styles.sidebarHeader}>Alphabet Filter</div>
              <div className={styles.letterList}>
                {letters.map(char => (
                  <button
                    key={char}
                    onClick={() => setSelectedLetter(char)}
                    className={`${styles.letterBtn} ${selectedLetter === char ? styles.activeLetter : ''}`}
                  >
                    {char}
                  </button>
                ))}
              </div>
            </aside>

            {/* List Grid View */}
            <div className={styles.vocabArea}>
              <div className={styles.resultsInfo}>
                Showing <strong>{filteredWords.length}</strong> terms
              </div>

              {filteredWords.length > 0 ? (
                <div className={styles.vocabGrid}>
                  {filteredWords.map(item => (
                    <Card key={item.id} className={styles.vocabCard} hoverEffect={true}>
                      <div className={styles.cardTop}>
                        <div className={styles.termHeader}>
                          <h3 className={styles.word}>{item.word}</h3>
                          <Badge variant={item.difficulty} size="sm">
                            {item.difficulty}
                          </Badge>
                        </div>
                        <Badge variant={item.importance === 'critical' ? 'error' : item.importance === 'high' ? 'warning' : 'primary'} size="sm" className={styles.importanceBadge}>
                          {item.importance}
                        </Badge>
                      </div>

                      <p className={styles.definition}>{item.definition}</p>

                      {item.example && (
                        <div className={styles.exampleBlock}>
                          <span className={styles.exampleLabel}>Example Scenario:</span>
                          <p className={styles.exampleText}>{item.example}</p>
                        </div>
                      )}

                      <div className={styles.cardFooter}>
                        <div className={styles.related}>
                          <FiBookmark className={styles.footerIcon} />
                          <div className={styles.relatedTerms}>
                            {item.relatedTerms.map((term, idx) => (
                              <span key={idx} className={styles.relatedBadge}>
                                {term}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className={styles.noResults}>
                  <div className={styles.noResultsIcon}>🔍</div>
                  <h3>No terms match your search filters</h3>
                  <p>Try refining your query, changing the difficulty level, or resetting the letter filter.</p>
                  <button
                    onClick={() => {
                      setSearchQuery('')
                      setSelectedLetter('ALL')
                      setSelectedDifficulty('ALL')
                    }}
                    className={styles.resetBtn}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
export default VocabularyPage;
