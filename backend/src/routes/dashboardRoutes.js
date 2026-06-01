import express from 'express';
import * as dashboardController from '../controllers/dashboardController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

router.get('/stats', dashboardController.getDashboardStats);
router.get('/cash-flow', dashboardController.getMonthlyCashFlow);
router.get('/interest', dashboardController.getInterestIncome);
router.get('/collection-rate', dashboardController.getCollectionRate);
router.get('/top-borrowers', dashboardController.getTopBorrowers);

export default router;
