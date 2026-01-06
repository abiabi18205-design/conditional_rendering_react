import { useState } from "react";

function App() {
  const [showContent, setShowContent] = useState(false);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-800 text-white">
      <h1 className="text-3xl font-bold mb-6">
        Conditional Rendering Example
      </h1>

      <button
        onClick={() => setShowContent(!showContent)}
        className="mb-6 px-6 py-2 bg-white text-slate-800 font-semibold rounded hover:bg-slate-200 transition"
      >
        {showContent ? "Hide Content" : "Show Content"}
      </button>

      {/* Conditional Rendering */}
      {showContent && (
        <div className="border border-slate-400 px-6 py-4 rounded bg-slate-700">
          <p>This content is displayed conditionally.</p>
        </div>
      )}
    </div>
  );
}

export default App;
