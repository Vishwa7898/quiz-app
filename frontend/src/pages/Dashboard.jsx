import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../lib/api";

export default function Dashboard() {
  const [quizzes, setQuizzes] = useState([]);

  useEffect(() => {
    api.get("/quizzes?mine=1")
      .then(res => setQuizzes(res.data.items))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">My Quizzes</h1>
      {quizzes.length === 0 && (
        <p className="text-gray-500">You don’t have any quizzes yet.</p>
      )}
      
      <div className="space-y-3">
        {quizzes.map(q => (
          <div key={q._id} className="p-3 border bg-white rounded flex justify-between items-center">
            <div>
              <div className="font-semibold">{q.title}</div>
              <div className="text-sm text-gray-600">{q.description}</div>
            </div>
            <div className="flex space-x-2">
              {/* Play Mode */}
              <Link 
                to={`/play/${q._id}`} 
                className="px-3 py-1 bg-blue-600 text-white rounded text-sm"
              >
                Play
              </Link>
              
              {/* Practice Mode */}
              <Link 
                to={`/practice/${q._id}`} 
                className="px-3 py-1 bg-green-600 text-white rounded text-sm"
              >
                Practice
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}