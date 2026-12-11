import express from 'express'

import {
  getCareers,
  getCareer,
  saveCareer
} from '../controllers/careerController.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', protect, getCareers)

router.get('/selected', protect, getCareer)

router.put('/selected', protect, saveCareer)

export default router