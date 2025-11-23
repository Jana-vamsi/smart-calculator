import { RotateCcw, Delete } from "lucide-react";

export default function Keypad({ buttons, clear, deleteLast, handleInput, calculate }) {
  return (
    <>
      <div className="grid grid-cols-3 gap-2 p-4 bg-slate-800 border-t border-slate-700">
        <button
          onClick={clear}
          className="flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white py-3 rounded-lg font-semibold transition"
        >
          <RotateCcw className="w-4 h-4" /> CLEAR
        </button>
        <button
          onClick={deleteLast}
          className="flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white py-3 rounded-lg font-semibold transition col-span-2"
        >
          <Delete className="w-4 h-4" /> DELETE
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2 p-4 bg-slate-800">
        {buttons.flat().map((btn, i) => (
          <button
            key={i}
            onClick={() => (btn === "=" ? calculate() : handleInput(btn))}
            className={`py-4 rounded-lg font-semibold text-lg transition-all duration-150 active:scale-95 hover:scale-105 hover:shadow-lg ${
              btn === "="
                ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                : ["+", "-", "×", "÷"].includes(btn)
                ? "bg-slate-700 text-purple-400 hover:text-purple-300"
                : "bg-slate-700 text-white"
            }`}
          >
            {btn}
          </button>
        ))}
      </div>
    </>
  );
}
