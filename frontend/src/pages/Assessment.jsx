import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import Sidebar from '../components/Sidebar'
import '../App.css'
import { logout } from '../utils/auth'

function Assessment() {

  const navigate = useNavigate()

  const [career, setCareer] = useState(null)
  const [ratings, setRatings] = useState({})
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [loadError, setLoadError] = useState(false)

  const user = JSON.parse(
    localStorage.getItem('user') || 'null'
  )

  const skills = career ? career.skills : []

  const levels = [
    { name: 'Not Started', value: 0 },
    { name: 'Beginner', value: 25 },
    { name: 'Intermediate', value: 50 },
    { name: 'Advanced', value: 75 },
    { name: 'Expert', value: 100 }
  ]

  const handleLogout = () => {
    logout(navigate)
  }

  useEffect(() => {

    const fetchAssessment = async () => {

      try {

        const token = localStorage.getItem('token')

        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

        const [careerResponse, assessmentResponse] =
          await Promise.all([

            API.get('/career/selected', config),

            API.get('/assessment', config)

          ])

        const savedCareer =
          careerResponse.data.selectedCareer

        const savedAssessment =
          assessmentResponse.data.assessment

        setCareer(savedCareer)

        if (
          savedAssessment &&
          savedCareer &&
          savedAssessment.career === savedCareer.name
        ) {

          setRatings(savedAssessment.ratings)
          setSuccess(true)

          setMessage(
            `Saved self-assessment score: ${savedAssessment.score}%`
          )

        } else {

          setRatings({})
          setMessage('')

        }

      } catch (error) {

        if (error.response?.status === 401) {

          handleLogout()
          return

        }

        setLoadError(true)
        setSuccess(false)
        setMessage('Unable to load assessment details')

      } finally {

        setLoading(false)

      }

    }

    fetchAssessment()

  }, [])

  const selectLevel = (skill, value) => {

    setRatings(previous => ({
      ...previous,
      [skill]: value
    }))

    setMessage('')
    setSuccess(false)

  }

  const completed = skills.filter(
    skill => ratings[skill] !== undefined
  ).length

  const progress = skills.length
    ? Math.round((completed / skills.length) * 100)
    : 0

  const submitAssessment = async () => {

    if (!career || loading || saving || loadError) {
      return
    }

    if (
      skills.length === 0 ||
      completed !== skills.length
    ) {

      setSuccess(false)
      setMessage('Please assess all the skills!')
      return

    }

    setSaving(true)
    setMessage('')

    try {

      const token = localStorage.getItem('token')

      const response = await API.put(

        '/assessment',

        {
          ratings: ratings
        },

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      )

      const savedAssessment =
        response.data.assessment

      setRatings(savedAssessment.ratings)
      setSuccess(true)

      setMessage(
        `Assessment completed! Your self-assessment score is ${savedAssessment.score}%.`
      )

    } catch (error) {

      if (error.response?.status === 401) {

        handleLogout()
        return

      }

      setSuccess(false)

      setMessage(
        error.response?.data?.message ||
        'Unable to save assessment'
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

            <h1>Skill Assessment 📝</h1>

            <p>
              Evaluate your current technical skills.
            </p>

          </div>

          <div className="avatar">

            {user?.name?.charAt(0).toUpperCase() || 'S'}

          </div>

        </div>

        {loading ? (

          <p>Loading your assessment...</p>

        ) : loadError ? (

          <p style={{
            color: 'red',
            textAlign: 'center'
          }}>
            {message}
          </p>

        ) : !career ? (

          <div className="profile-section">

            <h2>No Career Selected</h2>

            <p>
              Please select your career goal before
              starting the assessment.
            </p>

            <button onClick={() => navigate('/career')}>

              Select Career Goal →

            </button>

          </div>

        ) : (

          <>

            <div className="career-banner">

              <h2>Assess Your Skills</h2>

              <p>Target Career: {career.name}</p>

              <h1>{progress}%</h1>

              <p>
                {completed} of {skills.length} skills assessed
              </p>

              <div className="banner-progress">

                <div style={{
                  width: `${progress}%`
                }}></div>

              </div>

            </div>

            <div className="assessment-instructions">

              <h3>How to complete your assessment?</h3>

              <p>
                Select your current knowledge level
                for each skill. Be accurate about
                your abilities to receive useful
                learning recommendations.
              </p>

            </div>

            <div className="assessment-list">

              {skills.map((skill, index) => (

                <div
                  className="assessment-card"
                  key={skill}
                >

                  <div className="assessment-heading">

                    <h3>{index + 1}. {skill}</h3>

                    <span>

                      {ratings[skill] !== undefined
                        ? '✓ Assessed'
                        : 'Pending'}

                    </span>

                  </div>

                  <p>Select your proficiency level</p>

                  <div className="level-options">

                    {levels.map((level) => (

                      <button

                        type="button"

                        key={level.value}

                        disabled={saving}

                        className={
                          ratings[skill] === level.value
                            ? 'level-btn selected'
                            : 'level-btn'
                        }

                        onClick={() =>
                          selectLevel(skill, level.value)
                        }

                      >

                        <strong>{level.name}</strong>

                        <span>{level.value}%</span>

                      </button>

                    ))}

                  </div>

                </div>

              ))}

            </div>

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

            <div className="assessment-submit">

              <button
                onClick={submitAssessment}
                disabled={saving}
              >

                {saving
                  ? 'Saving Assessment...'
                  : 'Submit Assessment →'}

              </button>

            </div>

          </>

        )}

      </main>

    </div>

  )

}

export default Assessment