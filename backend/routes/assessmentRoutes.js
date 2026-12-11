import express from 'express'

import {
  getAssessment,
  saveAssessment
} from '../controllers/assessmentController.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router()

// Get saved assessment
router.get('/', protect, getAssessment)

// Save or update assessment
router.put('/', protect, saveAssessment)

export default router