import { APPLICATION_STATUSES } from '../constants/applicationStatuses.js'

const allowedFields = new Set([
  'company',
  'role',
  'appliedDate',
  'description',
  'status',
])

function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0
}

function isValidDate(value) {
  return typeof value === 'string'
    && value.trim().length > 0
    && !Number.isNaN(Date.parse(value))
}

export function validateApplication({ partial = false } = {}) {
  return (req, res, next) => {
    const body = req.body
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({ error: 'Request body must be a JSON object' })
    }

    const unknownFields = Object.keys(body).filter((field) => !allowedFields.has(field))
    if (unknownFields.length > 0) {
      return res.status(400).json({
        error: 'Request contains unsupported fields',
        details: unknownFields,
      })
    }

    if (partial && Object.keys(body).length === 0) {
      return res.status(400).json({ error: 'Provide at least one field to update' })
    }

    const errors = []
    if ((!partial || body.company !== undefined) && !isNonEmptyString(body.company)) {
      errors.push('Company must be a non-empty string')
    }
    if ((!partial || body.role !== undefined) && !isNonEmptyString(body.role)) {
      errors.push('Role must be a non-empty string')
    }
    if (body.appliedDate !== undefined && !isValidDate(body.appliedDate)) {
      errors.push('Applied date must be a valid date string')
    }
    if (body.description !== undefined && typeof body.description !== 'string') {
      errors.push('Description must be a string')
    }
    if (body.status !== undefined && !APPLICATION_STATUSES.includes(body.status)) {
      errors.push(`Status must be one of: ${APPLICATION_STATUSES.join(', ')}`)
    }

    if (errors.length > 0) {
      return res.status(400).json({ error: 'Validation failed', details: errors })
    }

    return next()
  }
}
