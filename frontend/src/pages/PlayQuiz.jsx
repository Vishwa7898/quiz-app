import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../lib/api.js";
import Timer from "../components/Timer.jsx";

export default function PlayQuiz() {
  const { quizId } = useParams();
  const [attemptId, setAttemptId] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({}); // { questionId: [selectedIndices] }
  const [expiresAt, setExpiresAt] = useState(null);
  const [result, setResult] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.post("/attempts/start", { quizId });
        setAttemptId(data.attemptId);
        setQuiz(data.quiz);
        setQuestions(data.questions);
        setExpiresAt(data.expiresAt);
      } catch (err) {
        console.error("Error loading quiz:", err);
      }
    })();
  }, [quizId]);

  const toggleAnswer = (questionId, optionIndex, checked) => {
    setAnswers((prev) => {
      const current = prev[questionId] || [];
      if (checked) {
        return { ...prev, [questionId]: [...current, optionIndex] };
      } else {
        return { ...prev, [questionId]: current.filter((i) => i !== optionIndex) };
      }
    });
  };

  const submit = async () => {
    const payload = Object.entries(answers).map(([questionId, selected]) => ({
      questionId,
      selectedIndices: selected,
    }));

    try {
      const { data } = await api.post(`/attempts/${attemptId}/submit`, {
        answers: payload,
      });
      setResult(data);
    } catch (err) {
      console.error("Submit failed:", err);
    }
  };

  if (!quiz) return <div>Loading...</div>;

  if (result) {
    return (
      <div className="space-y-3">
        <h1 className="text-xl font-semibold">{quiz.title} - Result</h1>
        <div className="p-3 bg-white border rounded">
          Score: {result.score} / {result.total} ({result.status})
        </div>
        <div className="bg-white border rounded p-4 mt-4 space-y-2">
          {result.breakdown.map((a, idx) => (
            <div key={a.questionId} className="text-sm">
              Q{idx + 1}: {a.correct ? "✅ Correct" : "❌ Wrong"}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{quiz.title}</h1>
        <Timer expiresAt={expiresAt} onExpire={submit} />
      </div>

      {questions.map((q, idx) => (
        <div key={q._id} className="bg-white border rounded p-4 space-y-2">
          <div className="font-medium">
            {idx + 1}. {q.text}
          </div>
          <div className="space-y-1">
            {q.options.map((opt, oi) => (
              <label key={oi} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={answers[q._id]?.includes(oi) || false}
                  onChange={(e) => toggleAnswer(q._id, oi, e.target.checked)}
                />
                <span>{opt}</span>
              </label>
            ))}
          </div>
        </div>
      ))}

      <button
        onClick={submit}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Submit
      </button>
    </div>
  );
}