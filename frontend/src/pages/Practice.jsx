import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../lib/api.js";
import OptionButton from "../components/OptionButton.jsx";

export default function Practice() {
  const { quizId } = useParams();
  const [q, setQ] = useState(null);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [correctIndex, setCorrectIndex] = useState(null);
  const [explanation, setExplanation] = useState(null);

  // load random question
  const load = async () => {
    try {
      const { data } = await api.get(`/practice/${quizId}/next`);
      setQ(data.question);
      setSelected(null);
      setRevealed(false);
      setCorrectIndex(null);
      setExplanation(null);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    load();
  }, [quizId]);

  const check = async (oi) => {
    setSelected(oi);
    try {
      const { data } = await api.post(`/practice/${quizId}/check`, {
        questionId: q.id,
        selectedIndex: oi,
      });
      setCorrectIndex(data.correctIndex);
      setExplanation(data.explanation);
      setRevealed(true);
    } catch (err) {
      console.error(err);
    }
  };

  if (!q) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Practice Mode</h1>
      <div className="bg-white border rounded p-4 space-y-2">
        <div className="font-medium">{q.text}</div>
        <div className="space-y-2">
          {q.options.map((text, oi) => (
            <OptionButton
              key={oi}
              text={text}
              selected={selected === oi}
              onClick={() => check(oi)}
              disabled={revealed}
              revealed={revealed}
              isCorrect={revealed && oi === correctIndex}
            />
          ))}
        </div>

        {revealed && (
          <div className="mt-2 text-sm">
            {selected === correctIndex ? (
              <span className="text-green-700">✅ Correct</span>
            ) : (
              <span className="text-red-700">❌ Wrong</span>
            )}
            {explanation && (
              <div className="mt-1 text-slate-600">{explanation}</div>
            )}
          </div>
        )}
      </div>
      <button
        onClick={load}
        className="px-3 py-2 bg-slate-100 rounded"
      >
        Next Question
      </button>
    </div>
  );
}