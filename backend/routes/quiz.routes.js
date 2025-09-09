import { Router } from 'express';
import { authRequired } from '../middleware/auth.js';
import { createQuiz, listQuizzes, getQuizSafe, updateQuiz, deleteQuiz } from '../controllers/quiz.controller.js';

const router = Router();
router.post('/', authRequired, createQuiz);
router.get('/', authRequired, listQuizzes);
router.get('/:id', authRequired, getQuizSafe);
router.patch('/:id', authRequired, updateQuiz);
router.delete('/:id', authRequired, deleteQuiz);
export default router;