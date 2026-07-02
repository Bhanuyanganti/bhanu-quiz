import React from 'react'
import './SubjectsPage.css'

const SubjectsPage = ({ onSubjectSelect, onBackToHome }) => {
  const subjects = [
    { 
      name: 'Data Structures', 
      color: '#4CAF50', 
      questions: 10, 
      time: 10, 
      description: 'Arrays, Linked Lists, Trees, Graphs, and Algorithms',
      icon: '🧩'
    },
    { 
      name: 'DBMS', 
      color: '#2196F3', 
      questions: 10, 
      time: 10, 
      description: 'SQL, Normalization, Transactions, and Database Design',
      icon: '💾'
    },
    { 
      name: 'Operating Systems', 
      color: '#FF9800', 
      questions: 10, 
      time: 10, 
      description: 'Process Management, Memory Allocation, and File Systems',
      icon: '⚙️'
    },
    { 
      name: 'Computer Networks', 
      color: '#9C27B0', 
      questions: 10, 
      time: 10, 
      description: 'TCP/IP, Routing Protocols, and Network Security',
      icon: '🌐'
    },
    { 
      name: 'Software Engineering', 
      color: '#F44336', 
      questions: 10, 
      time: 10, 
      description: 'SDLC, Design Patterns, Testing, and Agile Methodology',
      icon: '💻'
    }
  ]

  return (
    <div className="subjects-page">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="header-left">
            <h1 className="logo">Choose Subject</h1>
          </div>
          <div className="header-right">
            <nav className="nav">
              <button className="nav-btn back-home-btn" onClick={onBackToHome}>
                ← Back to Home
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="subjects-main">
        <div className="subjects-container">
          <div className="subjects-header">
            <h2>Select a Subject</h2>
            <p>Choose a subject to start your quiz. Each quiz contains 10 questions with a 10-minute time limit.</p>
          </div>

          <div className="subjects-grid">
            {subjects.map((subject, index) => (
              <div 
                key={index}
                className="subject-card"
                onClick={() => onSubjectSelect(subject.name)}
                style={{ '--card-color': subject.color }}
              >
                <div className="subject-icon">{subject.icon}</div>
                <div className="subject-content">
                  <h3 className="subject-title">{subject.name}</h3>
                  <p className="subject-description">{subject.description}</p>
                  <div className="subject-meta">
                    <span className="meta-item">{subject.questions} Questions</span>
                    <span className="meta-item">{subject.time} Minutes</span>
                  </div>
                </div>
                <button 
                  className="start-quiz-btn"
                  onClick={() => onSubjectSelect(subject.name)}
                >
                  Start Quiz
                </button>
              </div>
            ))}
          </div>

          <div className="subjects-instruction">
            <p>Click on any subject card to start the quiz immediately. You'll have 10 minutes to complete 10 questions.</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default SubjectsPage