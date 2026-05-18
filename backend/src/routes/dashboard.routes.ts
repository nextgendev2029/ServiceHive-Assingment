import { Router } from 'express';
import { DashboardController } from '../controllers/dashboard.controller';
import { authenticate } from '../middleware/auth.middleware';

const router = Router();

// Protect dashboard aggregate statistics with JWT auth
router.get('/stats', authenticate, DashboardController.getStats);

export default router;
