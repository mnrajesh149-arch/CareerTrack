import mongoose from 'mongoose'
import Application from '../models/Application.js'

export async function listApplications(req, res, next) {
  try {
    const applications = await Application.find().sort({ appliedDate: -1 })
    return res.json(applications)
  } catch (error) {
    return next(error)
  }
}

export async function getApplication(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid application id' })
    }

    const application = await Application.findById(req.params.id)
    if (!application) {
      return res.status(404).json({ error: 'Application not found' })
    }

    return res.json(application)
  } catch (error) {
    return next(error)
  }
}

export async function createApplication(req, res, next) {
  try {
    const application = await Application.create(req.body)
    return res.status(201).json(application)
  } catch (error) {
    return next(error)
  }
}

export async function updateApplication(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid application id' })
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    )
    if (!application) {
      return res.status(404).json({ error: 'Application not found' })
    }

    return res.json(application)
  } catch (error) {
    return next(error)
  }
}

export async function deleteApplication(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'Invalid application id' })
    }

    const application = await Application.findByIdAndDelete(req.params.id)
    if (!application) {
      return res.status(404).json({ error: 'Application not found' })
    }

    return res.json({ message: 'Application deleted' })
  } catch (error) {
    return next(error)
  }
}
