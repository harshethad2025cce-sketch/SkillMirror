import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import Sidebar from '../components/Sidebar'
import '../App.css'
import { logout } from '../utils/auth'

function SkillGaps() {

  const navigate = useNavigate()

  const [result, setResult] = useState(null)
  const [career, setCareer] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const user = JSON.parse(
    localStorage.getItem('user') || 'null'
  )

  const handleLogout = () => {
    logout(navigate)
  }

  useEffect(() => {

    const fetchSkillGaps = async () => {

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

          setResult(savedAssessment)

        } else {

          setResult(null)

        }

      } catch (error) {

        if (error.response?.status === 401) {

          handleLogout()
          return

        }

        setError(
          error.response?.data?.message ||
          'Unable to load skill gap analysis'
        )

      } finally {

        setLoading(false)

      }

    }

    fetchSkillGaps()

  }, [])

  const validResult =
    result && career && result.career === career.name

  const skills = validResult
    ? career.skills.map(name => ({
        name,
        level: result.ratings[name]
      }))
    : []

  const strongSkills = skills.filter(
    skill => skill.level >= 75
  )

  const improvementSkills = skills.filter(
    skill => skill.level >= 50 && skill.level < 75
  )

  const criticalSkills = skills.filter(
    skill => skill.level < 50
  )

  const getStatus = (level) => {

    if (level >= 75) return 'Strong Skill'

    if (level >= 50) return 'Needs Improvement'

    return 'Critical Gap'

  }

  const getColor = (level) => {

    if (level >= 75) return '#16a34a'

    if (level >= 50) return '#eab308'

    return '#dc2626'

  }

  return (

    <div className="dashboard">

      <Sidebar />

      <main className="dashboard-main">

        <div className="dashboard-header">

          <div>

            <h1>Skill Gap Analysis 📊</h1>

            <p>
              Discover your strengths and areas for improvement.
            </p>

          </div>

          <div className="avatar">

            {user?.name?.charAt(0).toUpperCase() || 'S'}

          </div>

        </div>

        {loading ? (

          <p>Loading your skill gap analysis...</p>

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
              Select your career goal before viewing
              your skill gap analysis.
            </p>

            <button onClick={() => navigate('/career')}>
              Select Career Goal →
            </button>

          </div>

        ) : !validResult ? (

          <div className="profile-section">

            <h2>No Assessment Results</h2>

            <p>
              Complete the skill assessment for your
              selected career to view your skill gaps.
            </p>

            <button onClick={() => navigate('/assessment')}>
              Start Assessment →
            </button>

          </div>

        ) : (

          <>

            <div className="career-banner">

              <h2>Your Skill Analysis</h2>

              <p>Target Career: {result.career}</p>

              <h1>{result.score}%</h1>

              <p>Overall Self-Assessment Score</p>

              <div className="banner-progress">

                <div
                  style={{
                    width: `${result.score}%`
                  }}
                ></div>

              </div>

            </div>

            <div className="gap-summary">

              <div className="gap-stat strong-card">

                <span>🏆</span>

                <h3>Strong Skills</h3>

                <h1>{strongSkills.length}</h1>

                <p>Your current strengths</p>

              </div>

              <div className="gap-stat improvement-card">

                <span>📈</span>

                <h3>Needs Improvement</h3>

                <h1>{improvementSkills.length}</h1>

                <p>Skills to strengthen</p>

              </div>

              <div className="gap-stat critical-card">

                <span>🎯</span>

                <h3>Critical Skill Gaps</h3>

                <h1>{criticalSkills.length}</h1>

                <p>High priority learning</p>

              </div>

            </div>

            <div className="gap-analysis-section">

              <h2>Detailed Skill Analysis</h2>

              <p>
                Understand your current proficiency
                in each required skill.
              </p>

              {skills.map((skill) => (

                <div
                  className="gap-item"
                  key={skill.name}
                >

                  <div className="gap-heading">

                    <h3>{skill.name}</h3>

                    <span
                      style={{
                        color: getColor(skill.level)
                      }}
                    >

                      {getStatus(skill.level)}

                    </span>

                  </div>

                  <div className="gap-progress">

                    <div
                      style={{
                        width: `${skill.level}%`,
                        background: getColor(skill.level)
                      }}
                    ></div>

                  </div>

                  <div className="gap-details">

                    <span>
                      Current Level: {skill.level}%
                    </span>

                    <span>
                      Gap to Full Proficiency:
                      {' '}{100 - skill.level}%
                    </span>

                  </div>

                </div>

              ))}

            </div>

            <div className="priority-section">

              <h2>🔥 Priority Skills to Learn</h2>

              <p>
                Focus on these skills to improve your
                career preparation.
              </p>

              {criticalSkills.length === 0 &&
               improvementSkills.length === 0 ? (

                <p>
                  Great work! All your skills are
                  in the strong category.
                </p>

              ) : (

                [...criticalSkills, ...improvementSkills]

                  .sort((a, b) => a.level - b.level)

                  .map((skill, index) => (

                    <div
                      className="priority-item"
                      key={skill.name}
                    >

                      <div className="priority-number">

                        {index + 1}

                      </div>

                      <div>

                        <h3>{skill.name}</h3>

                        <p>
                          Current proficiency: {skill.level}%
                        </p>

                      </div>

                      <span
                        style={{
                          color: getColor(skill.level)
                        }}
                      >

                        {skill.level < 50
                          ? 'High Priority'
                          : 'Medium Priority'}

                      </span>

                    </div>

                  ))

              )}

              <div className="gap-actions">

                <button
                  onClick={() => navigate('/assessment')}
                >

                  Retake Assessment

                </button>

                <button
                  onClick={() => navigate('/roadmap')}
                >

                  View Learning Roadmap →

                </button>

              </div>

            </div>

          </>

        )}

      </main>

    </div>

  )

}

export default SkillGaps