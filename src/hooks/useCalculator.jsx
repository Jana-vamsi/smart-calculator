import { useState, useEffect } from "react";

export default function useCalculator() {
  const [expression, setExpression] = useState("");
  const [result, setResult] = useState("0");
  const [error, setError] = useState("");
  const [history, setHistory] = useState([]);

  const evaluateExpression = (expr) => {
    try {
      const processed = expr.replace(/×/g, "*").replace(/÷/g, "/");
      if (/[+\-*/]{2,}/.test(processed) || /[*/]$/.test(processed)) throw new Error();
      const val = Function(`"use strict"; return (${processed})`)();
      if (!isFinite(val)) throw new Error();
      return val;
    } catch {
      throw new Error("Invalid");
    }
  };

  useEffect(() => {
    if (!expression) return setResult("0");
    try {
      const preview = evaluateExpression(expression);
      setResult(preview.toString());
      setError("");
    } catch {
      setResult("");
    }
  }, [expression]);

  const handleInput = (v) => {
    setError("");
    if (expression === "" && ["+", "×", "÷"].includes(v)) return;
    const last = expression.slice(-1);
    if (["+", "-", "×", "÷"].includes(last) && ["+", "-", "×", "÷"].includes(v)) return;
    if (v === ".") {
      const lastNum = expression.split(/[+\-×÷]/).pop();
      if (lastNum.includes(".")) return;
    }
    setExpression((p) => p + v);
  };

  const calculate = () => {
    if (!expression) return;
    try {
      const computed = evaluateExpression(expression).toString();
      setHistory((prev) => [
        { expression, result: computed, timestamp: new Date().toLocaleTimeString() },
        ...prev.slice(0, 9),
      ]);
      setExpression(computed);
      setResult(computed);
      setError("");
    } catch {
      setError("Error");
      setResult("Error");
    }
  };

  const clear = () => {
    setExpression("");
    setResult("0");
    setError("");
  };

  const deleteLast = () => {
    setExpression((prev) => prev.slice(0, -1));
    setError("");
  };

  return { expression, result, error, history, setExpression, handleInput, calculate, clear, deleteLast };
}
