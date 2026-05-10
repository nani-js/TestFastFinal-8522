import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "../../components/sidebar";
import { Badge } from "../../components/ui/badge";
import { CardSkeleton } from "../../components/ui/skeleton";
import { api } from "../../lib/api";
import { formatDate } from "../../lib/utils";
import { FileText, Smartphone, Monitor, Globe } from "lucide-react";
import { Link } from "wouter";

interface Application {
  id: string;
  status: string;
  note: string;
  appliedAt: string;
  app: {
    id: string;
    name: string;
    description: string;
    category: string;
    platform: string;
  };
}

const DEMO_APPLICATIONS: Application[] = [
  {
    id: "demo-app-1",
    status: "accepted",
    note: "I have 3 years of Android testing experience and would love to help improve FitTrack's workout tracking accuracy.",
    appliedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    app: { id: "demo-a1", name: "FitTrack Pro", description: "A fitness tracking app with AI-powered workout suggestions and calorie monitoring for serious athletes.", category: "Health & Fitness", platform: "android" },
  },
  {
    id: "demo-app-2",
    status: "pending",
    note: "Love note-taking apps — I can test sync behavior across multiple devices.",
    appliedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(),
    app: { id: "demo-a2", name: "ByteNotes", description: "A minimal markdown note-taking app with real-time sync and cross-device support.", category: "Productivity", platform: "ios" },
  },
  {
    id: "demo-app-3",
    status: "rejected",
    note: "Interested in testing cloud storage security and file-sharing workflows.",
    appliedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
    app: { id: "demo-a3", name: "CloudVault", description: "Encrypted cloud storage with end-to-end file sharing and advanced permission controls.", category: "Storage", platform: "web" },
  },
  {
    id: "demo-app-4",
    status: "pending",
    note: "I shop online daily and can provide detailed UX feedback on the checkout flow.",
    appliedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    app: { id: "demo-a4", name: "SnapCart", description: "A fast e-commerce app with one-tap checkout and real-time delivery tracking.", category: "Shopping", platform: "android" },
  },
  {
    id: "demo-app-5",
    status: "accepted",
    note: "Mental wellness is important to me. Happy to provide detailed feedback on journaling UX.",
    appliedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(),
    app: { id: "demo-a5", name: "MindPulse", description: "A mood journaling and mental wellness app with AI-driven daily insights.", category: "Wellness", platform: "ios" },
  },
];

const PlatformIcon = ({ platform }: { platform: string }) => {
  const cls = "w-4 h-4 text-[#71717a]";
  if (platform === "android") return <Smartphone className={cls} />;
  if (platform === "ios") return <Smartphone className={cls} />;
  if (platform === "web") return <Globe className={cls} />;
  return <Monitor className={cls} />;
};

export default function TesterApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [revoked, setRevoked] = useState<Set<string>>(new Set());

  useEffect(() => {
    api.get("/applications/mine")
      .then((data) => {
        const real: Application[] = data.applications || [];
        setApplications([...DEMO_APPLICATIONS, ...real]);
      })
      .catch(() => setApplications([...DEMO_APPLICATIONS]))
      .finally(() => setLoading(false));
  }, []);

  const revoke = async (id: string) => {
    if (id.startsWith("demo-app-")) {
      setRevoked((prev) => new Set(prev).add(id));
      return;
    }
    try {
      await api.delete(`/applications/${id}`);
      setApplications((prev) => prev.filter((a) => a.id !== id));
    } catch (e) {
      console.error(e);
    }
  };

  const statusVariant: Record<string, "success" | "warning" | "danger" | "default"> = {
    accepted: "success",
    pending: "warning",
    rejected: "danger",
  };

  const visible = applications.filter((a) => !revoked.has(a.id));

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar role="tester" />
      <main className="md:pl-60 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-white font-['Poppins']">My Applications</h1>
            <p className="text-[#71717a] text-sm mt-1">Track the status of your testing applications</p>
          </motion.div>

          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => <CardSkeleton key={i} />)}
            </div>
          ) : visible.length === 0 ? (
            <div className="bg-[#111] border border-[#222] rounded-xl p-16 text-center">
              <FileText className="w-10 h-10 text-[#333] mx-auto mb-3" />
              <p className="text-[#a1a1aa] text-sm mb-4">No applications yet</p>
              <Link href="/tester/explore">
                <span className="text-emerald-400 text-sm hover:text-emerald-300 cursor-pointer">
                  Browse apps to apply →
                </span>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {visible.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-[#111] border border-[#222] rounded-xl p-5"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 bg-[#1a1a1a] rounded-lg flex items-center justify-center flex-shrink-0">
                        <PlatformIcon platform={app.app?.platform} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-sm font-semibold text-white font-['Poppins']">
                            {app.app?.name}
                          </h3>
                          {app.id.startsWith("demo-app-") && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#1a1a1a] border border-[#2a2a2a] text-[#52525b] font-medium">
                              DEMO
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#71717a] mt-0.5">
                          {app.app?.category} · {app.app?.platform}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {app.status === "pending" && (
                        <button
                          onClick={() => revoke(app.id)}
                          className="text-xs text-[#52525b] hover:text-red-400 transition-colors px-2 py-1 rounded border border-[#222] hover:border-red-900"
                        >
                          Revoke
                        </button>
                      )}
                      <Badge variant={statusVariant[app.status] || "default"}>
                        {app.status}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-sm text-[#a1a1aa] line-clamp-2 mb-3 ml-12">{app.app?.description}</p>

                  {app.note && (
                    <div className="bg-[#1a1a1a] border border-[#222] rounded-lg p-3 mb-3 ml-12">
                      <p className="text-xs text-[#71717a] mb-1">Your note:</p>
                      <p className="text-sm text-[#a1a1aa]">{app.note}</p>
                    </div>
                  )}

                  <p className="text-xs text-[#52525b] ml-12">Applied {formatDate(app.appliedAt)}</p>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
