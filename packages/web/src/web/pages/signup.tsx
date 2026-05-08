import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation, useSearch } from "wouter";
import { Zap, Code2, TestTube, Check } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { authClient } from "../lib/auth";

export default function SignupPage() {
  const [, navigate] = useLocation();
  const search = useSearch();
  const params = new URLSearchParams(search);
  const defaultRole = params.get("role") as "developer" | "tester" | null;

  const [role, setRole] = useState<"developer" | "tester">(defaultRole ?? "developer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await authClient.signUp.email({
        name,
        email,
        password,
        // @ts-ignore — additional field
        role,
      });
      if (res.error) {
        setError(res.error.message ?? "Signup failed");
      } else {
        navigate(role === "developer" ? "/dashboard/developer" : "/dashboard/tester");
      }
    } catch (err: any) {
      setError(err.message ?? "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center px-6 py-10">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 mb-8 cursor-pointer w-fit">
            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" fill="white" />
            </div>
            <span className="font-bold text-lg text-white font-['Poppins']">TestFast</span>
          </div>
        </Link>

        <div className="bg-[#111] border border-[#222] rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-white font-['Poppins'] mb-1">Create account</h1>
          <p className="text-sm text-[#71717a] mb-6">Join TestFast — it's free</p>

          {/* Role selector */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { key: "developer", label: "Developer", sub: "Hire testers for your app", icon: Code2 },
              { key: "tester", label: "Tester", sub: "Earn by testing apps", icon: TestTube },
            ].map((r) => {
              const Icon = r.icon;
              const active = role === r.key;
              return (
                <motion.button
                  key={r.key}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  type="button"
                  onClick={() => setRole(r.key as any)}
                  className={`relative p-4 rounded-xl border text-left cursor-pointer transition-all ${
                    active
                      ? "border-emerald-500/40 bg-emerald-500/5"
                      : "border-[#222] hover:border-[#333]"
                  }`}
                >
                  {active && (
                    <div className="absolute top-2.5 right-2.5 w-4 h-4 bg-emerald-500 rounded-full flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-white" />
                    </div>
                  )}
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center mb-2 ${
                    active ? "bg-emerald-500/20" : "bg-[#1a1a1a]"
                  }`}>
                    <Icon className={`w-4 h-4 ${active ? "text-emerald-400" : "text-[#71717a]"}`} />
                  </div>
                  <p className={`text-sm font-semibold ${active ? "text-white" : "text-[#a1a1aa]"}`}>{r.label}</p>
                  <p className="text-xs text-[#71717a] mt-0.5">{r.sub}</p>
                </motion.button>
              );
            })}
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            <Input
              label="Full Name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              placeholder="Min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
            />

            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm px-3 py-2 rounded-lg">
                {error}
              </div>
            )}

            <Button variant="primary" className="w-full" type="submit" loading={loading} size="lg">
              Create Account as {role === "developer" ? "Developer" : "Tester"}
            </Button>
          </form>

          <p className="text-center text-sm text-[#71717a] mt-6">
            Already have an account?{" "}
            <Link href="/login">
              <span className="text-emerald-400 hover:text-emerald-300 cursor-pointer">Sign in</span>
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
