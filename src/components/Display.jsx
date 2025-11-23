export default function Display({ expression, result, error }) {
  return (
    <div className="bg-slate-900 p-6 text-right">
      <div className="text-slate-400 text-sm mb-1 h-6 overflow-x-auto">
        {expression || "0"}
      </div>
      <div className={`text-3xl font-bold ${error ? "text-red-400" : "text-white"}`}>
        {error || result}
      </div>
    </div>
  );
}
