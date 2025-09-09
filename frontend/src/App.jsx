import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/navbar.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import CreateQuiz from "./pages/CreateQuiz.jsx";
import PlayQuiz from "./pages/PlayQuiz.jsx";
import Practice from "./pages/Practice.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-5xl mx-auto p-4">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/create" element={<CreateQuiz />} />
            <Route path="/play/:quizId" element={<PlayQuiz />} />
            <Route path="/practice/:quizId" element={<Practice />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </div>
  );
}