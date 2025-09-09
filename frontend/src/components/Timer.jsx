import { useEffect, useState } from "react";

export default function Timer({ expiresAt, onExpire }) {
  if (!expiresAt) return null;
  const [left, setLeft] = useState(() => new Date(expiresAt) - new Date());

  useEffect(() => {
    const id = setInterval(() => {
      const ms = new Date(expiresAt) - new Date();
      setLeft(ms);
      if (ms <= 0) {
        clearInterval(id);
        onExpire && onExpire();
      }
    }, 500);
    return () => clearInterval(id);
  }, [expiresAt]);

  const sec = Math.max(0, Math.floor(left / 1000));
  const m = Math.floor(sec / 60);
  const s = sec % 60;

  return (
    <div className={`px-3 py-1 rounded text-sm ${sec < 10 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
      ⏰ {m}:{String(s).padStart(2,'0')}
    </div>
  );
}