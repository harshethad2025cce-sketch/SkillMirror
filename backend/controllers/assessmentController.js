import Assessment from '../models/Assessment.js'
import careers from '../data/careers.js'

// Get saved assessment
export const getAssessment = async (req, res) => {

  try {

    const career = req.user.selectedCareer?.name

    if (!career) {
      return res.status(200).json({
        success: true,
        assessment: null
      })
    }

    const assessment = await Assessment.findOne({
      user: req.user._id,
      career: career
    })

    res.status(200).json({
      success: true,
      assessment
    })

  } catch (error) {

    res.status(500).json({
      message: 'Unable to fetch assessment'
    })

  }

}


// Save or update assessment
export const saveAssessment = async (req, res) => {

  try {

    const { ratings } = req.body

    const career = careers.find(
      item => item.name === req.user.selectedCareer?.name
    )

    if (!career) {
      return res.status(400).json({
        message: 'Please select a career first'
      })
    }

    if (
      !ratings ||
      typeof ratings !== 'object' ||
      Array.isArray(ratings)
    ) {
      return res.status(400).json({
        message: 'Invalid skill ratings'
      })
    }

    const skills = career.skills

    const validLevels = [0, 25, 50, 75, 100]

    const validRatings =
      Object.keys(ratings).length === skills.length &&
      skills.every(skill =>
        Object.hasOwn(ratings, skill) &&
        validLevels.includes(ratings[skill])
      )

    if (!validRatings) {
      return res.status(400).json({
        message: 'Please provide valid ratings for all required skills'
      })
    }

    // Calculate score in backend
    const score = Math.round(
      skills.reduce(
        (total, skill) => total + ratings[skill],
        0
      ) / skills.length
    )

    // Save or update MongoDB assessment
    const assessment = await Assessment.findOneAndUpdate(

      {
        user: req.user._id,
        career: career.name
      },

      {
        $set: {
          ratings,
          score
        }
      },

      {
        upsert: true,
        returnDocument: 'after',
        runValidators: true
      }

    )

    res.status(200).json({
      success: true,
      message: 'Assessment saved successfully!',
      assessment
    })

  } catch (error) {

    res.status(500).json({
      message: 'Unable to save assessment'
    })

  }

}