import User from '../models/User.js'
import careers from '../data/careers.js'

export const getCareers = (req, res) => {
  res.status(200).json({
    success: true,
    careers
  })
}

export const getCareer = (req, res) => {
  res.status(200).json({
    success: true,
    selectedCareer: req.user.selectedCareer || null
  })
}

export const saveCareer = async (req, res) => {
  try {
    const { name } = req.body

    const selectedCareer = careers.find(
      career => career.name === name
    )

    if (!selectedCareer) {
      return res.status(400).json({
        message: 'Please select a valid career role'
      })
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { selectedCareer },
      {
        returnDocument: 'after',
        runValidators: true
      }
    )

    if (!updatedUser) {
      return res.status(404).json({
        message: 'User not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Career goal saved successfully!',
      selectedCareer: updatedUser.selectedCareer
    })

  } catch (error) {
    res.status(500).json({
      message: 'Unable to save career goal'
    })
  }
}