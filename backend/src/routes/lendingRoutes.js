import express from 'express';
import * as lendingController from '../controllers/lendingController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.post('/', lendingController.createLending);
router.get('/', lendingController.getLendings);
router.get('/overdue', lendingController.getOverdueLendings);
router.get('/:id', lendingController.getLending);
router.put('/:id', lendingController.updateLending);
router.delete('/:id', lendingController.deleteLending);

export default router;
