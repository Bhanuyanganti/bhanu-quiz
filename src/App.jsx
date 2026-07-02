import React, { useState, useEffect } from 'react'
import HomePage from './components/HomePage'
import SubjectsPage from './components/SubjectsPage'
import Quiz from './components/Quiz'
import Signup from './components/Signup'
import Login from './components/Login'
import './App.css'

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [selectedSubject, setSelectedSubject] = useState(null)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)

  // Check if user is logged in on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('quizAppCurrentUser')
    if (savedUser) {
      const userData = JSON.parse(savedUser)
      setUser(userData)
      setIsLoggedIn(true)
    }
  }, [])

  const handleStartQuiz = () => {
    if (!isLoggedIn) {
      setCurrentPage('login')
      return
    }
    setCurrentPage('subjects')
  }

  const handleSubjectSelect = (subject) => {
    if (!isLoggedIn) {
      setCurrentPage('login')
      return
    }
    setSelectedSubject(subject)
    setCurrentPage('quiz')
  }

  const handleBackToHome = () => {
    setCurrentPage('home')
    setSelectedSubject(null)
  }

  const handleBackToSubjects = () => {
    setCurrentPage('subjects')
    setSelectedSubject(null)
  }

  const handleShowSignup = () => {
    setCurrentPage('signup')
  }

  const handleShowLogin = () => {
    setCurrentPage('login')
  }

  const handleLogin = (userData) => {
    setUser(userData)
    setIsLoggedIn(true)
    // Save user to localStorage for persistence
    localStorage.setItem('quizAppCurrentUser', JSON.stringify(userData))
    setCurrentPage('home')
  }

  const handleSignup = (userData) => {
    setUser(userData)
    setIsLoggedIn(true)
    // Save user to localStorage for persistence
    localStorage.setItem('quizAppCurrentUser', JSON.stringify(userData))
    setCurrentPage('home')
  }

  const handleLogout = () => {
    setUser(null)
    setIsLoggedIn(false)
    localStorage.removeItem('quizAppCurrentUser')
    setCurrentPage('home')
  }

  // Update user quiz scores when quiz is completed
  const updateUserQuizScore = (subject, score, totalQuestions) => {
    if (!user) return

    const percentage = (score / totalQuestions) * 100
    const updatedUser = {
      ...user,
      quizScores: {
        ...user.quizScores,
        [subject]: {
          score,
          total: totalQuestions,
          percentage: Math.round(percentage),
          date: new Date().toISOString()
        }
      },
      totalQuizzesTaken: (user.totalQuizzesTaken || 0) + 1,
      // Calculate average score
      averageScore: calculateAverageScore(user, score, totalQuestions)
    }

    setUser(updatedUser)
    localStorage.setItem('quizAppCurrentUser', JSON.stringify(updatedUser))

    // Also update in users database
    const existingUsers = JSON.parse(localStorage.getItem('quizAppUsers') || '[]')
    const updatedUsers = existingUsers.map(u => 
      u.id === user.id ? updatedUser : u
    )
    localStorage.setItem('quizAppUsers', JSON.stringify(updatedUsers))
  }

  const calculateAverageScore = (user, newScore, totalQuestions) => {
    const currentAverage = user.averageScore || 0
    const currentQuizzes = user.totalQuizzesTaken || 0
    const newPercentage = (newScore / totalQuestions) * 100
    
    if (currentQuizzes === 0) {
      return Math.round(newPercentage)
    }
    
    const totalScore = (currentAverage * currentQuizzes) + newPercentage
    return Math.round(totalScore / (currentQuizzes + 1))
  }

  const handleQuizComplete = (subject, score, totalQuestions) => {
    if (isLoggedIn && user) {
      updateUserQuizScore(subject, score, totalQuestions)
    }
    handleBackToSubjects()
  }

  return (
    <div className="App">
      {/* Home Page */}
      {currentPage === 'home' && (
        <HomePage 
          onStartQuiz={handleStartQuiz}
          onShowSignup={handleShowSignup}
          onShowLogin={handleShowLogin}
          onLogout={handleLogout}
          isLoggedIn={isLoggedIn}
          user={user}
        />
      )}

      {/* Signup Page */}
      {currentPage === 'signup' && (
        <Signup 
          onSignup={handleSignup}
          onShowLogin={handleShowLogin}
          onBackToHome={handleBackToHome}
        />
      )}

      {/* Login Page */}
      {currentPage === 'login' && (
        <Login 
          onLogin={handleLogin}
          onShowSignup={handleShowSignup}
          onBackToHome={handleBackToHome}
        />
      )}

      {/* Subjects Page */}
      {currentPage === 'subjects' && (
        <SubjectsPage 
          onSubjectSelect={handleSubjectSelect}
          onBackToHome={handleBackToHome}
          user={user}
        />
      )}

      {/* Quiz Page */}
      {currentPage === 'quiz' && (
        <Quiz 
          subject={selectedSubject}
          onBackToSubjects={handleBackToSubjects}
          onBackToHome={handleBackToHome}
          onQuizComplete={handleQuizComplete}
          user={user}
        />
      )}
    </div>
  )
}

export default App