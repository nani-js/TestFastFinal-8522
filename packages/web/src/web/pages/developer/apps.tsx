import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Plus, Package, Edit2, Trash2, Users, Eye, CheckCircle, XCircle } from "lucide-react";
import { Sidebar } from "../../components/sidebar";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Input, Textarea, Select } from "../../components/ui/input";
import { Modal } from "../../components/ui/modal";
import { CardSkeleton } from "../../components/ui/skeleton";
import { getPlatformIcon } from "../../lib/utils";

interface App {
  id: string;
  title: string;
  description: string;
  platform: string;
  reward: number;
  testersRequired: number;
  testingDays: number;
  apkLink?: string | null;
  status: string;
  createdAt?: any;
}

interface Application {
  id: string;
  status: string;
  message?: string | null;
  testerName?: string | null;
  testerImage?: string | null;
  testerId: string;
  createdAt?: any;
}

export default function DeveloperAppsPage() {
  const [apps, setApps] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);
  const [publishOpen, setPublishOpen] = useState(false);
  const [applicationsModal, setApplicationsModal] = useState<{ open: boolean; app: App | null }>({ open: false, app: null });
  const [applications, setApplications] = useState<Application[]>([]);
  const [form, setForm] = useState({
    title: "", description: "", platform: "android", reward: "", testersRequired: "5", testingDays: "14", apkLink: "",
  });
  const [saving, setSaving] = useState(false);

  const fetchApps = () => {
    setLoading(true);
    fetch("/api/apps/mine", { credentials: "include" })
      .then(r => r.json())
      .then(d => setApps(d.apps ?? []))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchApps(); }, []);

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/apps", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          reward: parseFloat(form.reward) || 0,
          testersRequired: parseInt(form.testersRequired) || 5,
          testingDays: parseInt(form.testingDays) || 14,
        }),
      });
      if (res.ok) {
        setPublishOpen(false);
        setForm({ title: "", description: "", platform: "android", reward: "", testersRequired: "5", testingDays: "14", apkLink: "" });
        fetchApps();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this app?")) return;
    await fetch(`/api/apps/${id}`, { method: "DELETE", credentials: "include" });
    fetchApps();
  };

  const viewApplications = async (app: App) => {
    setApplicationsModal({ open: true, app });
    const res = await fetch(`/api/apps/${app.id}/applications`, { credentials: "include" });
    const data = await res.json();
    setApplications(data.applications ?? []);
  };

  const updateApplication = async (id: string, status: "accepted" | "rejected") => {
    await fetch(`/api/applications/${id}`, {
      method: "PATCH",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (applicationsModal.app) viewApplications(applicationsModal.app);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar role="developer" />
      <main className="md:pl-60 min-h-screen">
        <div className="max-w-5xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl font-bold text-white font-['Poppins']">Your Apps</h1>
              <p className="text-[#71717a] text-sm mt-1">Manage your published apps</p>
            </div>
            <Button variant="primary" className="gap-2" onClick={() => setPublishOpen(true)}>
              <Plus className="w-4 h-4" /> Publish App
            </Button>
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 gap-4">
              {[1, 2, 3].map(i => <CardSkeleton key={i} />)}
            </div>
          ) : apps.length === 0 ? (
            <div className="bg-[#111] border border-[#222] rounded-xl p-12 text-center">
              <Package className="w-12 h-12 text-[#333] mx-auto mb-4" />
              <h3 className="text-white font-semibold mb-2">No apps yet</h3>
              <p className="text-[#71717a] text-sm mb-6">Publish your first app to start finding testers</p>
              <Button variant="primary" onClick={() => setPublishOpen(true)}>
                Publish Your First App
              </Button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {apps.map((app, i) => (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-[#111] border border-[#222] rounded-xl p-5"
                >
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center text-xl">
                        {getPlatformIcon(app.platform)}
                      </div>
                      <div>
                        <h3 className="font-semibold text-white text-sm font-['Poppins']">{app.title}</h3>
                        <p className="text-xs text-[#71717a] capitalize">{app.platform}</p>
                      </div>
                    </div>
                    <Badge variant={app.status === "active" ? "success" : "default"}>{app.status}</Badge>
                  </div>

                  <p className="text-sm text-[#a1a1aa] line-clamp-2 mb-4">{app.description}</p>

                  <div className="flex items-center gap-4 text-xs text-[#71717a] mb-4">
                    <span className="text-emerald-400 font-medium">₹{app.reward}</span>
                    <span>{app.testingDays} days</span>
                    <span>{app.testersRequired} testers needed</span>
                  </div>

                  <div className="flex gap-2">
                    <Button variant="secondary" size="sm" className="flex-1 gap-1.5" onClick={() => viewApplications(app)}>
                      <Users className="w-3.5 h-3.5" /> Applications
                    </Button>
                    <Button variant="danger" size="sm" onClick={() => handleDelete(app.id)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Publish Modal */}
      <Modal open={publishOpen} onClose={() => setPublishOpen(false)} title="Publish New App" className="max-w-lg">
        <form onSubmit={handlePublish} className="space-y-4">
          <Input label="App Name" placeholder="e.g. FitTrack Pro" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
          <Textarea label="Description" placeholder="What does your app do? What should testers focus on?" rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required />
          <div className="grid grid-cols-2 gap-3">
            <Select label="Platform" value={form.platform} onChange={e => setForm(f => ({ ...f, platform: e.target.value }))} options={[
              { value: "android", label: "🤖 Android" },
              { value: "ios", label: "🍎 iOS" },
              { value: "web", label: "🌐 Web" },
            ]} />
            <Input label="Reward (₹)" type="number" placeholder="500" value={form.reward} onChange={e => setForm(f => ({ ...f, reward: e.target.value }))} required />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Testers Required" type="number" placeholder="5" value={form.testersRequired} onChange={e => setForm(f => ({ ...f, testersRequired: e.target.value }))} />
            <Input label="Testing Days" type="number" placeholder="14" value={form.testingDays} onChange={e => setForm(f => ({ ...f, testingDays: e.target.value }))} />
          </div>
          <Input label="APK / Store Link (optional)" type="url" placeholder="https://..." value={form.apkLink} onChange={e => setForm(f => ({ ...f, apkLink: e.target.value }))} />
          <div className="flex gap-3 pt-2">
            <Button variant="outline" type="button" className="flex-1" onClick={() => setPublishOpen(false)}>Cancel</Button>
            <Button variant="primary" type="submit" className="flex-1" loading={saving}>Publish App</Button>
          </div>
        </form>
      </Modal>

      {/* Applications Modal */}
      <Modal
        open={applicationsModal.open}
        onClose={() => setApplicationsModal({ open: false, app: null })}
        title={`Applications — ${applicationsModal.app?.title ?? ""}`}
        className="max-w-lg"
      >
        {applications.length === 0 ? (
          <div className="text-center py-8">
            <Users className="w-10 h-10 text-[#333] mx-auto mb-3" />
            <p className="text-[#71717a] text-sm">No applications yet</p>
          </div>
        ) : (
          <div className="space-y-3">
            {applications.map((app) => (
              <div key={app.id} className="bg-[#0a0a0a] border border-[#222] rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 bg-emerald-500/20 rounded-full flex items-center justify-center text-xs font-bold text-emerald-400">
                      {(app.testerName ?? "?")[0].toUpperCase()}
                    </div>
                    <span className="text-sm font-medium text-white">{app.testerName ?? "Unknown"}</span>
                  </div>
                  <Badge variant={app.status === "accepted" ? "success" : app.status === "rejected" ? "danger" : "warning"}>
                    {app.status}
                  </Badge>
                </div>
                {app.message && <p className="text-xs text-[#a1a1aa] mb-3">{app.message}</p>}
                {app.status === "pending" && (
                  <div className="flex gap-2">
                    <Button variant="primary" size="sm" className="flex-1 gap-1.5" onClick={() => updateApplication(app.id, "accepted")}>
                      <CheckCircle className="w-3.5 h-3.5" /> Accept
                    </Button>
                    <Button variant="danger" size="sm" className="flex-1 gap-1.5" onClick={() => updateApplication(app.id, "rejected")}>
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Modal>
    </div>
  );
}
