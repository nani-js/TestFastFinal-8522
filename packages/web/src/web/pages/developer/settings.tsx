import { useState } from "react";
import { Sidebar } from "../../components/sidebar";
import { Navbar } from "../../components/navbar";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { useAuth } from "../../lib/auth";
import { api } from "../../lib/api";

export default function DeveloperSettings() {
  const { user } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  const navLinks = [
    { label: "Dashboard", href: "/developer" },
    { label: "My Apps", href: "/developer/apps" },
    { label: "Testers", href: "/developer/testers" },
    { label: "Messages", href: "/developer/messages" },
    { label: "Settings", href: "/developer/settings" },
  ];

  const save = async () => {
    if (!name.trim()) return;
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      await api.patch("/users/me", { name });
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (e: any) {
      setError(e.message || "Failed to save");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-950 overflow-hidden">
      <Sidebar links={navLinks} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar title="Settings" />
        <div className="flex-1 overflow-y-auto p-6">
          <div className="max-w-lg">
            <h2 className="text-lg font-semibold text-white mb-6" style={{ fontFamily: "Poppins, sans-serif" }}>
              Account Settings
            </h2>

            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-5">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Name</label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Email</label>
                <Input value={user?.email || ""} disabled />
                <p className="text-xs text-gray-600 mt-1">Email cannot be changed.</p>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Role</label>
                <div className="px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm text-gray-300">
                  Developer
                </div>
              </div>

              {error && <p className="text-sm text-red-400">{error}</p>}
              {saved && <p className="text-sm text-emerald-400">Saved successfully.</p>}

              <Button onClick={save} loading={saving}>
                Save Changes
              </Button>
            </div>

            <div className="mt-8 bg-gray-900 border border-red-900/40 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-red-400 mb-2">Danger Zone</h3>
              <p className="text-xs text-gray-500 mb-4">
                Deleting your account is permanent and cannot be undone.
              </p>
              <Button variant="danger" onClick={() => alert("Contact support to delete your account.")}>
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
