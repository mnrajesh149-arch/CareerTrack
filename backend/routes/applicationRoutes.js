import { Router } from 'express'
import {
  createApplication,
  deleteApplication,
  getApplication,
  listApplications,
  updateApplication,
} from '../controllers/applicationController.js'
import { requireDatabase } from '../middleware/requireDatabase.js'
import { validateApplication } from '../middleware/validateApplication.js'

const router = Router()

router.get('/', requireDatabase, listApplications)
router.get('/:id', requireDatabase, getApplication)
router.post('/', validateApplication(), requireDatabase, createApplication)
router.put('/:id', validateApplication({ partial: true }), requireDatabase, updateApplication)
router.delete('/:id', requireDatabase, deleteApplication)

export default router
