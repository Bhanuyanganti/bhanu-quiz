import React, { useState, useEffect } from 'react'
import './Quiz.css'

const Quiz = ({ subject, onBackToDashboard, onBackToHome }) => {
  // Sample quiz data for different subjects
  const quizData = {
    'Data Structures': [
      {
        id: 1,
        question: 'What is the time complexity of accessing an element in an array?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 0
      },
      {
        id: 2,
        question: 'Which data structure uses LIFO (Last In First Out) principle?',
        options: ['Queue', 'Stack', 'Array', 'Linked List'],
        correctAnswer: 1
      },
      {
        id: 3,
        question: 'What is the worst-case time complexity of Quick Sort?',
        options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
        correctAnswer: 2
      },
      {
        id: 4,
        question: 'Which of the following is a non-linear data structure?',
        options: ['Array', 'Linked List', 'Tree', 'Stack'],
        correctAnswer: 2
      },
      {
        id: 5,
        question: 'What is the space complexity of Merge Sort?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
        correctAnswer: 1
      }
    ],
    'DBMS': [
      {
        id: 1,
        question: 'What does ACID stand for in DBMS?',
        options: [
          'Atomicity, Consistency, Isolation, Durability',
          'Association, Consistency, Integration, Durability',
          'Atomicity, Consistency, Integrity, Durability',
          'Association, Consistency, Isolation, Durability'
        ],
        correctAnswer: 0
      },
      {
        id: 2,
        question: 'Which normal form eliminates transitive dependencies?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        correctAnswer: 2
      },
      {
        id: 3,
        question: 'What is the purpose of a primary key?',
        options: [
          'To improve query performance',
          'To uniquely identify each record in a table',
          'To establish relationships between tables',
          'To sort data in ascending order'
        ],
        correctAnswer: 1
      },
      {
        id: 4,
        question: 'Which SQL command is used to remove a table?',
        options: ['DELETE', 'DROP', 'REMOVE', 'TRUNCATE'],
        correctAnswer: 1
      },
      {
        id: 5,
        question: 'What is a view in SQL?',
        options: [
          'A physical table',
          'A virtual table based on the result-set of an SQL statement',
          'A backup of a table',
          'An index for faster search'
        ],
        correctAnswer: 1
      }
    ],
    'Operating Systems': [
      {
        id: 1,
        question: 'What is the main purpose of an operating system?',
        options: [
          'To manage computer hardware and software resources',
          'To provide internet connectivity',
          'To run applications',
          'To store data permanently'
        ],
        correctAnswer: 0
      },
      {
        id: 2,
        question: 'Which scheduling algorithm provides starvation-free execution?',
        options: ['FCFS', 'SJF', 'Round Robin', 'Priority Scheduling'],
        correctAnswer: 2
      },
      {
        id: 3,
        question: 'What is thrashing in OS?',
        options: [
          'A high paging activity',
          'A process termination',
          'A memory leak',
          'A system crash'
        ],
        correctAnswer: 0
      },
      {
        id: 4,
        question: 'Which of the following is not a deadlock prevention technique?',
        options: [
          'Mutual Exclusion',
          'Hold and Wait',
          'No Preemption',
          'Circular Wait'
        ],
        correctAnswer: 0
      },
      {
        id: 5,
        question: 'What is the role of the kernel in an operating system?',
        options: [
          'User interface management',
          'Core component that manages system resources',
          'File system organization',
          'Network communication'
        ],
        correctAnswer: 1
      }
    ]
  }

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState({})
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes per quiz

  const questions = quizData[subject] || []
  const currentQ = questions[currentQuestion]

  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      handleSubmitQuiz()
    }
  }, [timeLeft])

  const handleOptionSelect = (optionIndex) => {
    if (!showResult) {
      setSelectedOption(optionIndex)
    }
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedOption(answered[currentQuestion + 1] || null)
      setShowResult(false)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
      setSelectedOption(answered[currentQuestion - 1] || null)
      setShowResult(false)
    }
  }

  const handleSubmitAnswer = () => {
    if (selectedOption === null) return

    setAnswered(prev => ({
      ...prev,
      [currentQuestion]: selectedOption
    }))

    if (selectedOption === currentQ.correctAnswer) {
      setScore(prev => prev + 1)
    }

    setShowResult(true)
  }

  const handleSubmitQuiz = () => {
    alert(`Quiz Completed!\nYour score: ${score}/${questions.length}`)
    onBackToDashboard()
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  if (!currentQ) {
    return (
      <div className="quiz-container">
        <div className="quiz-error">
          <h2>No questions available for {subject}</h2>
          <button onClick={onBackToDashboard} className="back-btn">
            Back to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="quiz-container">
      {/* Quiz Header */}
      <div className="quiz-header">
        <div className="quiz-info">
          <h2>{subject} Quiz</h2>
          <div className="quiz-meta">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span className="timer">Time Left: {formatTime(timeLeft)}</span>
          </div>
        </div>
        <div className="quiz-score">
          Score: {score}/{questions.length}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="progress-bar">
        <div 
          className="progress-fill"
          style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
        ></div>
      </div>

      {/* Question Card */}
      <div className="question-card">
        <h3 className="question-text">{currentQ.question}</h3>
        
        <div className="options-container">
          {currentQ.options.map((option, index) => {
            let optionClass = 'option'
            if (showResult) {
              if (index === currentQ.correctAnswer) {
                optionClass += ' correct'
              } else if (index === selectedOption && index !== currentQ.correctAnswer) {
                optionClass += ' wrong'
              }
            } else if (index === selectedOption) {
              optionClass += ' selected'
            }

            return (
              <div
                key={index}
                className={optionClass}
                onClick={() => handleOptionSelect(index)}
              >
                <span className="option-letter">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="option-text">{option}</span>
                {showResult && index === currentQ.correctAnswer && (
                  <span className="result-icon">✓</span>
                )}
                {showResult && index === selectedOption && index !== currentQ.correctAnswer && (
                  <span className="result-icon">✗</span>
                )}
              </div>
            )
          })}
        </div>

        {/* Result Message */}
        {showResult && (
          <div className={`result-message ${selectedOption === currentQ.correctAnswer ? 'correct' : 'wrong'}`}>
            {selectedOption === currentQ.correctAnswer ? 
              '🎉 Correct! Well done!' : 
              `❌ Incorrect! The correct answer is: ${currentQ.options[currentQ.correctAnswer]}`
            }
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="quiz-navigation">
        <button 
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          className="nav-btn previous-btn"
        >
          ← Previous
        </button>

        {!showResult ? (
          <button 
            onClick={handleSubmitAnswer}
            disabled={selectedOption === null}
            className="nav-btn submit-btn"
          >
            Submit Answer
          </button>
        ) : (
          <button 
            onClick={handleNext}
            disabled={currentQuestion === questions.length - 1}
            className="nav-btn next-btn"
          >
            Next Question →
          </button>
        )}

        {currentQuestion === questions.length - 1 && showResult && (
          <button 
            onClick={handleSubmitQuiz}
            className="nav-btn finish-btn"
          >
            Finish Quiz
          </button>
        )}
      </div>

      {/* Quick Navigation */}
      <div className="question-indicators">
        {questions.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setCurrentQuestion(index)
              setSelectedOption(answered[index] || null)
              setShowResult(false)
            }}
            className={`indicator ${currentQuestion === index ? 'active' : ''} ${
              answered[index] !== undefined ? 'answered' : ''
            }`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Exit Buttons */}
      <div className="quiz-footer">
        <button onClick={onBackToDashboard} className="exit-btn">
          ← Back to Dashboard
        </button>
        <button onClick={onBackToHome} className="exit-btn home-btn">
          🏠 Back to Home
        </button>
      </div>
    </div>
  )
}

export default Quiz