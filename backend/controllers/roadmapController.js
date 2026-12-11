import Roadmap from '../models/Roadmap.js'
import Assessment from '../models/Assessment.js'
import careers from '../data/careers.js'

const buildRoadmap = (career, assessment, completedSkills) => {

  const tasks = career.skills

    .map(skill => ({
      skill,
      level: assessment.ratings.get(skill)
    }))

    .filter(item => item.level < 75)

    .sort((a, b) => a.level - b.level)

    .map(item => ({
      skill: item.skill,
      level: item.level,
      priority: item.level < 50 ? 'High' : 'Medium',
      completed: completedSkills.includes(item.skill)
    }))

  const totalTasks = tasks.length

  const completedTasks = tasks.filter(
    task => task.completed
  ).length

  const progress = totalTasks
    ? Math.round((completedTasks / totalTasks) * 100)
    : 0

  return {
    career: career.name,
    tasks,
    totalTasks,
    completedTasks,
    progress
  }

}

// GET LEARNING ROADMAP

export const getRoadmap = async (req, res) => {

  try {

    const career = careers.find(
      item => item.name === req.user.selectedCareer?.name
    )

    if (!career) {

      return res.status(200).json({
        success: true,
        roadmap: null,
        message: 'Please select a career first'
      })

    }

    const assessment = await Assessment.findOne({
      user: req.user._id,
      career: career.name
    })

    if (!assessment) {

      return res.status(200).json({
        success: true,
        roadmap: null,
        message: 'Please complete your assessment first'
      })

    }

    const savedRoadmap = await Roadmap.findOne({
      user: req.user._id,
      career: career.name
    })

    const roadmap = buildRoadmap(
      career,
      assessment,
      savedRoadmap?.completedSkills || []
    )

    res.status(200).json({
      success: true,
      roadmap
    })

  } catch (error) {

    res.status(500).json({
      message: 'Unable to fetch learning roadmap'
    })

  }

}

// UPDATE LEARNING TASK

export const updateRoadmap = async (req, res) => {

  try {

    const { skill, completed } = req.body

    if (
      typeof skill !== 'string' ||
      typeof completed !== 'boolean'
    ) {

      return res.status(400).json({
        message: 'Invalid task details'
      })

    }

    const career = careers.find(
      item => item.name === req.user.selectedCareer?.name
    )

    if (!career) {

      return res.status(400).json({
        message: 'Please select a career first'
      })

    }

    const assessment = await Assessment.findOne({
      user: req.user._id,
      career: career.name
    })

    if (!assessment) {

      return res.status(400).json({
        message: 'Please complete your assessment first'
      })

    }

    if (
      !career.skills.includes(skill) ||
      !assessment.ratings.has(skill) ||
      assessment.ratings.get(skill) >= 75
    ) {

      return res.status(400).json({
        message: 'Invalid learning task'
      })

    }

    const update = completed
      ? {
          $addToSet: {
            completedSkills: skill
          }
        }
      : {
          $pull: {
            completedSkills: skill
          }
        }

    const savedRoadmap = await Roadmap.findOneAndUpdate(

      {
        user: req.user._id,
        career: career.name
      },

      update,

      {
        upsert: true,
        returnDocument: 'after',
        runValidators: true
      }

    )

    const roadmap = buildRoadmap(
      career,
      assessment,
      savedRoadmap.completedSkills
    )

    res.status(200).json({
      success: true,
      message: completed
        ? 'Learning task completed!'
        : 'Learning task marked as incomplete',
      roadmap
    })

  } catch (error) {

    res.status(500).json({
      message: 'Unable to update learning progress'
    })

  }

}