import React from 'react'
import { Link } from 'react-router-dom'
import { FiSearch, FiBook, FiCpu, FiTag, FiBookOpen } from 'react-icons/fi'
import { useSearch } from '../context/SearchContext'
import { searchWords } from '../data/lessons/vocabulary'
import { promptExamples } from '../data/lessons/examples'
import { getAllLessons } from '../data/lessons/roadmap'
import { Card } from '../components/Card/Card'
import { Badge } from '../components/Badge/Badge'
import styles from './SearchPage.module.css'

export function SearchPage() {
  const { query, highlight } = useSearch()

  // Perform search calculations
  const vocabResults = query ? searchWords(query) : []
  const exampleResults = query
    ? promptExamples.filter(
        item =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.prompt.toLowerCase().includes(query.toLowerCase()) ||
          item.tags.some(t => t.toLowerCase().includes(query.toLowerCase()))
      )
    : []

  const lessonResults = query
    ? getAllLessons().filter(
        item =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(query.toLowerCase())
      )
    : []

  const totalResults = vocabResults.length + exampleResults.length + lessonResults.length

  return (
    <div className={`${styles.wrapper} page-wrapper`}>
      <section className={styles.headerSection}>
        <div className="container text-center">
          <h1 className={styles.title}>Global Search Results</h1>
          <p className={styles.subtitle}>
            Found {totalResults} matches for "<strong>{query || ''}</strong>"
          </p>
        </div>
      </section>

      <section className={styles.resultsSection}>
        <div className="container container--narrow">
          {totalResults > 0 ? (
            <div className={styles.resultsGrid}>
              {/* Lesson Matches */}
              {lessonResults.length > 0 && (
                <div className={styles.categoryBlock}>
                  <h3 className={styles.categoryHeader}>
                    <FiBookOpen /> <span>Lesson Chapters ({lessonResults.length})</span>
                  </h3>
                  <div className={styles.resultsList}>
                    {lessonResults.map(item => (
                      <Link key={item.id} to={`/prompt-engineering/${item.module}/${item.id}`}>
                        <Card className={styles.resultCard} hoverEffect={true}>
                          <h4
                            className={styles.cardTitle}
                            dangerouslySetInnerHTML={{ __html: highlight(item.title, query) }}
                          />
                          <p
                            className={styles.cardDesc}
                            dangerouslySetInnerHTML={{ __html: highlight(item.subtitle, query) }}
                          />
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Vocabulary Matches */}
              {vocabResults.length > 0 && (
                <div className={styles.categoryBlock}>
                  <h3 className={styles.categoryHeader}>
                    <FiBook /> <span>Vocabulary Glossary ({vocabResults.length})</span>
                  </h3>
                  <div className={styles.resultsList}>
                    {vocabResults.map(item => (
                      <Link key={item.id} to="/prompt-engineering/vocabulary">
                        <Card className={styles.resultCard} hoverEffect={true}>
                          <div className={styles.termHeader}>
                            <h4
                              className={styles.cardTitle}
                              dangerouslySetInnerHTML={{ __html: highlight(item.word, query) }}
                            />
                            <Badge variant={item.difficulty} size="sm">
                              {item.difficulty}
                            </Badge>
                          </div>
                          <p
                            className={styles.cardDesc}
                            dangerouslySetInnerHTML={{ __html: highlight(item.definition, query) }}
                          />
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Examples Matches */}
              {exampleResults.length > 0 && (
                <div className={styles.categoryBlock}>
                  <h3 className={styles.categoryHeader}>
                    <FiCpu /> <span>Prompt Templates ({exampleResults.length})</span>
                  </h3>
                  <div className={styles.resultsList}>
                    {exampleResults.map(item => (
                      <Link key={item.id} to="/prompt-engineering/examples">
                        <Card className={styles.resultCard} hoverEffect={true}>
                          <div className={styles.termHeader}>
                            <h4
                              className={styles.cardTitle}
                              dangerouslySetInnerHTML={{ __html: highlight(item.title, query) }}
                            />
                            <Badge variant="beginner" size="sm">
                              {item.model}
                            </Badge>
                          </div>
                          <p className={styles.cardDesc}>
                            Tags:{' '}
                            <span
                              dangerouslySetInnerHTML={{
                                __html: highlight(item.tags.join(', '), query),
                              }}
                            />
                          </p>
                        </Card>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className={styles.noResults}>
              <div className={styles.noResultsIcon}>🔍</div>
              <h3>No matching terms found</h3>
              <p>We couldn't find any lessons, glossary terms, or templates matching your query.</p>
              <Link to="/" className={styles.homeLink}>
                Back to Dashboard
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
export default SearchPage;
