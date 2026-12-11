import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import Sidebar from '../components/Sidebar'
import '../App.css'
import { logout } from '../utils/auth'

function Career() {

  const navigate = useNavigate()

  const [careers, setCareers] = useState([])
  const [selectedCareer, setSelectedCareer] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)

  const user = JSON.parse(
    localStorage.getItem('user') || 'null'
  )

  const handleLogout = () => {
    logout(navigate)
  }

  useEffect(() => {

    const fetchCareers = async () => {

      try {

        const token = localStorage.getItem('token')

        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

        const [careerResponse, selectedResponse] =
          await Promise.all([

            API.get('/career', config),

            API.get('/career/selected', config)

          ])

        setCareers(careerResponse.data.careers)

        const savedCareer =
          selectedResponse.data.selectedCareer

        setSelectedCareer(savedCareer?.name || '')

      } catch (error) {

        if (error.response?.status === 401) {

          handleLogout()
          return

        }

        setSuccess(false)
        setMessage('Unable to fetch career details')

      } finally {

        setLoading(false)

      }

    }

    fetchCareers()

  }, [])

  const selected = careers.find(
    career => career.name === selectedCareer
  )

  const saveCareer = async () => {

    if (loading || saving) return

    if (!selectedCareer || !selected) {

      setSuccess(false)
      setMessage('Please select a career role!')
      return

    }

    setSaving(true)
    setMessage('')

    try {

      const token = localStorage.getItem('token')

      const response = await API.put(

        '/career/selected',

        {
          name: selectedCareer
        },

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      )

      setSelectedCareer(
        response.data.selectedCareer.name
      )

      setSuccess(true)
      setMessage(response.data.message)

    } catch (error) {

      if (error.response?.status === 401) {

        handleLogout()
        return

      }

      setSuccess(false)

      setMessage(
        error.response?.data?.message ||
        'Unable to save career goal'
      )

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

            <h1>Career Goals 🎯</h1>

            <p>
              Choose the career you want to pursue.
            </p>

          </div>

          <div className="avatar">

            {user?.name?.charAt(0).toUpperCase() || 'S'}

          </div>

        </div>

        <div className="career-intro">

          <h2>Discover Your Future</h2>

          <p>
            Select your desired career role to explore
            the skills required and build your learning roadmap.
          </p>

        </div>

        <h2 className="section-heading">

          Explore Career Paths

        </h2>

        {loading && (

          <p>Loading career options...</p>

        )}

        <div className="career-grid">

          {careers.map((career) => (

            <button

              type="button"

              key={career.name}

              disabled={saving}

              className={
                selectedCareer === career.name
                  ? 'career-card selected'
                  : 'career-card'
              }

              onClick={() => {

                setSelectedCareer(career.name)
                setMessage('')
                setSuccess(false)

              }}

              aria-pressed={
                selectedCareer === career.name
              }

            >

              <span className="career-icon">

                {career.icon}

              </span>

              <h3>{career.name}</h3>

              <p>{career.description}</p>

              <span className="career-skill-count">

                {career.skills.length} Required Skills

              </span>

              <span className="career-select-btn">

                {selectedCareer === career.name
                  ? '✓ Selected'
                  : 'Select Career'}

              </span>

            </button>

          ))}

        </div>

        {selected && (

          <div className="required-skills">

            <h2>Required Skills</h2>

            <p>

              Skills required for {selected.name}

            </p>

            <div className="skill-tags">

              {selected.skills.map((skill) => (

                <div
                  className="skill-tag"
                  key={skill}
                >

                  {skill}

                </div>

              ))}

            </div>

            <button

              type="button"

              onClick={saveCareer}

              disabled={saving || loading}

            >

              {saving
                ? 'Saving...'
                : 'Save Career Goal'}

            </button>

          </div>

        )}

        {message && (

          <div

            className="profile-message"

            style={{
              color: success ? 'green' : 'red',
              textAlign: 'center'
            }}

          >

            {message}

          </div>

        )}

      </main>

    </div>

  )

}

export default Career