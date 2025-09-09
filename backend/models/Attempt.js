import mongoose from 'mongoose';

const answerSchema = new mongoose.Schema({
  questionId: mongoose.Schema.Types.ObjectId,
  selectedIndex: Number,
  correct: Boolean,
  timeTakenSec: Number
}, { _id: false });

const attemptSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  quizId: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
  mode: { type: String, enum: ['exam', 'practice'], default: 'exam' },
  startedAt: Date,
  expiresAt: Date,
  submittedAt: Date,
  status: { type: String, enum: ['in_progress', 'submitted', 'timeout'], default: 'in_progress' },
  score: Number,
  answers: [answerSchema]
}, { timestamps: true });

export default mongoose.model('Attempt', attemptSchema);