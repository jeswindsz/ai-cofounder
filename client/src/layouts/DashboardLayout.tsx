import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/auth.store";

export default function DashboardLayout() {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex h-screen">

      {/* SIDEBAR */}
      <aside className="w-64 bg-gray-900 text-white p-4 flex flex-col">

        <h2 className="text-xl font-bold mb-6">AI Cofounder</h2>

        <nav className="space-y-3 flex-1">
          <Link to="/dashboard" className="block">Dashboard</Link>
          <Link to="/dashboard/new" className="block">New Analysis</Link>
          <Link to="/dashboard/reports" className="block">Reports</Link>
          <Link to="/dashboard/billing" className="block">Billing</Link>
        </nav>

        <div className="border-t pt-3 text-sm">
          <p className="mb-2">👤 {user?.name}</p>
          <p className="mb-2">💳 Credits: {user?.credits}</p>

          <button
            onClick={handleLogout}
            className="bg-red-500 w-full py-1 rounded"
          >
            Logout
          </button>
        </div>

      </aside>

      {/* MAIN */}
      <main className="flex-1 bg-gray-100 p-6 overflow-auto">
        <Outlet />
      </main>

    </div>
  );
}