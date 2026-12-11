import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import API from '../api/axios'
import Sidebar from '../components/Sidebar'
import '../App.css'
import { logout } from '../utils/auth'

function Dashboard() {

  const navigate = useNavigate()

  const [user, setUser] = useState(null)
  const [career, setCareer] = useState(null)
  const [result, setResult] = useState(null)
  const [roadmap, setRoadmap] = useState(null)
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')

  const userName = user?.name || 'Student'

  const handleLogout = () => {
    logout(navigate)
  }

  useEffect(() => {

    const fetchDashboard = async () => {

      try {

        const token = localStorage.getItem('token')

        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

        const [
          profileResponse,
          careerResponse,
          assessmentResponse,
          roadmapResponse
        ] = await Promise.all([

          API.get('/auth/profile', config),

          API.get('/career/selected', config),

          API.get('/assessment', config),

          API.get('/roadmap', config)

        ])

        setUser(profileResponse.data.user)

        setCareer(
          careerResponse.data.selectedCareer
        )

        setResult(
          assessmentResponse.data.assessment
        )

        setRoadmap(
          roadmapResponse.data.roadmap
        )

      } catch (error) {

        if (error.response?.status === 401) {

          handleLogout()
          return

        }

        setMessage(
          error.response?.data?.message ||
          'Unable to load dashboard details'
        )

      } finally {

        setLoading(false)

      }

    }

    fetchDashboard()

  }, [])

  const validResult =
    career &&
    result &&
    career.name === result.career

  const validRoadmap =
    validResult &&
    roadmap &&
    career.name === roadmap.career &&
    Array.isArray(roadmap.tasks)

  const skills = validResult

    ? career.skills.map(name => ({
        name,
        level: result.ratings[name]
      }))

    : []

  const strongSkills = skills.filter(
    skill => skill.level >= 75
  )

  const missingSkills = skills.filter(
    skill => skill.level < 75
  )

  const learningTasks = validRoadmap
    ? roadmap.tasks
    : []

  const completedTasks = learningTasks.filter(
    task => task.completed
  )

  const learningProgress = validRoadmap
    ? roadmap.progress
    : 0

  const score = validResult
    ? result.score
    : 0

  const recommendations = learningTasks

    .filter(task => !task.completed)

    .map(task => ({
      name: task.skill,
      level: task.level
    }))

    .sort((a, b) => a.level - b.level)

    .slice(0, 3)

  return (

    <div className="dashboard">

      <Sidebar />

      <main className="dashboard-main">

        {loading ? (

          <p>Loading your dashboard...</p>

        ) : message ? (

          <p style={{
            color: 'red',
            textAlign: 'center'
          }}>
            {message}
          </p>

        ) : (

          <>

            <div className="dashboard-header">

              <div>

                <h1>
                  Welcome Back, {userName}! 👋
                </h1>

                <p>
                  Let's build your future, one skill at a time.
                </p>

              </div>

              <div className="avatar">

                {userName.charAt(0).toUpperCase()}

              </div>

            </div>

            <div className="career-banner">

              <h2>Your Career Journey</h2>

              <p>
                Target Career: {
                  career ? career.name : 'Not Selected'
                }
              </p>

              <h1>
                {validResult ? `${score}%` : '—'}
              </h1>

              <p>Overall Self-Assessment Score</p>

              <div className="banner-progress">

                <div style={{
                  width: `${score}%`
                }}></div>

              </div>

            </div>

            {!career && (

              <div className="dashboard-alert">

                <h3>🎯 Start Your Career Journey</h3>

                <p>
                  Select your career goal to get started.
                </p>

                <Link to="/career">
                  Select Career Goal →
                </Link>

              </div>

            )}

            {career && !validResult && (

              <div className="dashboard-alert">

                <h3>
                  📝 Complete Your Skill Assessment
                </h3>

                <p>
                  Assess your skills to discover your
                  strengths and areas for improvement.
                </p>

                <Link to="/assessment">
                  Start Assessment →
                </Link>

              </div>

            )}

            {validRoadmap &&
              learningTasks.length > 0 &&
              learningProgress === 100 && (

              <div className="dashboard-alert">

                <h3>🏆 Roadmap Completed!</h3>

                <p>
                  Congratulations! You have completed
                  all your learning tasks. Reassess your
                  skills to measure your improvement.
                </p>

                <Link to="/assessment">
                  Reassess My Skills →
                </Link>

              </div>

            )}

            <div className="dashboard-cards">

              <div className="stat-card">

                <span>🎯</span>

                <h3>Strong Skills</h3>

                <h1>{strongSkills.length}</h1>

                <p>Your current strengths</p>

              </div>

              <div className="stat-card">

                <span>📊</span>

                <h3>Skill Gaps</h3>

                <h1>{missingSkills.length}</h1>

                <p>Areas to improve</p>

              </div>

              <div className="stat-card">

                <span>📚</span>

                <h3>Completed Tasks</h3>

                <h1>
                  {validResult && !validRoadmap &&
                  missingSkills.length > 0
                    ? '—'
                    : completedTasks.length}
                </h1>

                <p>Keep learning!</p>

              </div>

              <div className="stat-card">

                <span>📈</span>

                <h3>Learning Progress</h3>

                <h1>

                  {validResult && missingSkills.length === 0
                    ? 'N/A'
                    : validResult && !validRoadmap
                    ? '—'
                    : `${learningProgress}%`}

                </h1>

                <p>

                  {validResult && missingSkills.length === 0
                    ? 'No learning tasks required'
                    : 'Stay consistent'}

                </p>

              </div>

            </div>

            <div className="dashboard-bottom">

              <div className="skill-section">

                <h2>My Skills</h2>

                {skills.length === 0 ? (

                  <p>
                    Complete your assessment to view
                    your skills.
                  </p>

                ) : (

                  skills.map(skill => (

                    <div
                      className="skill-item"
                      key={skill.name}
                    >

                      <div className="skill-info">

                        <span>{skill.name}</span>

                        <span>{skill.level}%</span>

                      </div>

                      <div className="skill-progress">

                        <div

                          style={{

                            width: `${skill.level}%`,

                            background:
                              skill.level >= 75
                                ? '#16a34a'
                                : skill.level >= 50
                                ? '#eab308'
                                : '#dc2626'

                          }}

                        ></div>

                      </div>

                    </div>

                  ))

                )}

              </div>

              <div className="recommendation-section">

                <h2>Recommended for You</h2>

                {!validResult ? (

                  <p>
                    Complete your assessment to receive
                    personalized recommendations.
                  </p>

                ) : !validRoadmap &&
                    missingSkills.length > 0 ? (

                  <p>
                    Your learning roadmap is currently
                    unavailable. Open Learning Roadmap
                    to check your tasks.
                  </p>

                ) : recommendations.length === 0 ? (

                  <div className="recommendation">

                    <h3>Great Work! 🎉</h3>

                    <p>
                      No pending learning recommendations.
                      Reassess your skills to measure
                      improvement.
                    </p>

                  </div>

                ) : (

                  recommendations.map(skill => (

                    <div
                      className="recommendation"
                      key={skill.name}
                    >

                      <h3>{skill.name}</h3>

                      <p>
                        Current proficiency: {skill.level}%
                      </p>

                      <p

                        style={{

                          color: skill.level < 50
                            ? '#dc2626'
                            : '#ca8a04'

                        }}

                      >

                        {skill.level < 50
                          ? 'High Priority'
                          : 'Medium Priority'}

                      </p>

                    </div>

                  ))

                )}

                <Link
                  to="/roadmap"
                  className="dashboard-roadmap-link"
                >

                  View Learning Roadmap →

                </Link>

              </div>

            </div>

          </>

        )}

      </main>

    </div>

  )

}

export default Dashboard