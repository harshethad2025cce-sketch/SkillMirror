import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({

  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  password: {
    type: String,
    required: true,
    select: false
  },

  college: {
    type: String,
    default: '',
    trim: true
  },

  degree: {
    type: String,
    default: '',
    trim: true
  },

  year: {
    type: String,
    enum: ['', '1', '2', '3', '4', 'Graduate'],
    default: ''
  },

  skills: {
    type: [String],
    default: []
  },

  selectedCareer: {
    type: new mongoose.Schema({

      name: String,
      icon: String,
      description: String,
      skills: [String]

    }, { _id: false }),

    default: null
  }

}, {
  timestamps: true
})

const User = mongoose.model('User', userSchema)

export default User