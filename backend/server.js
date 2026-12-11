import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'

import connectDB from './config/db.js'

import authRoutes from './routes/authRoutes.js'
import careerRoutes from './routes/careerRoutes.js'
import assessmentRoutes from './routes/assessmentRoutes.js'
import roadmapRoutes from './routes/roadmapRoutes.js'

dotenv.config()

const app = express()

app.use(cors({
  origin: [
    'http://localhost:5173',
    'http://localhost:5174',
    'https://skill-mirror-nu.vercel.app'
  ]
}))

app.use(express.json())

// API Routes

app.use('/api/auth', authRoutes)

app.use('/api/career', careerRoutes)

app.use('/api/assessment', assessmentRoutes)

app.use('/api/roadmap', roadmapRoutes)

// Home Route

app.get('/', (req, res) => {
  res.send('SkillMirror Backend is Running!')
})

// Health Check

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'SkillMirror API is working'
  })
})

// Start Server

const PORT = process.env.PORT || 5000

const startServer = async () => {

  await connectDB()

  app.listen(PORT, () => {
    console.log(
      `SkillMirror Server running on port ${PORT}`
    )
  })

}

startServer()