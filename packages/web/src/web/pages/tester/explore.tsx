import { useEffect, useState } from "react";
import { Sidebar } from "../../components/sidebar";
import { Navbar } from "../../components/navbar";
import { Input } from "../../components/ui/input";
import { AppCard } from "../../components/app-card";
import { Modal } from "../../components/ui/modal";
import { Button } from "../../components/ui/button";
import { api } from "../../lib/api";

interface App {
  id: string;
  name: string;
  description: string;
  category: string;
  platform: string;
  status: string;
  testersNeeded: number;
  createdAt: string;
  developer?: { name: string };
}

const CATEGORIES = ["All", "Productivity", "Games", "Social", "Finance", "Health", "Education", "Other"];

export default function TesterExplore() {
  const [apps, setApps] = useState<App[]>([]);
  const [filtered, setFiltered] = useState<App[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<App | null>(null);
  const [applying, setApplying] = useState(false);
  const [applyNote, setApplyNote] = useState("");
  const [applySuccess, setApplySuccess] = useState(false);
  const [applyError, setApplyError] = useState("");

  useEffect(() => {
    api.get("/apps")
      .then((data) => {
        const open = (data.apps || []).filter((a: App) => a.status === "recruiting");
        setApps(open);
        setFiltered(open);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    let result = apps;
    if (category !== "All") result = result.filter((a) => a.category === category);
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (a) => a.name.toLowerCase().includes(q) || a.description.toLowerCase().includes(q)
      );
    }
    setFiltered(result);
  }, [search, category, apps]);

  const apply = async () => {
    if (!selected) return;
    setApplying(true);
    setApplyError("");
    try {
      await api.post("/applications", { appId: selected.id, note: applyNote });
      setApplySuccess(true);
    } catch (e: any) {
      setApplyError(e.message || "Failed to apply");
    } finally {
      setApplying(false);
    }
  };

  const closeModal = () => {
    setSelected(null);
    setApplyNote("");
    setApplySuccess(false);
    setApplyError("");
  };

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
        <Navbar title="Explore Apps" />
        <div className="flex-1 overflow-y-auto p-6">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search apps..."
              className="w-64"
            />
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    category === c
                      ? "bg-emerald-500 text-black font-medium"
                      : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="text-gray-500 text-sm">Loading...</div>
          ) : filtered.length === 0 ? (
            <div className="text-gray-500 text-sm text-center py-16">No apps found matching your filters.</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((app) => (
                <div
                  key={app.id}
                  onClick={() => setSelected(app)}
                  className="cursor-pointer"
                >
                  <AppCard app={app} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Apply Modal */}
      <Modal open={!!selected} onClose={closeModal} title={selected?.name || ""}>
        {applySuccess ? (
          <div className="text-center py-6">
            <div className="text-4xl mb-3">🎉</div>
            <p className="text-white font-medium mb-1">Application submitted!</p>
            <p className="text-gray-400 text-sm mb-4">The developer will review your application.</p>
            <Button onClick={closeModal}>Done</Button>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <p className="text-gray-300 text-sm mb-3">{selected?.description}</p>
              <div className="flex gap-3 text-xs text-gray-500">
                <span>📱 {selected?.platform}</span>
                <span>🏷 {selected?.category}</span>
                <span>👥 {selected?.testersNeeded} testers needed</span>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-1.5">Why should you be selected? (optional)</label>
              <textarea
                value={applyNote}
                onChange={(e) => setApplyNote(e.target.value)}
                placeholder="Describe your testing experience, devices, etc..."
                rows={4}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 resize-none"
              />
            </div>
            {applyError && <p className="text-sm text-red-400 mb-3">{applyError}</p>}
            <div className="flex gap-3">
              <Button onClick={apply} loading={applying} className="flex-1">
                Apply Now
              </Button>
              <Button variant="secondary" onClick={closeModal} className="flex-1">
                Cancel
              </Button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
