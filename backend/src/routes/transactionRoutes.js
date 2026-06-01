import express from 'express';
import * as transactionController from '../controllers/transactionController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.post('/', transactionController.createTransaction);
router.get('/', transactionController.getTransactions);
router.get('/monthly', transactionController.getMonthlyTransactions);
router.get('/:id', transactionController.getTransaction);

export default router;
