import { useEffect, useState } from "react";
import { Sidebar } from "../../components/sidebar";
import { Navbar } from "../../components/navbar";
import { StatsCard } from "../../components/stats-card";
import { api } from "../../lib/api";
import { ClipboardList, CheckCircle, Clock, DollarSign } from "lucide-react";

interface DashboardData {
  totalApplications: number;
  activeTests: number;
  completedTests: number;
  pendingTests: number;
  earnings: number;
}

export default function TesterDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/dashboard/tester")
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const navLinks = [
    { label: "Dashboard", href: "/tester" },
    { label: "Explore Apps", href: "/tester/explore" },
    { label: "My Applications", href: "/tester/applications" },
    { label: "Messages", href: "/tester/messages" },
    { label: "Settings", href: "/tester/settings" },
  ];



  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      <Sidebar links={navLinks} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Tester Dashboard" />
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="text-gray-500 text-sm">Loading...</div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatsCard
                  label="Total Applications"
                  value={data?.totalApplications ?? 0}
                  icon={ClipboardList}
                />
                <StatsCard
                  label="Active Tests"
                  value={data?.activeTests ?? 0}
                  icon={CheckCircle}
                />
                <StatsCard
                  label="Pending"
                  value={data?.pendingTests ?? 0}
                  icon={Clock}
                />
                <StatsCard
                  label="Earnings"
                  value={`₹${data?.earnings ?? 0}`}
                  icon={DollarSign}
                />
              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
                <h2 className="text-sm font-semibold text-white mb-3" style={{ fontFamily: "Poppins, sans-serif" }}>
                  Quick Actions
                </h2>
                <div className="flex gap-3 flex-wrap">
                  <a
                    href="/tester/explore"
                    className="px-4 py-2 bg-emerald-500 text-black rounded-lg text-sm font-medium hover:bg-emerald-600 transition-colors"
                  >
                    Explore Apps
                  </a>
                  <a
                    href="/tester/applications"
                    className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700 transition-colors"
                  >
                    My Applications
                  </a>
                  <a
                    href="/tester/settings"
                    className="px-4 py-2 bg-gray-800 text-white rounded-lg text-sm hover:bg-gray-700 transition-colors"
                  >
                    Update Profile
                  </a>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
