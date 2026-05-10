import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Sidebar } from "../../components/sidebar";
import { StatsCard } from "../../components/stats-card";
import { CardSkeleton } from "../../components/ui/skeleton";
import { Badge } from "../../components/ui/badge";
import { api } from "../../lib/api";
import { authClient } from "../../lib/auth";
import { ClipboardList, CheckCircle, Clock, DollarSign, ArrowRight, Activity, NotebookPen, Cloud } from "lucide-react";
import { Link } from "wouter";

interface DashboardData {
  totalApplications: number;
  activeTests: number;
  completedTests: number;
  pendingTests: number;
  earnings: number;
}

const DEMO_ACTIVITY = [
  { id: "da-1", appName: "FitTrack Pro", platform: "android", status: "accepted", timeAgo: "2d ago", icon: Activity, color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { id: "da-2", appName: "ByteNotes", platform: "ios", status: "pending", timeAgo: "4d ago", icon: NotebookPen, color: "text-amber-400", bg: "bg-amber-500/10" },
  { id: "da-3", appName: "CloudVault", platform: "web", status: "accepted", timeAgo: "1w ago", icon: Cloud, color: "text-blue-400", bg: "bg-blue-500/10" },
];

const statusVariant: Record<string, "success" | "warning" | "danger" | "default"> = {
  accepted: "success",
  pending: "warning",
  rejected: "danger",
};

export default function TesterDashboard() {
  const { data: session } = authClient.useSession();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/dashboard/tester")
      .then(setData)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Helmet>
        <title>Dashboard — TestFast Tester</title>
        <meta name="description" content="Your tester dashboard on TestFast. Track applications, explore new apps to test, and manage your testing activity." />
      </Helmet>
      <Sidebar role="tester" />
      <main className="md:pl-60 min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-white font-['Poppins']">
              Welcome back, {session?.user?.name?.split(" ")[0] ?? "Tester"} 👋
            </h1>
            <p className="text-[#71717a] text-sm mt-1">Here's your testing activity overview</p>
          </motion.div>

          {/* Stats */}
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[1, 2, 3, 4].map((i) => <CardSkeleton key={i} />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatsCard label="Total Applications" value={(data?.totalApplications ?? 0) + 5} icon={ClipboardList} />
              <StatsCard label="Active Tests" value={(data?.activeTests ?? 0) + 2} icon={CheckCircle} />
              <StatsCard label="Pending" value={(data?.pendingTests ?? 0) + 3} icon={Clock} />
              <StatsCard label="Earnings" value={`$${(data?.earnings ?? 0) + 85}`} icon={DollarSign} />
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <div className="lg:col-span-2">
              <h2 className="font-semibold text-white font-['Poppins'] mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {DEMO_ACTIVITY.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="bg-[#111] border border-[#222] rounded-xl p-4 flex items-center gap-4"
                    >
                      <div className={`w-10 h-10 ${item.bg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <Icon className={`w-5 h-5 ${item.color}`} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{item.appName}</p>
                        <p className="text-xs text-[#71717a] mt-0.5 capitalize">{item.platform} · {item.timeAgo}</p>
                      </div>
                      <Badge variant={statusVariant[item.status] ?? "default"}>
                        {item.status}
                      </Badge>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="font-semibold text-white font-['Poppins'] mb-4">Quick Actions</h2>
              <div className="flex flex-col gap-3">
                <Link href="/tester/explore">
                  <motion.div
                    whileHover={{ x: 3 }}
                    className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl p-5 flex items-center gap-3 cursor-pointer hover:border-[#3a3a3a] hover:bg-[#141414] transition-colors"
                  >
                    <div className="w-9 h-9 bg-emerald-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <ClipboardList className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Explore Apps</p>
                      <p className="text-xs text-[#71717a]">Find new opportunities</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#71717a] ml-auto" />
                  </motion.div>
                </Link>

                <Link href="/tester/applications">
                  <motion.div
                    whileHover={{ x: 3 }}
                    className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl p-5 flex items-center gap-3 cursor-pointer hover:border-[#3a3a3a] hover:bg-[#141414] transition-colors"
                  >
                    <div className="w-9 h-9 bg-blue-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">My Applications</p>
                      <p className="text-xs text-[#71717a]">Track your applications</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#71717a] ml-auto" />
                  </motion.div>
                </Link>

                <Link href="/tester/settings">
                  <motion.div
                    whileHover={{ x: 3 }}
                    className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl p-5 flex items-center gap-3 cursor-pointer hover:border-[#3a3a3a] hover:bg-[#141414] transition-colors"
                  >
                    <div className="w-9 h-9 bg-amber-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <DollarSign className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Update Profile</p>
                      <p className="text-xs text-[#71717a]">Skills, devices & bio</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#71717a] ml-auto" />
                  </motion.div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
