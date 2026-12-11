import mongoose from 'mongoose'

const assessmentSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  career: {
    type: String,
    required: true
  },

  ratings: {
    type: Map,
    of: Number,
    required: true
  },

  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  }

}, {
  timestamps: true
})

assessmentSchema.index(
  { user: 1, career: 1 },
  { unique: true }
)

const Assessment = mongoose.model(
  'Assessment',
  assessmentSchema
)

export default Assessment