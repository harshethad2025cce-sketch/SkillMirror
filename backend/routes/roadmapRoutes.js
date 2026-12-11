import express from 'express'

import {
  getRoadmap,
  updateRoadmap
} from '../controllers/roadmapController.js'

import protect from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/', protect, getRoadmap)

router.put('/', protect, updateRoadmap)

export default router