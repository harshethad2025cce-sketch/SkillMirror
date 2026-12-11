import User from '../models/User.js'

export const getProfile = async (req, res) => {

  res.status(200).json({
    success: true,
    user: req.user
  })

}

export const updateProfile = async (req, res) => {

  try {

    const {
      name,
      college,
      degree,
      year,
      skills
    } = req.body

    if (
      typeof name !== 'string' ||
      typeof college !== 'string' ||
      typeof degree !== 'string' ||
      !name.trim() ||
      !college.trim() ||
      !degree.trim() ||
      !['1', '2', '3', '4', 'Graduate'].includes(year)
    ) {

      return res.status(400).json({
        message: 'Please fill all required fields'
      })

    }

    if (
      !Array.isArray(skills) ||
      skills.some(s => typeof s !== 'string')
    ) {

      return res.status(400).json({
        message: 'Invalid skills'
      })

    }

    const updatedUser = await User.findByIdAndUpdate(

      req.user._id,

      {
        name: name.trim(),
        college: college.trim(),
        degree: degree.trim(),
        year,
        skills: skills.map(s => s.trim()).filter(Boolean)
      },

      {
        returnDocument: 'after',
        runValidators: true
      }

    ).select('-password')

    if (!updatedUser) {

      return res.status(404).json({
        message: 'User not found'
      })

    }

    res.status(200).json({

      success: true,

      message: 'Profile updated successfully!',

      user: updatedUser

    })

  } catch (error) {

    res.status(500).json({

      message: 'Unable to update profile'

    })

  }

}