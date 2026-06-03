import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuthStore } from "../../store/auth.store";
import api from "../../api/axios";

export default function DashboardHome() {
  const user = useAuthStore((state) => state.user);

  const [ideas, setIdeas] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  // Fetch user ideas
  useEffect(() => {
    const fetchIdeas = async () => {
      try {
        const res = await api.get("/api/ideas/user");

        setIdeas(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchIdeas();
  }, []);

  // Generate AI report
  const generateReport = async (ideaId: string) => {
    try {
      const res = await api.post(
        "/api/report/generate",
        {
          startupIdeaId: ideaId,
        }
      );

      console.log("Report queued:", res.data);

      navigate(`/dashboard/reports/${ideaId}`);
    } catch (err: any) {
      console.error(err);

      alert(
        err?.response?.data?.message ||
        "Failed to generate report"
      );
    }
  };

  // View report
  const viewReport = (ideaId: string) => {
    navigate(`/dashboard/reports/${ideaId}`);
  };

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">
        Welcome back, {user?.name}
      </h1>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">

        <div className="bg-white p-4 rounded shadow">
          Credits: {user?.credits}
        </div>

        <div className="bg-white p-4 rounded shadow">
          Reports: {
            ideas.filter(
              (idea) => idea.status === "completed"
            ).length
          }
        </div>

        <div className="bg-white p-4 rounded shadow">
          Ideas: {ideas.length}
        </div>

      </div>

      {/* Ideas Section */}
      <div className="space-y-4">

        <h2 className="text-2xl font-semibold">
          Your Startup Ideas
        </h2>

        {loading ? (
          <div>Loading ideas...</div>
        ) : ideas.length === 0 ? (
          <div className="bg-black text-white p-6 rounded">
            Start your first AI analysis 🚀
          </div>
        ) : (
          ideas.map((idea) => (
            <div
              key={idea.id}
              className="bg-white p-6 rounded shadow space-y-3"
            >
              <h3 className="text-xl font-bold">
                {idea.title}
              </h3>

              <p className="text-gray-600">
                {idea.description}
              </p>

              <div className="flex items-center gap-4">

                <span className="text-sm bg-gray-200 px-3 py-1 rounded">
                  {idea.industry}
                </span>

                <span className="text-sm bg-blue-200 px-3 py-1 rounded">
                  {idea.status}
                </span>

              </div>

              <div className="flex gap-3 pt-2">

                {idea.status === "completed" ? (
                  <button
                    onClick={() => viewReport(idea.id)}
                    className="bg-green-600 text-white px-4 py-2 rounded"
                  >
                    View Report
                  </button>
                ) : (
                  <button
                    onClick={() => generateReport(idea.id)}
                    className="bg-black text-white px-4 py-2 rounded"
                  >
                    Generate Report
                  </button>
                )}

              </div>
            </div>
          ))
        )}

      </div>

    </div>
  );
}