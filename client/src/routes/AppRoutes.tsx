import { Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing";
import Login from "../pages/Login";
import Register from "../pages/Register";

import DashboardLayout from "../layouts/DashboardLayout";
import ProtectedRoute from "../pages/ProtectedRoute";

import DashboardHome from "../pages/dashboard/DashboardHome";
import NewAnalysis from "../pages/dashboard/NewAnalysis";
import Reports from "../pages/dashboard/Reports";
import ReportDetails from "../pages/dashboard/ReportDetails";

export default function AppRoutes() {
  return (
    <Routes>

      {/* Public routes */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Dashboard */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >

        {/* Dashboard Home */}
        <Route
          index
          element={<DashboardHome />}
        />

        {/* New Analysis */}
        <Route
          path="new"
          element={<NewAnalysis />}
        />

        {/* Reports List */}
        <Route
          path="reports"
          element={<Reports />}
        />

        {/* Single Report Details */}
        <Route
          path="reports/:ideaId"
          element={<ReportDetails />}
        />

      </Route>

    </Routes>
  );
}