import Quiz from "../models/Quiz.js";
import Attempt from "../models/Attempt.js";

export async function startAttempt(req, res) {
  const { quizId } = req.body;
  const quiz = await Quiz.findById(quizId).lean();
  if (!quiz) return res.status(404).json({ message: "Quiz not found" });

  const now = new Date();
  const expiresAt = quiz.durationSec
    ? new Date(now.getTime() + quiz.durationSec * 1000)
    : null;

  const attempt = await Attempt.create({
    userId: req.user.id,
    quizId,
    startedAt: now,
    expiresAt,
    status: "in_progress",
    answers: [],
  });

  res.json({
    attemptId: attempt._id,
    quiz: { _id: quiz._id, title: quiz.title, durationSec: quiz.durationSec },
    questions: quiz.questions.map((q) => ({
      _id: q._id,
      text: q.text,
      options: q.options.map((o) => o.text),
      timeLimitSec: q.timeLimitSec,
    })),
    expiresAt,
  });
}

export async function submitAttempt(req, res) {
  const { answers } = req.body; // [{ questionId, selectedIndices: [..] }]
  const attempt = await Attempt.findOne({
    _id: req.params.attemptId,
    userId: req.user.id,
  });
  if (!attempt) return res.status(404).json({ message: "Attempt not found" });

  const quiz = await Quiz.findById(attempt.quizId).lean();
  const now = new Date();
  let status = "submitted";
  if (attempt.expiresAt && now > attempt.expiresAt) status = "timeout";

  let score = 0;
  const graded = (answers || []).map((a) => {
    const q = quiz.questions.find(
      (qq) => qq._id.toString() === a.questionId
    );
    let correct = false;
    if (q) {
      const expected = (q.correctIndices || []).sort().join(",");
      const got = (a.selectedIndices || []).sort().join(",");
      correct = expected === got;
    }
    if (correct) score += 1;
    return {
      questionId: a.questionId,
      selectedIndices: a.selectedIndices,
      correct,
    };
  });

  attempt.answers = graded;
  attempt.status = status;
  attempt.submittedAt = now;
  attempt.score = score;
  await attempt.save();

  res.json({
    status,
    score,
    total: quiz.questions.length,
    breakdown: graded,
  });
}