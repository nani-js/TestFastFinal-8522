import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "../../components/sidebar";
import { Modal } from "../../components/ui/modal";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { CardSkeleton } from "../../components/ui/skeleton";
import { api } from "../../lib/api";
import {
  Search, Clock, Users, ExternalLink,
  Activity, NotebookPen, Cloud, ShoppingCart, Brain,
  Code2, MapPin, TrendingUp, BookOpen, Gamepad2, Moon, ScanLine,
  Smartphone, Globe, Monitor,
} from "lucide-react";

interface DemoApp {
  id: string;
  title: string;
  description: string;
  platform: "android" | "ios" | "web";
  reward: number;
  testersRequired: number;
  testingDays: number;
  apkLink: string;
  developerName: string;
  category: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}

interface RealApp {
  id: string;
  title: string;
  description: string;
  platform: string;
  reward: number;
  testersRequired: number;
  testingDays: number;
  apkLink?: string | null;
  developerName?: string | null;
  status: string;
}

type AppItem = DemoApp | RealApp;

const DEMO_APPS: DemoApp[] = [
  { id: "demo-fittrack", title: "FitTrack Pro", description: "Track workouts, health metrics, and personal records. Needs testers for the new AI coach feature.", platform: "android", reward: 15, testersRequired: 20, testingDays: 14, apkLink: "https://play.google.com/store", developerName: "Raj Patel", category: "Health", icon: Activity, iconColor: "text-emerald-400", iconBg: "bg-emerald-500/10" },
  { id: "demo-bytenotes", title: "ByteNotes", description: "Minimal note-taking with markdown, tags, and iCloud sync. Looking for power users to stress test.", platform: "ios", reward: 25, testersRequired: 10, testingDays: 7, apkLink: "https://apps.apple.com", developerName: "Ananya Singh", category: "Productivity", icon: NotebookPen, iconColor: "text-blue-400", iconBg: "bg-blue-500/10" },
  { id: "demo-cloudvault", title: "CloudVault", description: "End-to-end encrypted file storage. Test upload/download speeds and edge cases across browsers.", platform: "web", reward: 0, testersRequired: 15, testingDays: 10, apkLink: "https://cloudvault.app", developerName: "Kiran Dev Studio", category: "Productivity", icon: Cloud, iconColor: "text-sky-400", iconBg: "bg-sky-500/10" },
  { id: "demo-snapcart", title: "SnapCart", description: "Scan barcodes to track grocery spending and build smart shopping lists with budget alerts.", platform: "android", reward: 10, testersRequired: 8, testingDays: 7, apkLink: "https://play.google.com/store", developerName: "DevLab India", category: "Finance", icon: ShoppingCart, iconColor: "text-orange-400", iconBg: "bg-orange-500/10" },
  { id: "demo-mindpulse", title: "MindPulse", description: "Guided meditation and mood journaling app. Test onboarding flow and push notification reliability.", platform: "ios", reward: 50, testersRequired: 12, testingDays: 21, apkLink: "https://apps.apple.com", developerName: "Serenity Labs", category: "Health", icon: Brain, iconColor: "text-purple-400", iconBg: "bg-purple-500/10" },
  { id: "demo-devflow", title: "DevFlow", description: "Project management for dev teams. Free beta access — test the Kanban board and GitHub integration.", platform: "web", reward: 0, testersRequired: 25, testingDays: 30, apkLink: "https://devflow.io", developerName: "Vikram Das", category: "Productivity", icon: Code2, iconColor: "text-yellow-400", iconBg: "bg-yellow-500/10" },
  { id: "demo-travelnest", title: "TravelNest", description: "Plan trips, split expenses, and share itineraries with friends. Needs real-world itinerary testing.", platform: "android", reward: 20, testersRequired: 10, testingDays: 14, apkLink: "https://play.google.com/store", developerName: "WanderApps", category: "Social", icon: MapPin, iconColor: "text-rose-400", iconBg: "bg-rose-500/10" },
  { id: "demo-cryptowatch", title: "CryptoWatch", description: "Real-time crypto portfolio tracker with price alerts and DeFi integrations. High-value bug bounty.", platform: "ios", reward: 150, testersRequired: 5, testingDays: 7, apkLink: "https://apps.apple.com", developerName: "BlockBase Labs", category: "Finance", icon: TrendingUp, iconColor: "text-emerald-400", iconBg: "bg-emerald-500/10" },
  { id: "demo-studybuddy", title: "StudyBuddy", description: "AI-powered flashcard generator from notes and PDFs. Test accuracy across subjects and file formats.", platform: "web", reward: 5, testersRequired: 30, testingDays: 14, apkLink: "https://studybuddy.ai", developerName: "EduTech Ventures", category: "Education", icon: BookOpen, iconColor: "text-indigo-400", iconBg: "bg-indigo-500/10" },
  { id: "demo-gamehub", title: "GameHub", description: "Social gaming companion — track achievements, find co-op partners, and share clips. Open beta.", platform: "android", reward: 0, testersRequired: 50, testingDays: 30, apkLink: "https://play.google.com/store", developerName: "PixelForge", category: "Games", icon: Gamepad2, iconColor: "text-pink-400", iconBg: "bg-pink-500/10" },
  { id: "demo-sleepwave", title: "SleepWave", description: "Sleep tracking with soundscapes and smart alarm. Test sleep stage detection accuracy on various devices.", platform: "ios", reward: 30, testersRequired: 15, testingDays: 21, apkLink: "https://apps.apple.com", developerName: "RestWell Inc", category: "Health", icon: Moon, iconColor: "text-violet-400", iconBg: "bg-violet-500/10" },
  { id: "demo-quickscan", title: "QuickScan", description: "Document scanner with OCR and auto PDF export. Test scanning quality in different lighting conditions.", platform: "web", reward: 8, testersRequired: 20, testingDays: 10, apkLink: "https://quickscan.tools", developerName: "Sneha Iyer Tech", category: "Productivity", icon: ScanLine, iconColor: "text-teal-400", iconBg: "bg-teal-500/10" },
];

const CATEGORIES = ["All", "Productivity", "Health", "Finance", "Social", "Education", "Games"];

function PlatformIcon({ platform }: { platform: string }) {
  if (platform === "ios") return <Monitor className="w-4 h-4" />;
  if (platform === "web") return <Globe className="w-4 h-4" />;
  return <Smartphone className="w-4 h-4" />;
}

export default function TesterExplore() {
  const [realApps, setRealApps] = useState<RealApp[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [selected, setSelected] = useState<AppItem | null>(null);
  const [applyNote, setApplyNote] = useState("");
  const [applySuccess, setApplySuccess] = useState(false);
  const [applying, setApplying] = useState(false);
  const [applyError, setApplyError] = useState("");

  useEffect(() => {
    api.get("/apps")
      .then((data) => setRealApps((data.apps || []).filter((a: RealApp) => a.status === "active")))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const allApps: AppItem[] = [...DEMO_APPS, ...realApps];

  const filtered = allApps.filter((app) => {
    const cat = (app as DemoApp).category;
    const matchCat = category === "All" || cat === category;
    const q = search.toLowerCase();
    const matchSearch = !q || app.title.toLowerCase().includes(q) || app.description.toLowerCase().includes(q);
    return matchCat && matchSearch;
  });

  const apply = async () => {
    if (!selected) return;
    if ((selected as DemoApp).icon) {
      // demo app — simulate
      setApplySuccess(true);
      return;
    }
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

  const isDemo = (app: AppItem): app is DemoApp => !!(app as DemoApp).icon;

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar role="tester" />
      <main className="md:pl-60 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <h1 className="text-2xl font-bold text-white font-['Poppins']">Explore Apps</h1>
            <p className="text-[#71717a] text-sm mt-1">Find apps to test and earn rewards</p>
          </motion.div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#71717a]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search apps..."
                className="pl-9 pr-4 py-2 bg-[#111] border border-[#222] rounded-lg text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-emerald-500 transition-colors w-56"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    category === c
                      ? "bg-emerald-500 text-black font-medium"
                      : "bg-[#111] border border-[#222] text-[#a1a1aa] hover:text-white hover:border-[#333]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => <CardSkeleton key={i} />)}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <Search className="w-10 h-10 text-[#333] mx-auto mb-3" />
              <p className="text-[#a1a1aa] text-sm">No apps found matching your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((app, i) => {
                const demo = isDemo(app);
                const Icon = demo ? (app as DemoApp).icon : null;
                const iconColor = demo ? (app as DemoApp).iconColor : "text-[#71717a]";
                const iconBg = demo ? (app as DemoApp).iconBg : "bg-[#1a1a1a]";
                return (
                  <motion.div
                    key={app.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    whileHover={{ y: -2 }}
                    onClick={() => setSelected(app)}
                    className="bg-[#111] border border-[#222] rounded-xl p-5 flex flex-col gap-4 cursor-pointer hover:border-[#2a2a2a] transition-colors"
                  >
                    {/* Header */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 ${iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          {Icon ? <Icon className={`w-5 h-5 ${iconColor}`} /> : <PlatformIcon platform={app.platform} />}
                        </div>
                        <div>
                          <h3 className="font-semibold text-white text-sm font-['Poppins']">{app.title}</h3>
                          <p className="text-xs text-[#71717a] capitalize">{app.platform}</p>
                        </div>
                      </div>
                      <Badge variant={app.reward === 0 ? "default" : "success"}>
                        {app.reward === 0 ? "Free" : `$${app.reward}`}
                      </Badge>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-[#a1a1aa] line-clamp-2 leading-relaxed">{app.description}</p>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-xs text-[#71717a]">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {app.testingDays} days
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5" />
                        {app.testersRequired} testers
                      </span>
                      {app.apkLink && (
                        <a
                          href={app.apkLink}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors ml-auto"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          Link
                        </a>
                      )}
                    </div>

                    {/* Developer */}
                    {(app as DemoApp).developerName && (
                      <div className="flex items-center gap-2 pt-1 border-t border-[#1a1a1a]">
                        <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center text-[10px] font-semibold text-emerald-400">
                          {(app as DemoApp).developerName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)}
                        </div>
                        <span className="text-xs text-[#71717a]">{(app as DemoApp).developerName}</span>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </main>

      {/* Apply Modal */}
      <Modal open={!!selected} onClose={closeModal} title={selected?.title || ""}>
        {applySuccess ? (
          <div className="text-center py-6">
            <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
              <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            </div>
            <p className="text-white font-medium mb-1">Application submitted!</p>
            <p className="text-[#71717a] text-sm mb-4">The developer will review your application.</p>
            <Button onClick={closeModal}>Done</Button>
          </div>
        ) : (
          <>
            <div className="mb-4">
              <p className="text-[#a1a1aa] text-sm mb-3">{selected?.description}</p>
              <div className="flex gap-3 flex-wrap text-xs text-[#71717a]">
                <span className="capitalize">{selected?.platform}</span>
                {selected && "category" in selected && <span>{(selected as DemoApp).category}</span>}
                <span>{selected?.testersRequired} testers needed</span>
                <span>{selected?.testingDays} days</span>
                <span className={selected?.reward === 0 ? "text-[#71717a]" : "text-emerald-400 font-medium"}>
                  {selected?.reward === 0 ? "Free" : `$${selected?.reward} reward`}
                </span>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm text-[#a1a1aa] mb-1.5">Why should you be selected? (optional)</label>
              <textarea
                value={applyNote}
                onChange={(e) => setApplyNote(e.target.value)}
                placeholder="Describe your testing experience, devices, etc..."
                rows={4}
                className="w-full bg-[#1a1a1a] border border-[#222] rounded-lg px-3 py-2 text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-emerald-500 resize-none transition-colors"
              />
            </div>
            {applyError && <p className="text-sm text-red-400 mb-3">{applyError}</p>}
            <div className="flex gap-3">
              <Button onClick={apply} loading={applying} className="flex-1">Apply Now</Button>
              <Button variant="secondary" onClick={closeModal} className="flex-1">Cancel</Button>
            </div>
          </>
        )}
      </Modal>
    </div>
  );
}
