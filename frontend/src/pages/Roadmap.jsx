import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import API from '../api/axios'
import Sidebar from '../components/Sidebar'
import '../App.css'
import { logout } from '../utils/auth'

function Roadmap() {

  const navigate = useNavigate()

  const [roadmapData, setRoadmapData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [success, setSuccess] = useState(false)

  const user = JSON.parse(
    localStorage.getItem('user') || 'null'
  )

  const handleLogout = () => {
    logout(navigate)
  }

  useEffect(() => {

    const fetchRoadmap = async () => {

      try {

        const token = localStorage.getItem('token')

        const response = await API.get(
          '/roadmap',
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = response.data.roadmap

        setRoadmapData(data)

      } catch (error) {

        if (error.response?.status === 401) {

          handleLogout()
          return

        }

        setError(
          error.response?.data?.message ||
          'Unable to load learning roadmap'
        )

      } finally {

        setLoading(false)

      }

    }

    fetchRoadmap()

  }, [])

  const resources = {

    'HTML': {
      topics: [
        'HTML Elements',
        'Forms',
        'Semantic HTML'
      ],
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTML'
    },

    'CSS': {
      topics: [
        'Selectors',
        'Flexbox',
        'Grid',
        'Responsive Design'
      ],
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS'
    },

    'JavaScript': {
      topics: [
        'Variables',
        'Functions',
        'Arrays',
        'DOM',
        'Promises'
      ],
      url: 'https://javascript.info/'
    },

    'React': {
      topics: [
        'Components',
        'Props',
        'Hooks',
        'React Router'
      ],
      url: 'https://react.dev/learn'
    },

    'Node.js': {
      topics: [
        'Node Basics',
        'Modules',
        'File System',
        'Async Programming'
      ],
      url: 'https://nodejs.org/en/learn'
    },

    'Express': {
      topics: [
        'Routing',
        'Middleware',
        'REST APIs'
      ],
      url: 'https://expressjs.com/'
    },

    'MongoDB': {
      topics: [
        'Documents',
        'Collections',
        'CRUD',
        'Aggregation'
      ],
      url: 'https://learn.mongodb.com/'
    },

    'Git': {
      topics: [
        'Repositories',
        'Commits',
        'Branches',
        'Merging'
      ],
      url: 'https://git-scm.com/book/en/v2'
    },

    'Python': {
      topics: [
        'Python Basics',
        'Functions',
        'OOP',
        'Libraries'
      ],
      url: 'https://docs.python.org/3/tutorial/'
    },

    'SQL': {
      topics: [
        'Queries',
        'Joins',
        'Subqueries',
        'Database Design'
      ],
      url: 'https://sqlbolt.com/'
    },

    'Machine Learning': {
      topics: [
        'Regression',
        'Classification',
        'Model Evaluation'
      ],
      url: 'https://developers.google.com/machine-learning/crash-course'
    },

    'ESP32': {
      topics: [
        'GPIO',
        'Sensors',
        'Wi-Fi',
        'Communication'
      ],
      url: 'https://docs.espressif.com/projects/esp-idf/en/latest/esp32/'
    },

    'Arduino': {
      topics: [
        'Digital Pins',
        'Analog Pins',
        'Sensors',
        'Interfacing'
      ],
      url: 'https://docs.arduino.cc/'
    },

    'C': {
      topics: [
        'Variables',
        'Functions',
        'Arrays',
        'Pointers'
      ],
      url: 'https://www.learn-c.org/'
    },

    'C++': {
      topics: [
        'Classes',
        'Objects',
        'Inheritance',
        'STL'
      ],
      url: 'https://www.learncpp.com/'
    },

    'Digital Electronics': {
      topics: [
        'Number Systems',
        'Logic Gates',
        'Boolean Algebra',
        'Combinational Circuits',
        'Sequential Circuits'
      ],
      url: 'https://www.allaboutcircuits.com/textbook/digital/'
    },

    'Verilog': {
      topics: [
        'Modules',
        'Data Types',
        'Combinational Logic',
        'Sequential Logic',
        'Testbenches'
      ],
      url: 'https://hdlbits.01xz.net/wiki/Main_Page'
    },

    'SystemVerilog': {
      topics: [
        'Data Types',
        'Interfaces',
        'Assertions',
        'Object Oriented Programming',
        'Verification Basics'
      ],
      url: 'https://verificationguide.com/systemverilog/'
    },

    'CMOS': {
      topics: [
        'MOSFET Fundamentals',
        'NMOS and PMOS',
        'CMOS Inverter',
        'CMOS Logic Gates',
        'Power Consumption'
      ],
      url: 'https://www.google.com/search?q=CMOS+VLSI+NPTEL+course'
    },

    'FPGA': {
      topics: [
        'FPGA Architecture',
        'Logic Blocks',
        'HDL Programming',
        'Synthesis',
        'FPGA Mini Project'
      ],
      url: 'https://nandland.com/'
    },

    'Static Timing Analysis': {
      topics: [
        'Setup Time',
        'Hold Time',
        'Clock Skew',
        'Timing Paths',
        'Timing Slack',
        'Timing Constraints'
      ],
      url: 'https://www.google.com/search?q=static+timing+analysis+VLSI+tutorial'
    }

  }

  const roadmap = roadmapData
    ? roadmapData.tasks.map(task => ({

        name: task.skill,

        level: task.level,

        priority: task.priority,

        completed: task.completed,

        duration: task.level === 0
          ? 14
          : task.level < 50
          ? 10
          : 7,

        topics: resources[task.skill]?.topics || [
          `${task.skill} Fundamentals`,
          `${task.skill} Practical Exercises`,
          `${task.skill} Mini Project`
        ],

        url: resources[task.skill]?.url ||
          `https://www.google.com/search?q=${encodeURIComponent(
            task.skill + ' beginner tutorial'
          )}`

      }))
    : []

  const completedCount =
    roadmapData?.completedTasks || 0

  const progress =
    roadmapData?.progress || 0

  const totalDays = roadmap.reduce(
    (total, item) => total + item.duration,
    0
  )

  const toggleComplete = async (item) => {

    if (saving) return

    setSaving(true)
    setMessage('')

    try {

      const token = localStorage.getItem('token')

      const response = await API.put(

        '/roadmap',

        {
          skill: item.name,
          completed: !item.completed
        },

        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }

      )

      const updatedRoadmap =
        response.data.roadmap

      setRoadmapData(updatedRoadmap)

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
        'Unable to update learning progress'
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

            <h1>Learning Roadmap 🗺️</h1>

            <p>
              Your personalized path to career preparation.
            </p>

          </div>

          <div className="avatar">

            {user?.name?.charAt(0).toUpperCase() || 'S'}

          </div>

        </div>

        {loading ? (

          <p>Loading your learning roadmap...</p>

        ) : error ? (

          <p style={{
            color: 'red',
            textAlign: 'center'
          }}>
            {error}
          </p>

        ) : !roadmapData ? (

          <div className="profile-section">

            <h2>No Assessment Found</h2>

            <p>
              Complete your skill assessment to generate
              your personalized learning roadmap.
            </p>

            <button onClick={() => navigate('/assessment')}>
              Start Assessment →
            </button>

          </div>

        ) : (

          <>

            <div className="career-banner">

              <h2>Your Personalized Learning Plan</h2>

              <p>Target Career: {roadmapData.career}</p>

              <h1>
                {roadmap.length ? `${progress}%` : 'N/A'}
              </h1>

              <p>Learning Tasks Completed</p>

              <div className="banner-progress">

                <div
                  style={{
                    width: `${progress}%`
                  }}
                ></div>

              </div>

            </div>

            <div className="roadmap-summary">

              <div className="stat-card">

                <span>📚</span>

                <h3>Skills to Improve</h3>

                <h1>{roadmap.length}</h1>

              </div>

              <div className="stat-card">

                <span>⏳</span>

                <h3>Estimated Duration</h3>

                <h1>{totalDays} Days</h1>

              </div>

              <div className="stat-card">

                <span>🏆</span>

                <h3>Completed Tasks</h3>

                <h1>
                  {completedCount}/{roadmap.length}
                </h1>

              </div>

            </div>

            <h2 className="section-heading">
              Your Learning Journey
            </h2>

            {roadmap.length === 0 && (

              <div className="profile-section">

                <h2>Great Work! 🎉</h2>

                <p>
                  All your assessed skills are currently
                  in the strong category.
                </p>

                <button
                  onClick={() => navigate('/assessment')}
                >
                  Retake Assessment
                </button>

              </div>

            )}

            {message && (

              <div
                className="profile-message"
                role="status"
                style={{
                  color: success ? 'green' : 'red',
                  textAlign: 'center'
                }}
              >
                {message}
              </div>

            )}

            <div className="roadmap-list">

              {roadmap.map((item, index) => (

                <div

                  className={
                    item.completed
                      ? 'roadmap-card completed'
                      : 'roadmap-card'
                  }

                  key={item.name}

                >

                  <div className="roadmap-number">

                    {item.completed
                      ? '✓'
                      : index + 1}

                  </div>

                  <div className="roadmap-content">

                    <div className="roadmap-heading">

                      <h2>{item.name}</h2>

                      <span className={
                        item.priority === 'High'
                          ? 'high-priority'
                          : 'medium-priority'
                      }>

                        {item.priority} Priority

                      </span>

                    </div>

                    <p>
                      Current proficiency: {item.level}%
                    </p>

                    <p>
                      ⏳ Estimated duration: {item.duration} days
                    </p>

                    <h3>Topics to Learn</h3>

                    <div className="skill-tags">

                      {item.topics.map(topic => (

                        <div
                          className="skill-tag"
                          key={topic}
                        >

                          {topic}

                        </div>

                      ))}

                    </div>

                    <div className="roadmap-actions">

                      <a

                        href={item.url}

                        target="_blank"

                        rel="noopener noreferrer"

                        className="resource-link"

                      >

                        Start Learning ↗

                      </a>

                      <button

                        type="button"

                        disabled={saving}

                        className={
                          item.completed
                            ? 'completed-btn'
                            : ''
                        }

                        onClick={() => toggleComplete(item)}

                      >

                        {saving
                          ? 'Saving...'
                          : item.completed
                          ? '✓ Completed — Undo'
                          : 'Mark as Completed'}

                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

            <div className="assessment-submit">

              <button
                onClick={() => navigate('/progress')}
              >

                View My Progress →

              </button>

            </div>

          </>

        )}

      </main>

    </div>

  )

}

export default Roadmap