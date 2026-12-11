import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api/axios'
import '../App.css'

function Register() {

  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleRegister = async (e) => {
    e.preventDefault()

    setMessage('')
    setSuccess(false)

    if (password !== confirmPassword) {
      setMessage('Passwords do not match!')
      return
    }

    if (password.length < 8) {
      setMessage('Password must contain at least 8 characters')
      return
    }

    try {
      setLoading(true)

      const response = await API.post('/auth/register', {
        name,
        email,
        password
      })

      setSuccess(true)
      setMessage(response.data.message)

      setTimeout(() => {
        navigate('/login')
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

      <form className="auth-form" onSubmit={handleRegister}>

        <h1>SkillMirror</h1>

        <h2>Create Account</h2>

        <p>Start your skill improvement journey</p>

        <label>Full Name</label>

        <input
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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
          placeholder="Create password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          minLength={8}
          required
        />

        <label>Confirm Password</label>

        <input
          type="password"
          placeholder="Confirm your password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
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
          {loading ? 'Registering...' : 'Register'}
        </button>

        <p>
          Already have an account?
          <Link to="/login"> Login</Link>
        </p>

        <Link to="/" className="back-home">
          ← Back to Home
        </Link>

      </form>

    </div>
  )
}

export default Register