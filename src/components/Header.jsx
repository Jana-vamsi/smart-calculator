import { Calculator, History } from "lucide-react";

export default function Header({ showHistory, setShowHistory }) {
  return (
    <div className="bg-gradient-to-r from-purple-600 to-pink-600 p-4 flex justify-between items-center">
      <div className="flex items-center gap-2">
        <Calculator className="w-6 h-6 text-white" />
        <h1 className="text-white font-bold text-lg">Smart Calculator</h1>
      </div>
      <button
        onClick={() => setShowHistory(!showHistory)}
        className="text-white hover:bg-white/20 p-2 rounded-lg transition"
      >
        <History className="w-5 h-5" />
      </button>
    </div>
  );
}
