import Quiz from '../models/Quiz.js';

export async function createQuiz(req, res) {
const { title, description, questions, durationSec, isPublic } = req.body;
const quiz = await Quiz.create({
title, description, durationSec, isPublic,
createdBy: req.user.id, questions
});
res.status(201).json({ quizId: quiz._id });
}

export async function listQuizzes(req, res) {
const { mine } = req.query;
const filter = mine === '1' ? { createdBy: req.user.id } : {};
const quizzes = await Quiz.find(filter)
.select('title description createdBy isPublic durationSec createdAt');
res.json({ items: quizzes });
}

export async function getQuizSafe(req, res) {
const quiz = await Quiz.findById(req.params.id).lean();
if (!quiz) return res.status(404).json({ message: 'Not found' });
const safe = {
_id: quiz._id,
title: quiz.title,
description: quiz.description,
durationSec: quiz.durationSec,
questions: quiz.questions.map(q => ({
_id: q._id,
text: q.text,
options: q.options, // [{text}]
timeLimitSec: q.timeLimitSec,
hasExplanation: !!q.explanation
}))
};
res.json({ quiz: safe });
}

export async function updateQuiz(req, res) {
const quiz = await Quiz.findOneAndUpdate(
{ _id: req.params.id, createdBy: req.user.id },
req.body,
{ new: true }
);
if (!quiz) return res.status(404).json({ message: 'Not found or no permission' });
res.json({ ok: true });
}

export async function deleteQuiz(req, res) {
const deleted = await Quiz.findOneAndDelete({ _id: req.params.id, createdBy: req.user.id });
if (!deleted) return res.status(404).json({ message: 'Not found or no permission' });
res.json({ ok: true });
}