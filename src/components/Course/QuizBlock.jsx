import React, { useState } from 'react'
import { FiCheckCircle, FiXCircle, FiArrowRight, FiRotateCcw } from 'react-icons/fi'
import { Card } from '../Card/Card'
import { Button } from '../Button/Button'
import { useProgress } from '../../context/ProgressContext'
import styles from './QuizBlock.module.css'

export function QuizBlock({ quiz = [], lessonId }) {
  const { saveQuizScore } = useProgress()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [quizComplete, setQuizComplete] = useState(false)

  if (!quiz || quiz.length === 0) return null

  const currentQuestion = quiz[currentQuestionIndex]

  const handleOptionSelect = (index) => {
    if (isAnswered) return
    setSelectedOption(index)
  }

  const handleSubmit = () => {
    if (selectedOption === null || isAnswered) return
    
    const correct = selectedOption === currentQuestion.correct
    if (correct) {
      setScore(s => s + 1)
    }
    
    setIsAnswered(true)
  }

  const handleNext = () => {
    if (currentQuestionIndex + 1 < quiz.length) {
      setCurrentQuestionIndex(prev => prev + 1)
      setSelectedOption(null)
      setIsAnswered(false)
    } else {
      setQuizComplete(true)
      saveQuizScore(lessonId, score + (selectedOption === currentQuestion.correct ? 1 : 0))
    }
  }

  const handleReset = () => {
    setCurrentQuestionIndex(0)
    setSelectedOption(null)
    setIsAnswered(false)
    setScore(0)
    setQuizComplete(false)
  }

  return (
    <Card className={styles.quizCard} hoverEffect={false}>
      {!quizComplete ? (
        <div className={styles.quizFlow}>
          <div className={styles.header}>
            <span className={styles.label}>Chapter Assessment</span>
            <span className={styles.progress}>
              Question {currentQuestionIndex + 1} of {quiz.length}
            </span>
          </div>

          <h3 className={styles.question}>{currentQuestion.question}</h3>

          <div className={styles.optionsList}>
            {currentQuestion.options.map((option, idx) => {
              let optionClass = styles.option
              if (selectedOption === idx) optionClass += ` ${styles.selected}`
              if (isAnswered) {
                if (idx === currentQuestion.correct) {
                  optionClass += ` ${styles.correct}`
                } else if (selectedOption === idx) {
                  optionClass += ` ${styles.incorrect}`
                } else {
                  optionClass += ` ${styles.dimmed}`
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleOptionSelect(idx)}
                  className={optionClass}
                  disabled={isAnswered}
                >
                  <span className={styles.optionLetter}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className={styles.optionText}>{option}</span>
                </button>
              )
            })}
          </div>

          {isAnswered && (
            <div className={`${styles.feedback} ${selectedOption === currentQuestion.correct ? styles.feedbackSuccess : styles.feedbackError}`}>
              <div className={styles.feedbackTitle}>
                {selectedOption === currentQuestion.correct ? (
                  <>
                    <FiCheckCircle /> <span>Correct Answer!</span>
                  </>
                ) : (
                  <>
                    <FiXCircle /> <span>Incorrect</span>
                  </>
                )}
              </div>
              <p className={styles.explanation}>{currentQuestion.explanation}</p>
            </div>
          )}

          <div className={styles.actions}>
            {!isAnswered ? (
              <Button
                onClick={handleSubmit}
                disabled={selectedOption === null}
                variant="primary"
                className={styles.actionBtn}
              >
                Submit Answer
              </Button>
            ) : (
              <Button
                onClick={handleNext}
                variant="secondary"
                icon={FiArrowRight}
                iconPosition="right"
                className={styles.actionBtn}
              >
                {currentQuestionIndex + 1 === quiz.length ? 'Finish Quiz' : 'Next Question'}
              </Button>
            )}
          </div>
        </div>
      ) : (
        <div className={styles.resultView}>
          <div className={styles.resultCircle}>
            <span className={styles.resultScore}>
              {score} / {quiz.length}
            </span>
            <span className={styles.resultLabel}>Correct</span>
          </div>
          <h3 className={styles.resultTitle}>
            {score === quiz.length
              ? '✨ Perfect Score! You Mastered It!'
              : score >= quiz.length / 2
              ? '👍 Good Job! Keep Learning!'
              : '📖 We recommend reviewing the module again.'}
          </h3>
          <p className={styles.resultText}>
            You scored {Math.round((score / quiz.length) * 100)}% on the assessment.
          </p>
          <div className={styles.resultActions}>
            <Button onClick={handleReset} variant="outline" icon={FiRotateCcw}>
              Retry Quiz
            </Button>
          </div>
        </div>
      )}
    </Card>
  )
}
export default QuizBlock;
