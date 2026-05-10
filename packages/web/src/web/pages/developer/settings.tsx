import { useState } from "react";
import { motion } from "framer-motion";
import { Sidebar } from "../../components/sidebar";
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
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar role="developer" />
      <main className="md:pl-60 min-h-screen">
        <div className="max-w-2xl mx-auto px-6 py-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-white font-['Poppins']">Settings</h1>
            <p className="text-[#71717a] text-sm mt-1">Manage your developer account</p>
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
                <p className="text-xs text-[#52525b] mt-1">Email cannot be changed.</p>
              </div>

              <div>
                <label className="block text-xs text-[#71717a] mb-1.5 font-medium uppercase tracking-wider">Role</label>
                <div className="px-3 py-2.5 bg-[#1a1a1a] border border-[#222] rounded-lg text-sm text-[#a1a1aa]">
                  Developer
                </div>
              </div>
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}
            {saved && <p className="text-sm text-emerald-400">Saved successfully.</p>}

            <Button variant="primary" onClick={save} loading={saving} className="w-full">
              Save Changes
            </Button>

            {/* Danger Zone */}
            <div className="bg-[#111] border border-red-900/30 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-red-400 mb-2 font-['Poppins']">Danger Zone</h3>
              <p className="text-xs text-[#71717a] mb-4">
                Deleting your account is permanent and cannot be undone.
              </p>
              <Button variant="danger" onClick={() => alert("Contact support to delete your account.")}>
                Delete Account
              </Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
