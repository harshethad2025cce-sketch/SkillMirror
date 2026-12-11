import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import Sidebar from '../components/Sidebar'
import '../App.css'
import { logout } from '../utils/auth'

function Profile() {

  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [college, setCollege] = useState('')
  const [degree, setDegree] = useState('')
  const [year, setYear] = useState('')
  const [skill, setSkill] = useState('')
  const [skills, setSkills] = useState([])
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loaded, setLoaded] = useState(false)

  const handleLogout = () => {
    logout(navigate)
  }

  useEffect(() => {

    const fetchProfile = async () => {

      try {

        const token = localStorage.getItem('token')

        const response = await API.get('/auth/profile', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        const user = response.data.user

        setName(user.name || '')
        setEmail(user.email || '')
        setCollege(user.college || '')
        setDegree(user.degree || '')
        setYear(user.year || '')
        setSkills(user.skills || [])
        setLoaded(true)

      } catch (error) {

        if (error.response?.status === 401) {

          logout(navigate)

        } else {

          setSuccess(false)
          setMessage('Unable to fetch profile')

        }

      } finally {

        setLoading(false)

      }

    }

    fetchProfile()

  }, [navigate])

  const addSkill = () => {

    if (skill.trim() === '') return

    if (
      skills.some(
        s => s.toLowerCase() === skill.trim().toLowerCase()
      )
    ) {
      return
    }

    setSkills([...skills, skill.trim()])
    setSkill('')
    setMessage('')

  }

  const removeSkill = (index) => {

    setSkills(skills.filter((s, i) => i !== index))
    setMessage('')

  }

  const saveProfile = async (e) => {

    e.preventDefault()

    if (!loaded || saving) return

    setMessage('')
    setSaving(true)

    try {

      const token = localStorage.getItem('token')

      const response = await API.put(
        '/auth/profile',
        {
          name,
          college,
          degree,
          year,
          skills
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const updatedUser = response.data.user

      setName(updatedUser.name)
      setEmail(updatedUser.email)
      setCollege(updatedUser.college)
      setDegree(updatedUser.degree)
      setYear(updatedUser.year)
      setSkills(updatedUser.skills)

      localStorage.setItem(
        'user',
        JSON.stringify({
          id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email
        })
      )

      setSuccess(true)
      setMessage('Profile updated successfully!')

    } catch (error) {

      if (error.response?.status === 401) {

        handleLogout()

      } else {

        setSuccess(false)

        setMessage(
          error.response?.data?.message ||
          'Unable to update profile'
        )

      }

    } finally {

      setSaving(false)

    }

  }

  return (

    <div className="dashboard">

      <Sidebar />

      <main className="dashboard-main">

        <div className="dashboard-header">

          <div>

            <h1>My Profile</h1>

            <p>
              Manage your personal and educational details.
            </p>

          </div>

          <div className="avatar">

            {name ? name.charAt(0).toUpperCase() : 'S'}

          </div>

        </div>

        {loading ? (

          <p>Loading profile...</p>

        ) : (

          <form
            className="profile-form"
            onSubmit={saveProfile}
          >

            <div className="profile-section">

              <h2>👤 Personal Information</h2>

              <div className="profile-grid">

                <div className="profile-field">

                  <label>Full Name</label>

                  <input
                    type="text"
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />

                </div>

                <div className="profile-field">

                  <label>Email Address</label>

                  <input
                    type="email"
                    value={email}
                    readOnly
                    style={{
                      background: '#f3f4f6',
                      cursor: 'not-allowed'
                    }}
                  />

                </div>

              </div>

            </div>

            <div className="profile-section">

              <h2>🎓 Educational Information</h2>

              <div className="profile-grid">

                <div className="profile-field">

                  <label>College Name</label>

                  <input
                    type="text"
                    placeholder="Enter your college"
                    value={college}
                    onChange={(e) => setCollege(e.target.value)}
                    required
                  />

                </div>

                <div className="profile-field">

                  <label>Degree / Department</label>

                  <input
                    type="text"
                    placeholder="Example: B.E. CSE"
                    value={degree}
                    onChange={(e) => setDegree(e.target.value)}
                    required
                  />

                </div>

                <div className="profile-field">

                  <label>Year of Study</label>

                  <select
                    value={year}
                    onChange={(e) => setYear(e.target.value)}
                    required
                  >

                    <option value="">Select Year</option>
                    <option value="1">First Year</option>
                    <option value="2">Second Year</option>
                    <option value="3">Third Year</option>
                    <option value="4">Fourth Year</option>
                    <option value="Graduate">Graduate</option>

                  </select>

                </div>

              </div>

            </div>

            <div className="profile-section">

              <h2>💻 My Technical Skills</h2>

              <p>Add the skills you already know.</p>

              <div className="skill-input">

                <input
                  type="text"
                  placeholder="Example: Java, Python, React"
                  value={skill}
                  onChange={(e) => setSkill(e.target.value)}
                />

                <button
                  type="button"
                  onClick={addSkill}
                >
                  + Add Skill
                </button>

              </div>

              <div className="skill-tags">

                {skills.map((s, index) => (

                  <div className="skill-tag" key={index}>

                    {s}

                    <button
                      type="button"
                      onClick={() => removeSkill(index)}
                    >
                      ×
                    </button>

                  </div>

                ))}

              </div>

              <p>Total Skills: {skills.length}</p>

            </div>

            {message && (

              <div
                className="profile-message"
                style={{
                  color: success ? 'green' : 'red',
                  background: success ? '#dcfce7' : '#fee2e2',
                  textAlign: 'center'
                }}
              >

                {message}

              </div>

            )}

            <button
              type="submit"
              className="save-profile"
              disabled={saving || !loaded}
            >

              {saving ? 'Saving Profile...' : 'Save Profile'}

            </button>

          </form>

        )}

      </main>

    </div>

  )

}

export default Profile