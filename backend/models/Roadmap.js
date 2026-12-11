import mongoose from 'mongoose'

const roadmapSchema = new mongoose.Schema({

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },

  career: {
    type: String,
    required: true
  },

  completedSkills: {
    type: [String],
    default: []
  }

}, {
  timestamps: true
})

roadmapSchema.index(
  { user: 1, career: 1 },
  { unique: true }
)

const Roadmap = mongoose.model(
  'Roadmap',
  roadmapSchema
)

export default Roadmap