import React, { useState } from 'react'
import './Auth.css'

const Login = ({ onLogin, onShowSignup, onBackToHome }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid'
    }

    if (!formData.password) {
      newErrors.password = 'Password is required'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsLoading(true)

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Check if user exists in localStorage
      const existingUsers = JSON.parse(localStorage.getItem('quizAppUsers') || '[]')
      const user = existingUsers.find(user => 
        user.email === formData.email
      )

      if (!user) {
        setErrors({ general: 'No account found with this email' })
        setIsLoading(false)
        return
      }

      // In a real app, you would verify the password with backend
      // For demo, we'll just check if any user exists with this email
      onLogin(user)
      
    } catch (error) {
      setErrors({ general: 'Login failed. Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemoLogin = () => {
    const demoUser = {
      id: 1,
      fullName: 'Demo User',
      email: 'demo@quizapp.com',
      username: 'demo_user',
      joinedDate: new Date().toISOString(),
      quizScores: {
        'Data Structures': 8,
        'DBMS': 7,
        'Operating Systems': 9
      }
    }
    onLogin(demoUser)
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <button onClick={onBackToHome} className="back-button">
            ← Back
          </button>
          <h2>Welcome Back</h2>
          <p>Sign in to continue your learning journey</p>
        </div>

        {errors.general && (
          <div className="error-message general-error">
            {errors.general}
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? 'error' : ''}
              placeholder="Enter your email"
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className={errors.password ? 'error' : ''}
              placeholder="Enter your password"
            />
            {errors.password && <span className="error-text">{errors.password}</span>}
          </div>

          <button 
            type="submit" 
            className="auth-button"
            disabled={isLoading}
          >
            {isLoading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="demo-section">
          <p>Want to try without signing up?</p>
          <button onClick={handleDemoLogin} className="demo-button">
            Login as Demo User
          </button>
        </div>

        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <button onClick={onShowSignup} className="auth-link">
              Sign up here
            </button>
          </p>
        </div>

        <div className="auth-features">
          <div className="feature">
            <span className="feature-icon">📚</span>
            <span>Access all subjects</span>
          </div>
          <div className="feature">
            <span className="feature-icon">⏱️</span>
            <span>Track your time</span>
          </div>
          <div className="feature">
            <span className="feature-icon">📈</span>
            <span>Monitor progress</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login