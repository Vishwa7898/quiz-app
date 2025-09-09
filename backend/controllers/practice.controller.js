import Quiz from '../models/Quiz.js';

export async function nextQuestion(req, res) {
const quiz = await Quiz.findById(req.params.quizId).lean();
if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
const idx = Math.floor(Math.random() * quiz.questions.length);
const q = quiz.questions[idx];
res.json({
question: {
id: q._id,
text: q.text,
options: q.options.map(o => o.text)
}
});
}

export async function checkAnswer(req, res) {
const { questionId, selectedIndex } = req.body;
const quiz = await Quiz.findById(req.params.quizId).lean();
if (!quiz) return res.status(404).json({ message: 'Quiz not found' });
const q = quiz.questions.find(x => x._id.toString() === questionId);
if (!q) return res.status(404).json({ message: 'Question not found' });
const correct = selectedIndex === q.correctIndex;
res.json({
correct,
correctIndex: q.correctIndex,
explanation: q.explanation || null
});
}