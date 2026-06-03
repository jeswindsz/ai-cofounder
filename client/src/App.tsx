import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import DashboardHome from "./pages/dashboard/DashboardHome";
import NewAnalysis from "./pages/dashboard/NewAnalysis";
import Reports from "./pages/dashboard/Reports"; // create this file

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Redirect root to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" />} />

        {/* DASHBOARD LAYOUT (simple version) */}
        <Route path="/dashboard" element={<DashboardHome />} />

        {/* NEW ANALYSIS PAGE */}
        <Route path="/dashboard/new-analysis" element={<NewAnalysis />} />

        {/* REPORTS PAGE (FIX FOR YOUR ERROR) */}
        <Route path="/dashboard/reports" element={<Reports />} />

        {/* fallback route */}
        <Route path="*" element={<div>404 - Page Not Found</div>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;