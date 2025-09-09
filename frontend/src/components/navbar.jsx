import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/auth.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const nav = useNavigate();

  return (
    <div className="bg-white border-b">
      <div className="max-w-5xl mx-auto p-3 flex items-center justify-between">
        <Link to="/" className="font-bold">QuizApp</Link>
        <div className="flex gap-3">
          {user ? (
            <>
              <Link to="/create" className="px-3 py-1 rounded bg-slate-100">Create</Link>
              <button
                onClick={() => { logout(); nav('/login') }}
                className="px-3 py-1 rounded bg-slate-100"
              >Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}