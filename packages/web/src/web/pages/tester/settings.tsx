import { useState, useEffect } from "react";
import { Sidebar } from "../../components/sidebar";
import { Navbar } from "../../components/navbar";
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

  const toggleItem = (list: string[], setList: (v: string[]) => void, item: string) => {
    setList(list.includes(item) ? list.filter((i) => i !== item) : [...list, item]);
  };

  const save = async () => {
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      await api.patch("/users/me", { name });
      await api.post("/testers/profile", { bio, devices, skills, experience });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e: any) {
      setError(e.message || "Failed to save");
    } finally {
      setSaving(false);
    }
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
        <Navbar title="Settings" />
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-lg space-y-6">
            <h2 className="text-lg font-semibold text-white" style={{ fontFamily: "Poppins, sans-serif" }}>
              Tester Profile
            </h2>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Name</label>
                <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Email</label>
                <Input value={user?.email || ""} disabled />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Bio</label>
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell developers about your testing experience..."
                  rows={3}
                  className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Devices</label>
                <div className="flex flex-wrap gap-2">
                  {DEVICE_OPTIONS.map((d) => (
                    <button
                      key={d}
                      onClick={() => toggleItem(devices, setDevices, d)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        devices.includes(d)
                          ? "bg-emerald-500 text-black font-medium"
                          : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Testing Skills</label>
                <div className="flex flex-wrap gap-2">
                  {SKILL_OPTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleItem(skills, setSkills, s)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        skills.includes(s)
                          ? "bg-emerald-500 text-black font-medium"
                          : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">Experience</label>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_OPTIONS.map((e) => (
                    <button
                      key={e}
                      onClick={() => setExperience(e)}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${
                        experience === e
                          ? "bg-emerald-500 text-black font-medium"
                          : "bg-gray-800 text-gray-400 hover:bg-gray-700"
                      }`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}
              {saved && <p className="text-sm text-emerald-400">Saved successfully.</p>}

              <Button onClick={save} loading={saving}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
