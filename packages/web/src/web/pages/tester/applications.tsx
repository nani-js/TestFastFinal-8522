import { useEffect, useState } from "react";
import { Sidebar } from "../../components/sidebar";
import { Navbar } from "../../components/navbar";
import { Badge } from "../../components/ui/badge";
import { api } from "../../lib/api";
import { formatDate } from "../../lib/utils";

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

export default function TesterApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/applications/mine")
      .then((data) => setApplications(data.applications || []))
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

  const statusColor: Record<string, "success" | "warning" | "danger" | "default"> = {
    accepted: "success",
    pending: "warning",
    rejected: "danger",
  };

  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      <Sidebar links={navLinks} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="My Applications" />
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="text-gray-500 text-sm">Loading...</div>
          ) : applications.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-400 mb-3">No applications yet.</p>
              <a href="/tester/explore" className="text-emerald-400 text-sm hover:underline">
                Browse apps to apply →
              </a>
            </div>
          ) : (
            <div className="space-y-3">
              {applications.map((app) => (
                <div
                  key={app.id}
                  className="bg-gray-900 border border-gray-800 rounded-xl p-5"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-sm font-semibold text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
                        {app.app?.name}
                      </h3>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {app.app?.category} · {app.app?.platform}
                      </p>
                    </div>
                    <Badge variant={statusColor[app.status] || "default"}>
                      {app.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-400 line-clamp-2 mb-3">{app.app?.description}</p>
                  {app.note && (
                    <div className="bg-gray-800 rounded-lg p-3 mb-3">
                      <p className="text-xs text-gray-500 mb-1">Your note:</p>
                      <p className="text-sm text-gray-300">{app.note}</p>
                    </div>
                  )}
                  <p className="text-xs text-gray-600">Applied {formatDate(app.appliedAt)}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
