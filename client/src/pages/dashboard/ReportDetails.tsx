import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../api/axios";

export default function ReportDetails() {
  const { ideaId } = useParams();

  const [report, setReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;
    let isMounted = true;

    const fetchReport = async () => {
      try {
        const res = await api.get(
          `/api/report/idea/${ideaId}`
        );

        if (!isMounted) return;

        setReport(res.data);
        setGenerating(false);
        setLoading(false);
      } catch (err: any) {
        if (!isMounted) return;

        // If report not ready yet → keep polling
        if (err.response?.status === 404) {
          setGenerating(true);
          setLoading(false);

          timeoutId = setTimeout(fetchReport, 2000);
          return;
        }

        console.error("fetchReport error:", err);
        setLoading(false);
      }
    };

    if (ideaId) {
      fetchReport();
    }

    return () => {
      isMounted = false;
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [ideaId]);

  if (loading) {
    return <div className="p-6">Loading...</div>;
  }

  if (generating) {
    return (
      <div className="p-6">
        <h1 className="text-3xl font-bold mb-4">
          Generating AI Report...
        </h1>

        <p className="text-gray-600">
          AI agents are analyzing your startup idea.
        </p>

        <p className="text-gray-500 mt-2">
          This usually takes a few seconds.
        </p>
      </div>
    );
  }

  if (!report) {
    return <div className="p-6">No report found</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">
        AI Startup Report
      </h1>

      <div className="bg-white shadow rounded p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Validation
        </h2>
        <pre className="whitespace-pre-wrap">
          {JSON.stringify(report.validation, null, 2)}
        </pre>
      </div>

      <div className="bg-white shadow rounded p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Competitors
        </h2>
        <pre className="whitespace-pre-wrap">
          {JSON.stringify(report.competitors, null, 2)}
        </pre>
      </div>

      <div className="bg-white shadow rounded p-4 mb-6">
        <h2 className="text-xl font-semibold mb-2">
          Roadmap
        </h2>
        <pre className="whitespace-pre-wrap">
          {JSON.stringify(report.roadmap, null, 2)}
        </pre>
      </div>

      <div className="bg-white shadow rounded p-4">
        <h2 className="text-xl font-semibold mb-2">
          Marketing
        </h2>
        <pre className="whitespace-pre-wrap">
          {JSON.stringify(report.marketing, null, 2)}
        </pre>
      </div>
    </div>
  );
}