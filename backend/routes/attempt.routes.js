import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { startAttempt, submitAttempt } from '../controllers/attempt.controller.js';

const router = Router();
router.post('/start', authRequired, startAttempt);
router.post('/:attemptId/submit', authRequired, submitAttempt);
export default router;