import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import Sidebar from '../components/Sidebar'
import '../App.css'
import { logout } from '../utils/auth'

function Progress() {

  const navigate = useNavigate()

  const [career, setCareer] = useState(null)
  const [result, setResult] = useState(null)
  const [roadmap, setRoadmap] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const user = JSON.parse(
    localStorage.getItem('user') || 'null'
  )

  const handleLogout = () => {
    logout(navigate)
  }

  useEffect(() => {

    const fetchProgress = async () => {

      try {

        const token = localStorage.getItem('token')

        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

        const [
          careerResponse,
          assessmentResponse,
          roadmapResponse
        ] = await Promise.all([

          API.get('/career/selected', config),

          API.get('/assessment', config),

          API.get('/roadmap', config)

        ])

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

        setError(
          error.response?.data?.message ||
          'Unable to load your learning progress'
        )

      } finally {

        setLoading(false)

      }

    }

    fetchProgress()

  }, [])

  const validResult =
    career &&
    result &&
    roadmap &&
    career.name === result.career &&
    career.name === roadmap.career

  const skills = validResult

    ? career.skills.map(name => ({
        name,
        level: result.ratings[name]
      }))

    : []

  const learningTasks = validResult

    ? roadmap.tasks.map(task => ({
        name: task.skill,
        level: task.level,
        priority: task.priority,
        completed: task.completed
      }))

    : []

  const completedTasks = learningTasks.filter(
    skill => skill.completed
  )

  const pendingTasks = learningTasks.filter(
    skill => !skill.completed
  )

  const strongSkills = skills.filter(
    skill => skill.level >= 75
  )

  const progress = validResult
    ? roadmap.progress
    : 0

  const progressLabel = learningTasks.length
    ? `${progress}%`
    : 'N/A'

  const achievements = [

    {
      icon: '🎯',
      name: 'Career Explorer',
      description: 'Selected your career goal',
      unlocked: Boolean(career)
    },

    {
      icon: '📝',
      name: 'Skill Explorer',
      description: 'Completed your skill assessment',
      unlocked: Boolean(validResult)
    },

    {
      icon: '🚀',
      name: 'First Step',
      description: 'Completed your first learning task',
      unlocked: completedTasks.length >= 1
    },

    {
      icon: '🔥',
      name: 'Halfway Hero',
      description: 'Completed 50% of your roadmap',
      unlocked: progress >= 50
    },

    {
      icon: '🏆',
      name: 'Roadmap Champion',
      description: 'Completed all roadmap tasks',
      unlocked:
        learningTasks.length > 0 &&
        progress === 100
    }

  ]

  return (

    <div className="dashboard">

      <Sidebar />

      <main className="dashboard-main">

        <div className="dashboard-header">

          <div>

            <h1>My Progress 📈</h1>

            <p>
              Track your learning journey and achievements.
            </p>

          </div>

          <div className="avatar">

            {user?.name?.charAt(0).toUpperCase() || 'S'}

          </div>

        </div>

        {loading ? (

          <p>Loading your learning progress...</p>

        ) : error ? (

          <p style={{
            color: 'red',
            textAlign: 'center'
          }}>
            {error}
          </p>

        ) : !career ? (

          <div className="profile-section">

            <h2>No Career Selected</h2>

            <p>
              Select your career goal to begin
              tracking your learning journey.
            </p>

            <button onClick={() => navigate('/career')}>
              Select Career Goal →
            </button>

          </div>

        ) : !validResult ? (

          <div className="profile-section">

            <h2>Start Your Learning Journey</h2>

            <p>
              Complete your skill assessment to begin
              tracking your progress.
            </p>

            <button onClick={() => navigate('/assessment')}>
              Start Assessment →
            </button>

          </div>

        ) : (

          <>

            <div className="career-banner">

              <h2>Your Learning Progress</h2>

              <p>Target Career: {career.name}</p>

              <h1>{progressLabel}</h1>

              <p>Overall Roadmap Completion</p>

              <div className="banner-progress">

                <div
                  style={{
                    width: `${progress}%`
                  }}
                ></div>

              </div>

            </div>

            <div className="progress-summary">

              <div className="stat-card">

                <span>📚</span>

                <h3>Total Learning Tasks</h3>

                <h1>{learningTasks.length}</h1>

              </div>

              <div className="stat-card">

                <span>✅</span>

                <h3>Completed Tasks</h3>

                <h1>{completedTasks.length}</h1>

              </div>

              <div className="stat-card">

                <span>⏳</span>

                <h3>Pending Tasks</h3>

                <h1>{pendingTasks.length}</h1>

              </div>

              <div className="stat-card">

                <span>💪</span>

                <h3>Strong Skills</h3>

                <h1>{strongSkills.length}</h1>

              </div>

            </div>

            <div className="progress-overview">

              <div className="progress-chart-card">

                <h2>Learning Overview</h2>

                <div

                  className="progress-circle"

                  style={{
                    background: `conic-gradient(
                      #4f46e5 ${progress}%,
                      #e2e8f0 ${progress}%
                    )`
                  }}

                >

                  <div className="progress-circle-inner">

                    <h1>{progressLabel}</h1>

                    <p>
                      {learningTasks.length
                        ? 'Completed'
                        : 'No tasks'}
                    </p>

                  </div>

                </div>

                <div className="progress-legend">

                  <p>

                    <span className="legend-completed"></span>

                    Completed: {completedTasks.length}

                  </p>

                  <p>

                    <span className="legend-pending"></span>

                    Pending: {pendingTasks.length}

                  </p>

                </div>

              </div>

              <div className="progress-chart-card">

                <h2>Assessed Skill Levels</h2>

                <p>
                  Overall Self-Assessment Score: {result.score}%
                </p>

                {skills.map(skill => (

                  <div
                    className="progress-skill"
                    key={skill.name}
                  >

                    <div className="progress-skill-heading">

                      <strong>{skill.name}</strong>

                      <span>{skill.level}%</span>

                    </div>

                    <div className="gap-progress">

                      <div
                        style={{
                          width: `${skill.level}%`,
                          background: '#4f46e5'
                        }}
                      ></div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            <div className="progress-task-section">

              <h2>✅ Completed Learning Tasks</h2>

              {completedTasks.length === 0 ? (

                <p>
                  {learningTasks.length
                    ? 'No completed tasks yet. Start learning!'
                    : 'No learning tasks required for your current assessment.'}
                </p>

              ) : (

                completedTasks.map(skill => (

                  <div
                    className="progress-task"
                    key={skill.name}
                  >

                    <strong>{skill.name}</strong>

                    <span className="task-completed">
                      ✓ Completed
                    </span>

                  </div>

                ))

              )}

            </div>

            <div className="progress-task-section">

              <h2>⏳ Pending Learning Tasks</h2>

              {pendingTasks.length === 0 ? (

                <p>No pending learning tasks!</p>

              ) : (

                pendingTasks.map(skill => (

                  <div
                    className="progress-task"
                    key={skill.name}
                  >

                    <strong>{skill.name}</strong>

                    <span className="task-pending">
                      Pending
                    </span>

                  </div>

                ))

              )}

            </div>

            <div className="achievement-section">

              <h2>🏆 My Achievements</h2>

              <p>
                Unlock milestones as you continue learning.
              </p>

              <div className="achievement-grid">

                {achievements.map(item => (

                  <div

                    key={item.name}

                    className={
                      item.unlocked
                        ? 'achievement-card unlocked'
                        : 'achievement-card locked'
                    }

                  >

                    <div className="achievement-icon">

                      {item.unlocked ? item.icon : '🔒'}

                    </div>

                    <h3>{item.name}</h3>

                    <p>{item.description}</p>

                    <span>

                      {item.unlocked
                        ? '✓ Unlocked'
                        : 'Locked'}

                    </span>

                  </div>

                ))}

              </div>

            </div>

            <div className="gap-actions">

              <button
                onClick={() => navigate('/assessment')}
              >

                Reassess My Skills

              </button>

              <button
                onClick={() => navigate('/roadmap')}
              >

                Continue Learning →

              </button>

            </div>

          </>

        )}

      </main>

    </div>

  )

}

export default Progress