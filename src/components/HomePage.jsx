import React from 'react'
import './HomePage.css'

const HomePage = ({ onStartQuiz, onShowSignup, onShowLogin, onLogout, isLoggedIn, user }) => {
  const handleHome = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleStartQuizClick = () => {
    if (!isLoggedIn) {
      onShowLogin()
      return
    }
    onStartQuiz()
  }

  // Calculate user stats for the main stats card (not header)
  const getUserStats = () => {
    if (!user) return null
    
    const totalQuizzes = user.totalQuizzesTaken || 0
    const averageScore = user.averageScore || 0
    const quizCount = Object.keys(user.quizScores || {}).length

    return {
      totalQuizzes,
      averageScore,
      quizCount
    }
  }

  const stats = getUserStats()

  return (
    <div className="homepage">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="header-left">
            <h1 className="logo">Quiz App</h1>
          </div>
          <div className="header-right">
            <nav className="nav">
              <button className="nav-btn home-btn active" onClick={handleHome}>
                Home
              </button>
              {!isLoggedIn ? (
                <>
                  <button className="nav-btn" onClick={onShowSignup}>
                    Signup
                  </button>
                  <button className="nav-btn" onClick={onShowLogin}>
                    Login
                  </button>
                </>
              ) : (
                <>
                  {/* Removed user info and stats from header completely */}
                  <button className="nav-btn dashboard" onClick={onStartQuiz}>
                    Start Quiz
                  </button>
                  <button className="nav-btn logout-btn" onClick={onLogout}>
                    Logout
                  </button>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="main-content">
        <div className="content-container">
          {/* Welcome Section */}
          <div className="welcome-section">
            <h1 className="welcome-title">
              {isLoggedIn 
                ? 'Continue Your Learning Journey' 
                : 'Welcome to Quiz App'
              }
            </h1>
            <p className="welcome-subtitle">
              {isLoggedIn 
                ? 'Test your knowledge and improve your scores across various subjects.'
                : 'Test your knowledge across various computer science subjects. Sign up to track your progress!'
              }
            </p>
            
            {/* Main Start Quiz Button */}
            <div className="start-quiz-container">
              <button className="start-quiz-btn" onClick={handleStartQuizClick}>
                {isLoggedIn ? 'Start Quiz Now' : 'Sign In to Start Quiz'}
              </button>
            </div>

            {!isLoggedIn && (
              <div className="auth-promo">
                <p>
                  New here?{' '}
                  <button onClick={onShowSignup} className="auth-promo-link">
                    Create an account
                  </button>{' '}
                  to save your progress and track your scores!
                </p>
              </div>
            )}
          </div>

          {/* Features Section */}
          <div className="features-section">
            <h2 className="features-title">
              {isLoggedIn ? 'Continue Learning' : 'Quiz Features'}
            </h2>
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">📚</div>
                <h3>5 Subjects</h3>
                <p>Data Structures, DBMS, Operating Systems, Computer Networks, and Software Engineering</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">⏱️</div>
                <h3>Timed Quizzes</h3>
                <p>10 questions per subject with 10-minute time limit for each quiz</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">✅</div>
                <h3>
                  {isLoggedIn ? 'Track Progress' : 'Instant Results'}
                </h3>
                <p>
                  {isLoggedIn 
                    ? 'Monitor your performance and see your improvement over time'
                    : 'Get immediate feedback with correct answers and explanations'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Subjects Preview */}
          <div className="subjects-preview">
            <h2 className="preview-title">Available Subjects</h2>
            <div className="preview-grid">
              <div className="preview-item" style={{ '--preview-color': '#4CAF50' }}>
                <span className="preview-icon">🧩</span>
                <span>Data Structures</span>
                {isLoggedIn && user?.quizScores?.['Data Structures'] && (
                  <div className="preview-score">
                    {user.quizScores['Data Structures'].score}/{user.quizScores['Data Structures'].total}
                  </div>
                )}
              </div>
              <div className="preview-item" style={{ '--preview-color': '#2196F3' }}>
                <span className="preview-icon">💾</span>
                <span>DBMS</span>
                {isLoggedIn && user?.quizScores?.['DBMS'] && (
                  <div className="preview-score">
                    {user.quizScores['DBMS'].score}/{user.quizScores['DBMS'].total}
                  </div>
                )}
              </div>
              <div className="preview-item" style={{ '--preview-color': '#FF9800' }}>
                <span className="preview-icon">⚙️</span>
                <span>Operating Systems</span>
                {isLoggedIn && user?.quizScores?.['Operating Systems'] && (
                  <div className="preview-score">
                    {user.quizScores['Operating Systems'].score}/{user.quizScores['Operating Systems'].total}
                  </div>
                )}
              </div>
              <div className="preview-item" style={{ '--preview-color': '#9C27B0' }}>
                <span className="preview-icon">🌐</span>
                <span>Computer Networks</span>
                {isLoggedIn && user?.quizScores?.['Computer Networks'] && (
                  <div className="preview-score">
                    {user.quizScores['Computer Networks'].score}/{user.quizScores['Computer Networks'].total}
                  </div>
                )}
              </div>
              <div className="preview-item" style={{ '--preview-color': '#F44336' }}>
                <span className="preview-icon">💻</span>
                <span>Software Engineering</span>
                {isLoggedIn && user?.quizScores?.['Software Engineering'] && (
                  <div className="preview-score">
                    {user.quizScores['Software Engineering'].score}/{user.quizScores['Software Engineering'].total}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Instruction Section */}
          <div className="instruction-section">
            <p className="instruction-text">
              {isLoggedIn 
                ? 'Click "Start Quiz Now" to choose a subject and continue your learning journey. Track your progress and beat your high scores!'
                : 'Sign up or log in to access all quiz features. Track your scores, monitor your progress, and improve your knowledge!'
              }
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}

export default HomePage