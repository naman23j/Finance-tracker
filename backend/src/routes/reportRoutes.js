import express from 'express'
import * as reportController from '../controllers/reportController.js'
import { authMiddleware } from '../middleware/auth.js'

const router = express.Router()

// All routes require authentication
router.use(authMiddleware)

router.post('/', reportController.generateReport)
router.get('/', reportController.getReports)
router.get('/:id', reportController.getReport)
router.delete('/:id', reportController.deleteReport)

export default router
