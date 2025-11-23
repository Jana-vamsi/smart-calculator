import { useState, useEffect } from "react";
import useCalculator from "./hooks/useCalculator";
import Header from "./components/Header";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import HistoryPanel from "./components/Historypanel";

export default function SmartCalculator() {
  const [showHistory, setShowHistory] = useState(false);
  const { expression, result, error, history, setExpression, handleInput, calculate, clear, deleteLast } =
    useCalculator();

  const buttons = [
    ["7", "8", "9", "÷"],
    ["4", "5", "6", "×"],
    ["1", "2", "3", "-"],
    ["0", ".", "=", "+"],
  ];

  useEffect(() => {
    const key = (e) => {
      e.preventDefault();
      if (e.key >= "0" && e.key <= "9") handleInput(e.key);
      else if (e.key === ".") handleInput(".");
      else if (e.key === "+") handleInput("+");
      else if (e.key === "-") handleInput("-");
      else if (e.key === "*") handleInput("×");
      else if (e.key === "/") handleInput("÷");
      else if (e.key === "Enter") calculate();
      else if (e.key === "Backspace") deleteLast();
      else if (e.key === "Escape") clear();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-slate-800 rounded-2xl shadow-2xl overflow-hidden border border-slate-700">
        <Header showHistory={showHistory} setShowHistory={setShowHistory} />
        <Display expression={expression} result={result} error={error} />
        {showHistory && <HistoryPanel history={history} setExpression={setExpression} />}
        <Keypad buttons={buttons} clear={clear} deleteLast={deleteLast} handleInput={handleInput} calculate={calculate} />
        <div className="bg-slate-900 p-3 text-center text-slate-500 text-xs border-t border-slate-700">
            &copy; 2025 Smart Calculator. All rights reserved.
        </div>
      </div>
    </div>
  );
}
