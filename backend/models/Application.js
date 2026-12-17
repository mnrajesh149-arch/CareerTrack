import mongoose from 'mongoose'
import { APPLICATION_STATUSES } from '../constants/applicationStatuses.js'

const applicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [120, 'Company must be 120 characters or fewer'],
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
      maxlength: [160, 'Role must be 160 characters or fewer'],
    },
    appliedDate: {
      type: Date,
      required: true,
      default: Date.now,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [5000, 'Description must be 5000 characters or fewer'],
      default: '',
    },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: 'Applied',
      required: true,
    },
  },
  { timestamps: true },
)

const Application = mongoose.model('Application', applicationSchema)

export default Application
