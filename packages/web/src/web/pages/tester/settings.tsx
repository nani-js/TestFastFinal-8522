import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "../../components/sidebar";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { useAuth } from "../../lib/auth";
import { api } from "../../lib/api";

const DEVICE_OPTIONS = ["iOS", "Android", "Windows", "macOS", "Linux", "Web"];
const SKILL_OPTIONS = ["UI/UX", "Performance", "Security", "Accessibility", "Localization", "Functional"];
const EXPERIENCE_OPTIONS = ["0-1 years", "1-3 years", "3-5 years", "5+ years"];

export default function TesterSettings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [bio, setBio] = useState("");
  const [xProfileUrl, setXProfileUrl] = useState(() => localStorage.getItem("tester_x_profile") || "");
  const [devices, setDevices] = useState<string[]>([]);
  const [skills, setSkills] = useState<string[]>([]);
  const [experience, setExperience] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    api.get("/testers/profile")
      .then((data) => {
        if (data.profile) {
          setBio(data.profile.bio || "");
          setDevices(data.profile.devices || []);
          setSkills(data.profile.skills || []);
          setExperience(data.profile.experience || "");
        }
      })
      .catch(() => {});
  }, []);

  const toggle = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const save = async () => {
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      await api.patch("/users/me", { name });
      await api.post("/testers/profile", { bio, devices, skills, experience });
      localStorage.setItem("tester_x_profile", xProfileUrl);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e: any) {
      setError(e.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar role="tester" />
      <main className="md:pl-60 min-h-screen">
        <div className="max-w-2xl mx-auto px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-white font-['Poppins']">Settings</h1>
            <p className="text-[#71717a] text-sm mt-1">Manage your tester profile and preferences</p>
          </motion.div>

          <div className="space-y-5">
            {/* Account */}
            <div className="bg-[#111] border border-[#222] rounded-xl p-6 space-y-4">
              <h2 className="text-sm font-semibold text-white font-['Poppins']">Account</h2>
              <div>
                <label className="block text-xs text-[#71717a] mb-1.5 font-medium uppercase tracking-wider">Name</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>
              <div>
                <label className="block text-xs text-[#71717a] mb-1.5 font-medium uppercase tracking-wider">Email</label>
                <Input value={user?.email || ""} disabled />
              </div>
            </div>

            {/* Tester Profile */}
            <div className="bg-[#111] border border-[#222] rounded-xl p-6 space-y-5">
              <h2 className="text-sm font-semibold text-white font-['Poppins']">Tester Profile</h2>

              <div>
                <label className="block text-xs text-[#71717a] mb-1.5 font-medium uppercase tracking-wider">Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell developers about your testing experience..."
                  rows={3}
                  className="w-full bg-[#1a1a1a] border border-[#222] rounded-lg px-3 py-2.5 text-sm text-white placeholder-[#71717a] focus:outline-none focus:border-emerald-500 resize-none transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs text-[#71717a] mb-1.5 font-medium uppercase tracking-wider">X (Twitter) Profile</label>
                <Input
                  type="url"
                  value={xProfileUrl}
                  onChange={(e) => setXProfileUrl(e.target.value)}
                  placeholder="https://x.com/yourhandle"
                />
              </div>

              <div>
                <label className="block text-xs text-[#71717a] mb-2 font-medium uppercase tracking-wider">Devices</label>
                <div className="flex flex-wrap gap-2">
                  {DEVICE_OPTIONS.map((d) => (
                    <button
                      key={d}
                      onClick={() => toggle(devices, setDevices, d)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        devices.includes(d)
                          ? "bg-emerald-500 text-black font-medium"
                          : "bg-[#1a1a1a] border border-[#222] text-[#a1a1aa] hover:text-white hover:border-[#333]"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#71717a] mb-2 font-medium uppercase tracking-wider">Testing Skills</label>
                <div className="flex flex-wrap gap-2">
                  {SKILL_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggle(skills, setSkills, s)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        skills.includes(s)
                          ? "bg-emerald-500 text-black font-medium"
                          : "bg-[#1a1a1a] border border-[#222] text-[#a1a1aa] hover:text-white hover:border-[#333]"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#71717a] mb-2 font-medium uppercase tracking-wider">Experience</label>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_OPTIONS.map((e) => (
                    <button
                      key={e}
                      onClick={() => setExperience(e)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        experience === e
                          ? "bg-emerald-500 text-black font-medium"
                          : "bg-[#1a1a1a] border border-[#222] text-[#a1a1aa] hover:text-white hover:border-[#333]"
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}
            {saved && <p className="text-sm text-emerald-400">Saved successfully.</p>}

            <Button variant="primary" onClick={save} loading={saving} className="w-full">
              Save Changes
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
