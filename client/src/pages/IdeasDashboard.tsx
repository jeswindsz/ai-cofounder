import { useEffect, useState } from "react";

type Idea = {
  id: string;
  title: string;
  description: string;
  targetAudience: string;
  industry: string;
  businessModel: string;
  region: string;
  status: string;
  createdAt: string;
};

export default function IdeasDashboard() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const res = await fetch(
          `http://localhost:5000/api/ideas/user`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await res.json();
        setIdeas(data);
      } catch (err) {
        console.error("Failed to fetch ideas", err);
      } finally {
        setLoading(false);
      }
    };

    fetchIdeas();
  }, []);

  if (loading) {
    return <p className="p-6">Loading ideas...</p>;
  }

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        My Startup Ideas 🚀
      </h1>

      {ideas.length === 0 ? (
        <p>No ideas submitted yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {ideas.map((idea) => (
            <div
              key={idea.id}
              className="border rounded-lg p-4 shadow-sm"
            >
              <div className="flex justify-between items-center">
                <h2 className="font-semibold text-lg">
                  {idea.title}
                </h2>

                <span
                  className={`px-2 py-1 text-xs rounded ${
                    idea.status === "PENDING"
                      ? "bg-yellow-200 text-yellow-800"
                      : idea.status === "APPROVED"
                      ? "bg-green-200 text-green-800"
                      : "bg-red-200 text-red-800"
                  }`}
                >
                  {idea.status}
                </span>
              </div>

              <p className="text-gray-600 mt-2 line-clamp-3">
                {idea.description}
              </p>

              <div className="mt-3 text-sm text-gray-500 space-y-1">
                <p>
                  <strong>Industry:</strong> {idea.industry}
                </p>
                <p>
                  <strong>Target:</strong> {idea.targetAudience}
                </p>
                <p>
                  <strong>Model:</strong> {idea.businessModel}
                </p>
                <p>
                  <strong>Region:</strong> {idea.region}
                </p>
              </div>

              <p className="text-xs text-gray-400 mt-3">
                {new Date(idea.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}