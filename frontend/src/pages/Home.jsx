
import React from 'react'
import { Link } from 'react-router-dom'
import '../App.css'

function Home() {
  return (
    <div className="app">

      <nav className="navbar">
        <h2>SkillMirror</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>

          <Link to="/login">
            <button>Login</button>
          </Link>
        </div>
      </nav>

      <section className="hero" id="home">

        <span className="tag">
          YOUR FUTURE STARTS HERE
        </span>

        <h1>
          Discover Your Skills.<br />
          <span>Unlock Your Potential.</span>
        </h1>

        <p>
          Identify your skill gaps, build a personalized learning
          roadmap and become career-ready with SkillMirror.
        </p>

        <Link to="/register">
          <button className="start-btn">
            Get Started →
          </button>
        </Link>

      </section>

      <section className="features" id="features">

        <h2>Everything You Need to Grow</h2>

        <div className="cards">

          <div className="card">
            <h1>🎯</h1>
            <h3>Skill Assessment</h3>
            <p>
              Evaluate your current skills and knowledge.
            </p>
          </div>

          <div className="card">
            <h1>📊</h1>
            <h3>Skill Gap Analysis</h3>
            <p>
              Discover the skills missing from your career profile.
            </p>
          </div>

          <div className="card">
            <h1>🗺️</h1>
            <h3>Learning Roadmap</h3>
            <p>
              Get a personalized path to achieve your goals.
            </p>
          </div>

          <div className="card">
            <h1>📈</h1>
            <h3>Progress Tracking</h3>
            <p>
              Monitor your improvement and career readiness.
            </p>
          </div>

        </div>

      </section>

      <footer id="about">
        <h3>SkillMirror</h3>
        <p>Reflect. Improve. Achieve.</p>
        <p>© 2026 SkillMirror</p>
      </footer>

    </div>
  )
}

export default Home
