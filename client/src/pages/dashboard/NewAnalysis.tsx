import { useState } from "react";
import api from "../../api/axios";

export default function NewAnalysis() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleSubmit = async () => {
    if (!title || !description) return;

    try {
      setLoading(true);

      const res = await api.post("/startup/analyze", {
        title,
        description,
      });

      setResult(res.data);
    } catch (err) {
      console.error("Analysis failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-4">

      <h1 className="text-2xl font-bold">New Startup Analysis</h1>

      <input
        className="border p-2 w-full rounded"
        placeholder="Startup idea title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="border p-2 w-full rounded h-32"
        placeholder="Describe your idea..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="bg-black text-white px-4 py-2 rounded"
      >
        {loading ? "Analyzing..." : "Run AI Analysis"}
      </button>

      {/* RESULT */}
      {result && (
        <div className="mt-6 p-4 bg-white shadow rounded space-y-2">
          <h2 className="font-bold">Result</h2>

          <pre className="text-sm whitespace-pre-wrap">
            {JSON.stringify(result, null, 2)}
          </pre>
        </div>
      )}

    </div>
  );
}