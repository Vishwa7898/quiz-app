import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { nextQuestion, checkAnswer } from '../controllers/practice.controller.js';

const router = Router();
router.get('/:quizId/next', authRequired, nextQuestion);
router.post('/:quizId/check', authRequired, checkAnswer);
export default router;