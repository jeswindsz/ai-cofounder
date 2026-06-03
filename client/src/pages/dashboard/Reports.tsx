import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Reports() {

  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    const token = localStorage.getItem("token");

    fetch("http://localhost:5000/api/report/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => res.json())
      .then((data) => {
        setReports(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });

  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (reports.length === 0) {
    return <div>No reports found</div>;
  }

  return (
    <div className="space-y-4">

      <h1 className="text-3xl font-bold">
        Your Reports
      </h1>

      {reports.map((report) => (

        <div
          key={report.id}
          className="bg-white p-4 rounded shadow"
        >

          <h2 className="text-xl font-bold">
            {report.startupIdea.title}
          </h2>

          <p className="text-gray-600">
            Score: {report.score}/100
          </p>

          <Link
            to={`/dashboard/reports/${report.startupIdeaId}`}
            className="text-blue-600"
          >
            View Full Report
          </Link>

        </div>
      ))}

    </div>
  );
}