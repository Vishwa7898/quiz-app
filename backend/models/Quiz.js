import mongoose from 'mongoose';

const optionSchema = new mongoose.Schema({
text: { type: String, required: true }
}, { _id: false });

const questionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  options: [{ text: String }],
  // multiple correct indices
  correctIndices: [{ type: Number }],  // <-- instead of single "correctIndex"
  explanation: String,
});

const quizSchema = new mongoose.Schema({
title: { type: String, required: true },
description: String,
createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
isPublic: { type: Boolean, default: false },
durationSec: { type: Number, default: null },
questions: [questionSchema]
}, { timestamps: true });

export default mongoose.model('Quiz', quizSchema);