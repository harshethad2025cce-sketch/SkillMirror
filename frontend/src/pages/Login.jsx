import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api/axios'
import '../App.css'

function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()

    setMessage('')
    setSuccess(false)
    setLoading(true)

    try {

      const response = await API.post('/auth/login', {
        email,
        password
      })

      localStorage.setItem('token', response.data.token)

      localStorage.setItem(
        'user',
        JSON.stringify(response.data.user)
      )

      setSuccess(true)
      setMessage('Login successful')

      setTimeout(() => {
        navigate('/dashboard', { replace: true })
      }, 1500)

    } catch (error) {

      setSuccess(false)

      setMessage(
        error.response?.data?.message ||
        'Unable to connect to server'
      )

      setLoading(false)
    }
  }

  return (
    <div className="auth-container">

      <form className="auth-form" onSubmit={handleLogin}>

        <h1>SkillMirror</h1>

        <h2>Welcome Back!</h2>

        <p>Login to continue your learning journey</p>

        <label>Email Address</label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {message && (
          <p style={{
            color: success ? 'green' : 'red',
            textAlign: 'center',
            fontWeight: '500'
          }}>
            {message}
          </p>
        )}

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>

        <p>
          Don't have an account?
          <Link to="/register"> Register</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </form>

    </div>
  )
}

export default Login