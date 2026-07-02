import React from 'react'
import './QuizDashboard.css'

const QuizDashboard = ({ onSubjectSelect, onBackToHome }) => {
  const subjects = [
    { name: 'Data Structures', color: '#4CAF50', questions: 10, time: 10, description: 'Test your knowledge of arrays, linked lists, trees, and algorithms' },
    { name: 'DBMS', color: '#2196F3', questions: 10, time: 10, description: 'Database management systems, SQL, normalization, and transactions' },
    { name: 'Operating Systems', color: '#FF9800', questions: 10, time: 10, description: 'Process management, memory allocation, file systems, and scheduling' },
    { name: 'Computer Networks', color: '#9C27B0', questions: 10, time: 10, description: 'Network protocols, TCP/IP, routing, and network security' },
    { name: 'Software Engineering', color: '#F44336', questions: 10, time: 10, description: 'Software development lifecycle, design patterns, and testing' }
  ]

  return (
    <div className="quiz-dashboard">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="header-left">
            <h1 className="logo">Quiz Dashboard</h1>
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

      <main className="dashboard-main">
        <div className="dashboard-container">
          <div className="dashboard-header">
            <h2>Available Quiz Subjects</h2>
            <p>Select a subject to start your quiz journey. Each quiz contains 10 questions with a 10-minute time limit.</p>
          </div>

          <div className="subjects-grid">
            {subjects.map((subject, index) => (
              <div 
                key={index}
                className="subject-card"
                style={{ '--card-color': subject.color }}
                onClick={() => onSubjectSelect(subject.name)}
              >
                <div className="subject-card-header">
                  <h3 className="subject-title">{subject.name}</h3>
                  <span className="subject-badge">10 Questions</span>
                </div>
                
                <p className="subject-description">{subject.description}</p>
                
                <div className="subject-info">
                  <div className="info-item">
                    <span className="info-label">Questions:</span>
                    <span className="info-value">{subject.questions}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Time Limit:</span>
                    <span className="info-value">{subject.time} mins</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Difficulty:</span>
                    <span className="info-value">Medium</span>
                  </div>
                </div>

                <button 
                  className="start-subject-btn"
                  onClick={() => onSubjectSelect(subject.name)}
                >
                  Start {subject.name} Quiz
                </button>
              </div>
            ))}
          </div>

          <div className="dashboard-instruction">
            <p>Each quiz contains 10 multiple-choice questions. You'll get immediate feedback on your answers and can track your progress in real-time.</p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default QuizDashboard