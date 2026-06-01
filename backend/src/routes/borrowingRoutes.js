import express from 'express';
import * as borrowingController from '../controllers/borrowingController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.post('/', borrowingController.createBorrowing);
router.get('/', borrowingController.getBorrowings);
router.get('/:id', borrowingController.getBorrowing);
router.put('/:id', borrowingController.updateBorrowing);
router.delete('/:id', borrowingController.deleteBorrowing);

export default router;
