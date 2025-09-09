export default function OptionButton({ text, selected, onClick, disabled, revealed, isCorrect }) {
  let style = 'border-slate-200 hover:bg-slate-50';
  if (selected) style = 'border-blue-300 bg-blue-50';
  if (revealed) {
    if (isCorrect) style = 'border-green-300 bg-green-50';
    else if (selected) style = 'border-red-300 bg-red-50';
  }
  return (
    <button
      className={`w-full text-left px-4 py-3 border rounded-lg ${style}`}
      onClick={onClick}
      disabled={disabled}
    >
      {text}
    </button>
  );
}