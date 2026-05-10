import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Search, Star } from "lucide-react";
import { Sidebar } from "../../components/sidebar";
import { TesterCard } from "../../components/tester-card";
import { Input } from "../../components/ui/input";
import { Badge } from "../../components/ui/badge";
import { Modal } from "../../components/ui/modal";
import { Button } from "../../components/ui/button";
import { TesterCardSkeleton } from "../../components/ui/skeleton";
import { useLocation } from "wouter";

interface Tester {
  userId: string;
  name?: string | null;
  image?: string | null;
  bio?: string | null;
  skills?: string;
  devices?: string;
  experience?: string;
  rating?: number;
  completedTests?: number;
  isPremium?: boolean | number;
  twitterHandle?: string;
}

const DEMO_TESTERS: Tester[] = [
  {
    userId: "demo-tester-1",
    name: "Arjun Sharma",
    bio: "Android specialist with 4 years of bug hunting. Focused on performance and UX edge cases.",
    skills: JSON.stringify(["Android", "Performance Testing", "UI/UX", "Crash Reporting"]),
    devices: JSON.stringify(["Pixel 7 Pro", "Samsung Galaxy S23"]),
    experience: "expert",
    rating: 4.9,
    completedTests: 47,
    isPremium: true,
    twitterHandle: "arjun_tests",
  },
  {
    userId: "demo-tester-2",
    name: "Priya Kapoor",
    bio: "QA engineer by day, app tester by passion. Specialises in health and fintech apps.",
    skills: JSON.stringify(["iOS", "Android", "Regression Testing", "API Testing"]),
    devices: JSON.stringify(["iPhone 15", "OnePlus 11"]),
    experience: "expert",
    rating: 4.8,
    completedTests: 61,
    isPremium: true,
    twitterHandle: "priyakapoor_qa",
  },
  {
    userId: "demo-tester-3",
    name: "Rahul Verma",
    bio: "Intermediate tester with a knack for finding login and onboarding bugs.",
    skills: JSON.stringify(["Android", "Manual Testing", "Onboarding Flows"]),
    devices: JSON.stringify(["Redmi Note 12", "Moto G84"]),
    experience: "intermediate",
    rating: 4.3,
    completedTests: 19,
    isPremium: false,
    twitterHandle: "rahulv_tests",
  },
  {
    userId: "demo-tester-4",
    name: "Sneha Iyer",
    bio: "Freelance tester focused on accessibility and localisation testing.",
    skills: JSON.stringify(["Accessibility", "iOS", "Localisation"]),
    devices: JSON.stringify(["iPhone SE 2022", "iPad Air"]),
    experience: "intermediate",
    rating: 4.5,
    completedTests: 28,
    isPremium: false,
  },
  {
    userId: "demo-tester-5",
    name: "Vikram Das",
    bio: "Beginner tester with fresh eyes — great at catching first-impression UX issues.",
    skills: JSON.stringify(["Android", "Exploratory Testing"]),
    devices: JSON.stringify(["Realme 11 Pro"]),
    experience: "beginner",
    rating: 4.0,
    completedTests: 7,
    isPremium: false,
  },
  {
    userId: "demo-tester-6",
    name: "Kavitha Nair",
    bio: "Web and mobile tester with expertise in cross-browser compatibility.",
    skills: JSON.stringify(["Web", "Cross-browser", "Selenium", "Manual Testing"]),
    devices: JSON.stringify(["MacBook Pro", "Samsung Galaxy Tab"]),
    experience: "intermediate",
    rating: 4.6,
    completedTests: 34,
    isPremium: false,
    twitterHandle: "kavithanair_qa",
  },
  {
    userId: "demo-tester-7",
    name: "Rohit Mehta",
    bio: "Full-stack developer turned tester. Exceptional at API and backend integration tests.",
    skills: JSON.stringify(["API Testing", "Web", "Postman", "Android"]),
    devices: JSON.stringify(["Pixel 6a", "Dell XPS 15"]),
    experience: "expert",
    rating: 4.7,
    completedTests: 52,
    isPremium: false,
    twitterHandle: "rohitmehta_dev",
  },
  {
    userId: "demo-tester-8",
    name: "Anjali Singh",
    bio: "Consumer app enthusiast who tests from a real user perspective.",
    skills: JSON.stringify(["Android", "User Research", "Feedback Writing"]),
    devices: JSON.stringify(["Samsung Galaxy A54"]),
    experience: "beginner",
    rating: 4.1,
    completedTests: 11,
    isPremium: false,
  },
];

export default function DeveloperTestersPage() {
  const [testers, setTesters] = useState<Tester[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [messageModal, setMessageModal] = useState<{ open: boolean; tester: Tester | null }>({ open: false, tester: null });
  const [messageText, setMessageText] = useState("");
  const [sending, setSending] = useState(false);
  const [, navigate] = useLocation();

  useEffect(() => {
    fetch("/api/testers", { credentials: "include" })
      .then(r => r.json())
      .then(d => setTesters([...DEMO_TESTERS, ...(d.testers ?? [])]))
      .finally(() => setLoading(false));
  }, []);

  const filtered = testers.filter(t =>
    !search ||
    t.name?.toLowerCase().includes(search.toLowerCase()) ||
    t.experience?.toLowerCase().includes(search.toLowerCase())
  );

  const premium = filtered.filter(t => t.isPremium);
  const regular = filtered.filter(t => !t.isPremium);

  const handleMessage = async () => {
    if (!messageModal.tester || !messageText.trim()) return;
    setSending(true);
    await fetch("/api/messages", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ receiverId: messageModal.tester.userId, content: messageText }),
    });
    setSending(false);
    setMessageModal({ open: false, tester: null });
    setMessageText("");
    navigate("/developer/messages");
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar role="developer" />
      <main className="md:pl-60 min-h-screen">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl font-bold text-white font-['Poppins']">Explore Testers</h1>
              <p className="text-[#71717a] text-sm mt-1">Find and hire the best testers</p>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#52525b]" />
              <input
                type="text"
                placeholder="Search testers..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full bg-[#111] border border-[#222] rounded-lg pl-9 pr-4 py-2.5 text-sm text-white placeholder:text-[#52525b] focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {loading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map(i => <TesterCardSkeleton key={i} />)}
            </div>
          ) : (
            <>
              {premium.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                    <h2 className="font-semibold text-white font-['Poppins']">Premium Testers</h2>
                    <Badge variant="warning">{premium.length}</Badge>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {premium.map(t => (
                      <TesterCard
                        key={t.userId}
                        tester={t}
                        onHire={(tester) => setMessageModal({ open: true, tester })}
                        onMessage={(tester) => setMessageModal({ open: true, tester })}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 mb-4">
                  <h2 className="font-semibold text-white font-['Poppins']">All Testers</h2>
                  <Badge variant="default">{regular.length}</Badge>
                </div>
                {regular.length === 0 ? (
                  <div className="bg-[#111] border border-[#222] rounded-xl p-10 text-center">
                    <p className="text-[#71717a] text-sm">No testers found</p>
                  </div>
                ) : (
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {regular.map(t => (
                      <TesterCard
                        key={t.userId}
                        tester={t}
                        onHire={(tester) => setMessageModal({ open: true, tester })}
                        onMessage={(tester) => setMessageModal({ open: true, tester })}
                      />
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Message Modal */}
      <Modal
        open={messageModal.open}
        onClose={() => setMessageModal({ open: false, tester: null })}
        title={`Message ${messageModal.tester?.name ?? "Tester"}`}
      >
        <div className="space-y-4">
          <textarea
            rows={4}
            value={messageText}
            onChange={e => setMessageText(e.target.value)}
            placeholder={`Hi ${messageModal.tester?.name?.split(" ")[0]}, I'd like to hire you to test my app...`}
            className="w-full bg-[#0a0a0a] border border-[#222] rounded-lg px-3 py-2.5 text-sm text-white placeholder:text-[#52525b] focus:outline-none focus:border-emerald-500 resize-none"
          />
          <div className="flex gap-3">
            <Button variant="outline" className="flex-1" onClick={() => setMessageModal({ open: false, tester: null })}>Cancel</Button>
            <Button variant="primary" className="flex-1" loading={sending} onClick={handleMessage}>Send Message</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
