import React, { useState, useEffect } from 'react'
import './Quiz.css'

const Quiz = ({ subject, onBackToSubjects, onBackToHome }) => {
  const quizData = {
    'Data Structures': [
      {
        id: 1,
        question: 'What is the time complexity of accessing an element in an array by index?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 0,
        explanation: 'Arrays provide constant time O(1) access to elements by index because they use direct memory addressing.'
      },
      {
        id: 2,
        question: 'Which data structure uses the LIFO (Last In First Out) principle?',
        options: ['Queue', 'Stack', 'Array', 'Linked List'],
        correctAnswer: 1,
        explanation: 'Stack follows LIFO principle where the last element added is the first one to be removed.'
      },
      {
        id: 3,
        question: 'What is the worst-case time complexity of Quick Sort?',
        options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
        correctAnswer: 2,
        explanation: 'Quick Sort has O(n²) worst-case time complexity when the pivot is always the smallest or largest element.'
      },
      {
        id: 4,
        question: 'Which of the following is a non-linear data structure?',
        options: ['Array', 'Linked List', 'Tree', 'Stack'],
        correctAnswer: 2,
        explanation: 'Tree is a non-linear data structure where data is organized in hierarchical manner.'
      },
      {
        id: 5,
        question: 'In a binary search tree, what is the time complexity of searching for an element?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
        correctAnswer: 2,
        explanation: 'In a balanced BST, search operation takes O(log n) time due to the hierarchical structure.'
      },
      {
        id: 6,
        question: 'Which data structure is best for implementing a priority queue?',
        options: ['Array', 'Linked List', 'Heap', 'Stack'],
        correctAnswer: 2,
        explanation: 'Heap is ideal for priority queues as it provides O(log n) time for insertions and deletions.'
      },
      {
        id: 7,
        question: 'What is the time complexity of inserting an element at the beginning of a linked list?',
        options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'],
        correctAnswer: 0,
        explanation: 'Inserting at the beginning of a linked list is O(1) as it only requires updating the head pointer.'
      },
      {
        id: 8,
        question: 'Which traversal visits root node first, then left subtree, then right subtree?',
        options: ['In-order', 'Pre-order', 'Post-order', 'Level-order'],
        correctAnswer: 1,
        explanation: 'Pre-order traversal visits root first, then left subtree, then right subtree.'
      },
      {
        id: 9,
        question: 'What is the main advantage of a hash table?',
        options: [
          'Constant time search operations',
          'Automatic sorting',
          'Fixed size',
          'Easy implementation'
        ],
        correctAnswer: 0,
        explanation: 'Hash tables provide O(1) average-case time complexity for search operations.'
      },
      {
        id: 10,
        question: 'Which algorithm is used for finding the shortest path in an unweighted graph?',
        options: ['Dijkstra', 'BFS', 'DFS', 'A*'],
        correctAnswer: 1,
        explanation: 'BFS (Breadth-First Search) is used to find the shortest path in unweighted graphs.'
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
        correctAnswer: 0,
        explanation: 'ACID properties ensure reliable transaction processing in database systems.'
      },
      {
        id: 2,
        question: 'Which normal form eliminates transitive dependencies?',
        options: ['1NF', '2NF', '3NF', 'BCNF'],
        correctAnswer: 2,
        explanation: 'Third Normal Form (3NF) eliminates transitive dependencies where non-key attributes depend on other non-key attributes.'
      },
      {
        id: 3,
        question: 'What is the purpose of a primary key in a database table?',
        options: [
          'To improve query performance',
          'To uniquely identify each record in a table',
          'To establish relationships between tables',
          'To sort data in ascending order'
        ],
        correctAnswer: 1,
        explanation: 'Primary key uniquely identifies each record and cannot contain NULL values.'
      },
      {
        id: 4,
        question: 'Which SQL command is used to remove a table completely from the database?',
        options: ['DELETE', 'DROP', 'REMOVE', 'TRUNCATE'],
        correctAnswer: 1,
        explanation: 'DROP TABLE command removes the table structure and all its data from the database.'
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
        correctAnswer: 1,
        explanation: 'A view is a virtual table that doesn\'t store data but displays data from one or more tables.'
      },
      {
        id: 6,
        question: 'Which type of join returns all records when there is a match in either left or right table?',
        options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'FULL OUTER JOIN'],
        correctAnswer: 3,
        explanation: 'FULL OUTER JOIN returns all records when there is a match in either left or right table.'
      },
      {
        id: 7,
        question: 'What is the purpose of the GROUP BY clause in SQL?',
        options: [
          'To filter groups',
          'To group rows that have the same values',
          'To sort the result set',
          'To combine tables'
        ],
        correctAnswer: 1,
        explanation: 'GROUP BY groups rows that have the same values in specified columns.'
      },
      {
        id: 8,
        question: 'Which constraint ensures that a column cannot have NULL values?',
        options: ['UNIQUE', 'PRIMARY KEY', 'NOT NULL', 'CHECK'],
        correctAnswer: 2,
        explanation: 'NOT NULL constraint ensures that a column cannot contain NULL values.'
      },
      {
        id: 9,
        question: 'What is database normalization?',
        options: [
          'The process of organizing data to reduce redundancy',
          'The process of backing up data',
          'The process of encrypting data',
          'The process of compressing data'
        ],
        correctAnswer: 0,
        explanation: 'Normalization organizes data to minimize redundancy and dependency.'
      },
      {
        id: 10,
        question: 'Which SQL statement is used to update existing records in a table?',
        options: ['MODIFY', 'UPDATE', 'ALTER', 'CHANGE'],
        correctAnswer: 1,
        explanation: 'UPDATE statement is used to modify existing records in a table.'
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
        correctAnswer: 0,
        explanation: 'Operating systems manage hardware resources and provide services for application software.'
      },
      {
        id: 2,
        question: 'Which scheduling algorithm provides starvation-free execution?',
        options: ['FCFS', 'SJF', 'Round Robin', 'Priority Scheduling'],
        correctAnswer: 2,
        explanation: 'Round Robin scheduling provides starvation-free execution as each process gets a fixed time quantum.'
      },
      {
        id: 3,
        question: 'What is thrashing in operating systems?',
        options: [
          'A high paging activity',
          'A process termination',
          'A memory leak',
          'A system crash'
        ],
        correctAnswer: 0,
        explanation: 'Thrashing occurs when the system spends more time swapping pages than executing processes.'
      },
      {
        id: 4,
        question: 'Which of the following is NOT a deadlock prevention technique?',
        options: [
          'Mutual Exclusion',
          'Hold and Wait',
          'No Preemption',
          'Circular Wait'
        ],
        correctAnswer: 0,
        explanation: 'Mutual Exclusion is a necessary condition for deadlock, not a prevention technique.'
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
        correctAnswer: 1,
        explanation: 'The kernel is the core component that manages system resources and hardware interactions.'
      },
      {
        id: 6,
        question: 'Which memory management technique allows execution of programs larger than physical memory?',
        options: ['Paging', 'Segmentation', 'Virtual Memory', 'Cache Memory'],
        correctAnswer: 2,
        explanation: 'Virtual memory allows execution of programs larger than physical memory by using disk space.'
      },
      {
        id: 7,
        question: 'What is a process control block (PCB)?',
        options: [
          'A block that controls process execution',
          'A data structure containing process information',
          'A memory block for process storage',
          'A hardware component for process management'
        ],
        correctAnswer: 1,
        explanation: 'PCB is a data structure that contains information about a process.'
      },
      {
        id: 8,
        question: 'Which of the following is a real-time operating system?',
        options: ['Windows', 'Linux', 'VxWorks', 'macOS'],
        correctAnswer: 2,
        explanation: 'VxWorks is a real-time operating system used in embedded systems.'
      },
      {
        id: 9,
        question: 'What is the purpose of system calls in an operating system?',
        options: [
          'To provide an interface between processes and OS',
          'To call system functions',
          'To manage hardware directly',
          'To optimize system performance'
        ],
        correctAnswer: 0,
        explanation: 'System calls provide an interface for user programs to request services from the operating system.'
      },
      {
        id: 10,
        question: 'Which page replacement algorithm replaces the page that will not be used for the longest period?',
        options: ['FIFO', 'LRU', 'Optimal', 'MRU'],
        correctAnswer: 2,
        explanation: 'Optimal page replacement algorithm replaces the page that will not be used for the longest time.'
      }
    ],
    'Computer Networks': [
      {
        id: 1,
        question: 'What does TCP stand for in computer networking?',
        options: [
          'Transmission Control Protocol',
          'Transfer Connection Protocol',
          'Technical Control Protocol',
          'Transmission Connection Protocol'
        ],
        correctAnswer: 0,
        explanation: 'TCP stands for Transmission Control Protocol, a connection-oriented protocol.'
      },
      {
        id: 2,
        question: 'Which layer of the OSI model is responsible for routing and forwarding data?',
        options: ['Physical Layer', 'Data Link Layer', 'Network Layer', 'Transport Layer'],
        correctAnswer: 2,
        explanation: 'Network Layer handles routing and forwarding of data packets.'
      },
      {
        id: 3,
        question: 'What is the default port number for HTTP?',
        options: ['80', '443', '21', '25'],
        correctAnswer: 0,
        explanation: 'HTTP uses port 80 by default for web traffic.'
      },
      {
        id: 4,
        question: 'Which protocol is used for secure communication over a computer network?',
        options: ['HTTP', 'FTP', 'HTTPS', 'SMTP'],
        correctAnswer: 2,
        explanation: 'HTTPS provides secure communication over computer networks using SSL/TLS encryption.'
      },
      {
        id: 5,
        question: 'What is the purpose of DNS (Domain Name System)?',
        options: [
          'To translate domain names to IP addresses',
          'To provide secure connections',
          'To manage network traffic',
          'To store website data'
        ],
        correctAnswer: 0,
        explanation: 'DNS translates human-readable domain names to IP addresses.'
      },
      {
        id: 6,
        question: 'Which type of network covers a small geographical area like an office building?',
        options: ['LAN', 'WAN', 'MAN', 'PAN'],
        correctAnswer: 0,
        explanation: 'LAN (Local Area Network) covers small geographical areas like offices or buildings.'
      },
      {
        id: 7,
        question: 'What is the main difference between TCP and UDP?',
        options: [
          'TCP is connection-oriented, UDP is connectionless',
          'TCP is faster, UDP is slower',
          'TCP is for video, UDP is for text',
          'TCP is secure, UDP is insecure'
        ],
        correctAnswer: 0,
        explanation: 'TCP is connection-oriented with reliable delivery, UDP is connectionless and faster.'
      },
      {
        id: 8,
        question: 'Which device operates at the Network Layer of the OSI model?',
        options: ['Hub', 'Switch', 'Router', 'Bridge'],
        correctAnswer: 2,
        explanation: 'Router operates at the Network Layer and handles packet routing.'
      },
      {
        id: 9,
        question: 'What is the purpose of ARP (Address Resolution Protocol)?',
        options: [
          'To map IP addresses to MAC addresses',
          'To resolve domain names',
          'To assign IP addresses',
          'To encrypt network traffic'
        ],
        correctAnswer: 0,
        explanation: 'ARP maps IP addresses to MAC addresses on local networks.'
      },
      {
        id: 10,
        question: 'Which wireless security protocol is considered the most secure?',
        options: ['WEP', 'WPA', 'WPA2', 'WPA3'],
        correctAnswer: 3,
        explanation: 'WPA3 is the most secure wireless security protocol with enhanced encryption.'
      }
    ],
    'Software Engineering': [
      {
        id: 1,
        question: 'What is the first phase in the Software Development Life Cycle (SDLC)?',
        options: [
          'Design',
          'Testing',
          'Requirements Gathering',
          'Implementation'
        ],
        correctAnswer: 2,
        explanation: 'Requirements Gathering is the first phase where project requirements are collected.'
      },
      {
        id: 2,
        question: 'Which software development model is also known as the linear sequential model?',
        options: ['Agile', 'Waterfall', 'Spiral', 'Iterative'],
        correctAnswer: 1,
        explanation: 'Waterfall model is a linear sequential approach to software development.'
      },
      {
        id: 3,
        question: 'What is the purpose of version control systems like Git?',
        options: [
          'To track changes in source code',
          'To compile programs',
          'To test software',
          'To deploy applications'
        ],
        correctAnswer: 0,
        explanation: 'Version control systems track changes in source code and enable collaboration.'
      },
      {
        id: 4,
        question: 'Which testing level focuses on individual components or modules?',
        options: ['Unit Testing', 'Integration Testing', 'System Testing', 'Acceptance Testing'],
        correctAnswer: 0,
        explanation: 'Unit testing focuses on testing individual components or modules in isolation.'
      },
      {
        id: 5,
        question: 'What does UML stand for in software engineering?',
        options: [
          'Unified Modeling Language',
          'Universal Modeling Language',
          'Unified Module Language',
          'Universal Module Language'
        ],
        correctAnswer: 0,
        explanation: 'UML stands for Unified Modeling Language, used for visualizing system design.'
      },
      {
        id: 6,
        question: 'Which principle states that a class should have only one reason to change?',
        options: [
          'Open-Closed Principle',
          'Single Responsibility Principle',
          'Liskov Substitution Principle',
          'Interface Segregation Principle'
        ],
        correctAnswer: 1,
        explanation: 'Single Responsibility Principle states that a class should have only one reason to change.'
      },
      {
        id: 7,
        question: 'What is the main goal of Agile methodology?',
        options: [
          'Comprehensive documentation',
          'Following a strict plan',
          'Customer collaboration and responding to change',
          'Extensive planning before development'
        ],
        correctAnswer: 2,
        explanation: 'Agile focuses on customer collaboration and responding to change over following a plan.'
      },
      {
        id: 8,
        question: 'Which type of testing is performed by the end-users?',
        options: ['Unit Testing', 'Integration Testing', 'System Testing', 'Acceptance Testing'],
        correctAnswer: 3,
        explanation: 'Acceptance testing is performed by end-users to validate if the system meets requirements.'
      },
      {
        id: 9,
        question: 'What is a use case in software engineering?',
        options: [
          'A description of system functionality from user perspective',
          'A test case for the system',
          'A code module',
          'A design pattern'
        ],
        correctAnswer: 0,
        explanation: 'A use case describes system functionality from the perspective of end-users.'
      },
      {
        id: 10,
        question: 'Which software development practice involves writing tests before writing the actual code?',
        options: [
          'Test-Driven Development (TDD)',
          'Behavior-Driven Development (BDD)',
          'Extreme Programming (XP)',
          'Scrum'
        ],
        correctAnswer: 0,
        explanation: 'Test-Driven Development involves writing tests before implementing the actual code.'
      }
    ]
  }

  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState({})
  const [timeLeft, setTimeLeft] = useState(600) // 10 minutes
  const [quizStarted, setQuizStarted] = useState(false)

  const questions = quizData[subject] || []
  const currentQ = questions[currentQuestion]

  useEffect(() => {
    if (quizStarted && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000)
      return () => clearTimeout(timer)
    } else if (timeLeft === 0) {
      handleSubmitQuiz()
    }
  }, [timeLeft, quizStarted])

  useEffect(() => {
    setQuizStarted(true)
  }, [])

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
    const percentage = (score / questions.length) * 100
    let message = `Quiz Completed!\nYour score: ${score}/${questions.length} (${percentage.toFixed(1)}%)\n\n`
    
    if (percentage >= 80) {
      message += '🎉 Excellent! You have mastered this subject!'
    } else if (percentage >= 60) {
      message += '👍 Good job! You have a good understanding.'
    } else if (percentage >= 40) {
      message += '📚 Keep practicing! You are getting there.'
    } else {
      message += '💪 Don\'t give up! Review the material and try again.'
    }
    
    alert(message)
    onBackToSubjects()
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
          <button onClick={onBackToSubjects} className="back-btn">
            Back to Subjects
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
          <div className="result-section">
            <div className={`result-message ${selectedOption === currentQ.correctAnswer ? 'correct' : 'wrong'}`}>
              {selectedOption === currentQ.correctAnswer ? 
                '🎉 Correct! Well done!' : 
                '❌ Incorrect!'
              }
            </div>
            {selectedOption !== currentQ.correctAnswer && (
              <div className="explanation">
                <strong>Correct Answer:</strong> {currentQ.options[currentQ.correctAnswer]}
                <br />
                <strong>Explanation:</strong> {currentQ.explanation}
              </div>
            )}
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
        <button onClick={onBackToSubjects} className="exit-btn">
          ← Back to Subjects
        </button>
        <button onClick={onBackToHome} className="exit-btn home-btn">
          🏠 Back to Home
        </button>
      </div>
    </div>
  )
}

export default Quiz