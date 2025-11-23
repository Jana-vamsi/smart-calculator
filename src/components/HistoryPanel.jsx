export default function HistoryPanel({ history, setExpression }) {
  return (
    <div className="bg-slate-800 border-t border-slate-700 max-h-48 overflow-y-auto">
      {history.length === 0 ? (
        <div className="text-slate-400 text-center py-6 text-sm">No history yet</div>
      ) : (
        <div className="p-2">
          {history.map((item, i) => (
            <button
              key={i}
              onClick={() => setExpression(item.expression)}
              className="w-full text-left p-3 hover:bg-slate-700 rounded-lg transition mb-1"
            >
              <div className="text-slate-300 text-sm">{item.expression}</div>
              <div className="flex justify-between">
                <span className="text-white font-semibold">= {item.result}</span>
                <span className="text-slate-500 text-xs">{item.timestamp}</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
