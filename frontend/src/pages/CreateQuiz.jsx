import { useState } from "react";
import api from "../lib/api";

export default function CreateQuiz() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [durationSec, setDurationSec] = useState(300);
  const [questions, setQuestions] = useState([
    { text: "", options: ["", ""], correctIndices: [], explanation: "" },
  ]);

  // Add new question
  const addQuestion = () => {
    setQuestions([
      ...questions,
      { text: "", options: ["", ""], correctIndices: [], explanation: "" },
    ]);
  };

  // Remove question
  const removeQuestion = (qi) => {
    setQuestions(questions.filter((_, i) => i !== qi));
  };

  // Update question text
  const updateQuestion = (qi, text) => {
    const copy = [...questions];
    copy[qi].text = text;
    setQuestions(copy);
  };

  // Update option text
  const updateOption = (qi, oi, text) => {
    const copy = [...questions];
    copy[qi].options[oi] = text;
    setQuestions(copy);
  };

  // Add option
  const addOption = (qi) => {
    const copy = [...questions];
    copy[qi].options.push("");
    setQuestions(copy);
  };

  // Remove option
  const removeOption = (qi, oi) => {
    const copy = [...questions];
    copy[qi].options.splice(oi, 1);
    copy[qi].correctIndices = copy[qi].correctIndices.filter(
      (i) => i !== oi
    );
    // re-map indices if needed
    copy[qi].correctIndices = copy[qi].correctIndices.map((i) =>
      i > oi ? i - 1 : i
    );
    setQuestions(copy);
  };

  // Toggle correct checkbox
  const toggleCorrect = (qi, oi) => {
    const copy = [...questions];
    if (copy[qi].correctIndices.includes(oi)) {
      copy[qi].correctIndices = copy[qi].correctIndices.filter(
        (i) => i !== oi
      );
    } else {
      copy[qi].correctIndices.push(oi);
    }
    setQuestions(copy);
  };

  // Set explanation
  const setExplanation = (qi, exp) => {
    const copy = [...questions];
    copy[qi].explanation = exp;
    setQuestions(copy);
  };

  // Submit quiz
  const submit = async () => {
    if (!title.trim()) return alert("Please enter quiz title");
    if (questions.length < 1) return alert("Please add at least one question");

    for (const q of questions) {
      if (!q.text.trim()) return alert("Each question must have text");
      if (q.options.length < 2)
        return alert("Each question must have at least 2 options");
      if (q.correctIndices.length === 0)
        return alert("Please select at least one correct answer for each question");
    }

    try {
      await api.post("/quizzes", {
        title,
        description,
        durationSec,
        isPublic: true,
        questions: questions.map((q) => ({
          text: q.text,
          options: q.options.map((o) => ({ text: o })),
          correctIndices: q.correctIndices,
          explanation: q.explanation,
        })),
      });
      alert("✅ Quiz created successfully!");
      setTitle("");
      setDescription("");
      setQuestions([{ text: "", options: ["", ""], correctIndices: [], explanation: "" }]);
    } catch (err) {
      console.error(err);
      alert("❌ Failed to create quiz");
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Create Quiz</h1>
      <input
        className="border p-2 w-full rounded"
        placeholder="Quiz Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        className="border p-2 w-full rounded"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <div className="space-y-6">
        {questions.map((q, qi) => (
          <div key={qi} className="border bg-white rounded p-4 space-y-2">
            <div className="flex justify-between items-center">
              <input
                className="border p-2 flex-1 rounded"
                placeholder={`Question ${qi + 1}`}
                value={q.text}
                onChange={(e) => updateQuestion(qi, e.target.value)}
              />
              <button
                type="button"
                className="ml-2 text-red-500 text-sm"
                onClick={() => removeQuestion(qi)}
              >
                Remove
              </button>
            </div>

            {q.options.map((opt, oi) => (
              <div key={oi} className="flex items-center space-x-2">
                <input
                  className="border p-2 flex-1 rounded"
                  placeholder={`Option ${oi + 1}`}
                  value={opt}
                  onChange={(e) => updateOption(qi, oi, e.target.value)}
                />
                <label className="flex items-center space-x-1 text-sm">
                  <input
                    type="checkbox"
                    checked={q.correctIndices.includes(oi)}
                    onChange={() => toggleCorrect(qi, oi)}
                  />
                  Correct
                </label>
                <button
                  type="button"
                  onClick={() => removeOption(qi, oi)}
                  className="text-xs text-red-500"
                >
                  ✕
                </button>
              </div>
            ))}
            <button
              type="button"
              className="text-xs bg-gray-200 px-2 py-1 rounded"
              onClick={() => addOption(qi)}
            >
              + Add option
            </button>

            <textarea
              className="border p-2 w-full rounded mt-2"
              placeholder="Explanation (optional)"
              value={q.explanation}
              onChange={(e) => setExplanation(qi, e.target.value)}
            />
          </div>
        ))}
      </div>

      <button
        onClick={addQuestion}
        className="px-3 py-2 bg-green-600 text-white rounded"
      >
        + Add Question
      </button>

      <button
        onClick={submit}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Save Quiz
      </button>
    </div>
  );
}