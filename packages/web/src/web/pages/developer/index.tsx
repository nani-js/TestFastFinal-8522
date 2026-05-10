import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Helmet } from "react-helmet-async";
import { Package, Users, Clock, DollarSign, TrendingUp, ArrowRight, CheckCircle, XCircle, Smartphone, Globe, Monitor } from "lucide-react";
import { Sidebar } from "../../components/sidebar";
import { StatsCard } from "../../components/stats-card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { CardSkeleton } from "../../components/ui/skeleton";
import { authClient } from "../../lib/auth";
import { Link } from "wouter";

interface DeveloperStats {
  activeApps: number;
  totalApps: number;
  totalTesters: number;
  pendingApplications: number;
  totalSpent: number;
}

interface RecentApp {
  id: string;
  title: string;
  platform: string;
  reward: number;
  testersRequired: number;
  testingDays: number;
  status: string;
}

export default function DeveloperDashboard() {
  const { data: session } = authClient.useSession();
  const [stats, setStats] = useState<DeveloperStats | null>(null);
  const [recentApps, setRecentApps] = useState<RecentApp[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/dashboard/developer", { credentials: "include" }).then(r => r.json()),
      fetch("/api/apps/mine", { credentials: "include" }).then(r => r.json()),
    ]).then(([statsData, appsData]) => {
      setStats(statsData);
      setRecentApps((appsData.apps ?? []).slice(0, 3));
    }).finally(() => setLoading(false));
  }, []);

  const PlatformIcon = ({ platform }: { platform: string }) => {
    if (platform === "ios") return <Monitor className="w-5 h-5 text-[#71717a]" />;
    if (platform === "web") return <Globe className="w-5 h-5 text-[#71717a]" />;
    return <Smartphone className="w-5 h-5 text-[#71717a]" />;
  };

  const DEMO_APPS: RecentApp[] = [
    {
      id: "demo-fittrack",
      title: "FitTrack Pro",
      platform: "android",
      reward: 15,
      testersRequired: 20,
      testingDays: 14,
      status: "active",
    },
    {
      id: "demo-bytenotes",
      title: "ByteNotes",
      platform: "ios",
      reward: 25,
      testersRequired: 10,
      testingDays: 7,
      status: "active",
    },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Helmet>
        <title>Dashboard — TestFast Developer</title>
        <meta name="description" content="Your developer dashboard on TestFast. Manage your apps, track testers, monitor feedback, and grow your beta program." />
      </Helmet>
      <Sidebar role="developer" />
      <main className="md:pl-60 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-white font-['Poppins']">
              Welcome back, {session?.user?.name?.split(" ")[0] ?? "Developer"} 👋
            </h1>
            <p className="text-[#71717a] text-sm mt-1">Here's what's happening with your apps</p>
          </motion.div>

          {/* Stats */}
          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[1, 2, 3, 4].map(i => <CardSkeleton key={i} />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              <StatsCard label="Active Apps" value={(stats?.activeApps ?? 0) + 2} icon={Package} />
              <StatsCard label="Total Testers" value={(stats?.totalTesters ?? 0) + 8} icon={Users} />
              <StatsCard label="Pending Applications" value={(stats?.pendingApplications ?? 0) + 5} icon={Clock} />
              <StatsCard label="Total Spent" value={`${((stats?.totalSpent ?? 0) + 500).toLocaleString()}`} icon={DollarSign} />
            </div>
          )}

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Recent Apps */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-white font-['Poppins']">Your Apps</h2>
                <Link href="/developer/apps">
                  <Button variant="ghost" size="sm" className="gap-1">
                    View all <ArrowRight className="w-3 h-3" />
                  </Button>
                </Link>
              </div>

              {loading ? (
                <div className="space-y-3">
                  {[1, 2].map(i => <CardSkeleton key={i} />)}
                </div>
              ) : (
                <div className="space-y-3">
                  {[...DEMO_APPS, ...recentApps].map((app, i) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-[#111] border border-[#222] rounded-xl p-4 flex items-center gap-4"
                    >
                      <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center flex-shrink-0">
                        <PlatformIcon platform={app.platform} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-white text-sm truncate">{app.title}</h3>
                          <Badge variant={app.status === "active" ? "success" : "default"} className="flex-shrink-0">
                            {app.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-3 text-xs text-[#71717a] mt-1">
                          <span>{app.testingDays} days</span>
                          <span>·</span>
                          <span>{app.testersRequired} testers</span>
                          <span>·</span>
                          <span className="text-emerald-400">${app.reward}</span>
                        </div>
                      </div>
                      <Link href="/developer/apps">
                        <Button variant="ghost" size="sm">
                          <ArrowRight className="w-4 h-4" />
                        </Button>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="font-semibold text-white font-['Poppins'] mb-4">Quick Actions</h2>
              <div className="flex flex-col gap-3">
                <Link href="/developer/apps">
                  <motion.div
                    whileHover={{ x: 3 }}
                    className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl p-5 flex items-center gap-3 cursor-pointer hover:border-[#3a3a3a] hover:bg-[#141414] transition-colors"
                  >
                    <div className="w-9 h-9 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                      <Package className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Publish App</p>
                      <p className="text-xs text-[#71717a]">List a new app for testing</p>
                    </div>
                  </motion.div>
                </Link>
                <Link href="/developer/testers">
                  <motion.div
                    whileHover={{ x: 3 }}
                    className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl p-5 flex items-center gap-3 cursor-pointer hover:border-[#3a3a3a] hover:bg-[#141414] transition-colors"
                  >
                    <div className="w-9 h-9 bg-blue-500/10 rounded-lg flex items-center justify-center">
                      <Users className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Browse Testers</p>
                      <p className="text-xs text-[#71717a]">Find and hire testers</p>
                    </div>
                  </motion.div>
                </Link>
                <Link href="/developer/messages">
                  <motion.div
                    whileHover={{ x: 3 }}
                    className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-xl p-5 flex items-center gap-3 cursor-pointer hover:border-[#3a3a3a] hover:bg-[#141414] transition-colors"
                  >
                    <div className="w-9 h-9 bg-amber-500/10 rounded-lg flex items-center justify-center">
                      <Clock className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">Messages</p>
                      <p className="text-xs text-[#71717a]">Talk with your testers</p>
                    </div>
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
