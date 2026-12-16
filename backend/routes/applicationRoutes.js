import { Router } from 'express'
import {
  createApplication,
  deleteApplication,
  getApplication,
  listApplications,
  updateApplication,
} from '../controllers/applicationController.js'
import { requireDatabase } from '../middleware/requireDatabase.js'
import { requireAuth } from '../middleware/auth.js'
import { validateApplication } from '../middleware/validateApplication.js'

const router = Router()

router.get('/', requireAuth, requireDatabase, listApplications)
router.get('/:id', requireAuth, requireDatabase, getApplication)
router.post('/', requireAuth, validateApplication(), requireDatabase, createApplication)
router.put('/:id', requireAuth, validateApplication({ partial: true }), requireDatabase, updateApplication)
router.delete('/:id', requireAuth, requireDatabase, deleteApplication)

export default router
