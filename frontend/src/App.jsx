import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Profile from './pages/Profile.jsx'
import Career from './pages/Career.jsx'
import Assessment from './pages/Assessment.jsx'
import SkillGaps from './pages/SkillGaps.jsx'
import Roadmap from './pages/Roadmap.jsx'
import Progress from './pages/Progress.jsx'

import ProtectedRoute from './components/ProtectedRoute.jsx'

import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />

        <Route path="/career" element={
          <ProtectedRoute>
            <Career />
          </ProtectedRoute>
        } />

        <Route path="/assessment" element={
          <ProtectedRoute>
            <Assessment />
          </ProtectedRoute>
        } />

        <Route path="/skillgaps" element={
          <ProtectedRoute>
            <SkillGaps />
          </ProtectedRoute>
        } />

        <Route path="/roadmap" element={
          <ProtectedRoute>
            <Roadmap />
          </ProtectedRoute>
        } />

        <Route path="/progress" element={
          <ProtectedRoute>
            <Progress />
          </ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  )
}

export default App