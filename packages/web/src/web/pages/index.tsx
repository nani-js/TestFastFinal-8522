import { useRef, useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { motion, useInView } from "framer-motion";
import { Link } from "wouter";
import {
  Zap, ArrowRight, CheckCircle, Star, Users, Package, TrendingUp,
  Shield, Clock, DollarSign, Smartphone, MessageSquare, BarChart2,
  ChevronRight, Play, Code2, TestTube, Award
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Navbar } from "../components/navbar";

// Animated counter
function Counter({ to, prefix = "", suffix = "" }: { to: number; prefix?: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = to / 40;
    const timer = setInterval(() => {
      start += step;
      if (start >= to) { setCount(to); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 30);
    return () => clearInterval(timer);
  }, [inView, to]);

  return <span ref={ref}>{prefix}{count.toLocaleString()}{suffix}</span>;
}

// Fade in section
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Interactive Hero Panel
function InteractiveHeroPanel() {
  const [applied, setApplied] = useState(false);
  const [platformIdx, setPlatformIdx] = useState(0);
  const [notifIdx, setNotifIdx] = useState(0);
  const [earnings, setEarnings] = useState(0);

  const platforms = ["Android", "iOS", "Web"];
  const platformColors: Record<string, string> = {
    Android: "text-green-400 bg-green-500/10 border-green-500/20",
    iOS: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    Web: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  };

  const notifications = [
    { icon: "✅", text: "Rahul S. joined your test", time: "2s ago" },
    { icon: "🐛", text: "Bug reported: Crash on login", time: "8s ago" },
    { icon: "💰", text: "₹500 reward released", time: "15s ago" },
  ];

  const testers = [
    { name: "Rahul S.", initials: "RS", color: "bg-emerald-500/20 text-emerald-400" },
    { name: "Priya P.", initials: "PP", color: "bg-blue-500/20 text-blue-400" },
    { name: "Mohamed A.", initials: "MA", color: "bg-amber-500/20 text-amber-400" },
    { name: "Chen W.", initials: "CW", color: "bg-purple-500/20 text-purple-400" },
  ];

  // Platform pill cycles
  useEffect(() => {
    const t = setInterval(() => setPlatformIdx(i => (i + 1) % platforms.length), 2000);
    return () => clearInterval(t);
  }, []);

  // Notification cycles
  useEffect(() => {
    const t = setInterval(() => setNotifIdx(i => (i + 1) % notifications.length), 3000);
    return () => clearInterval(t);
  }, []);

  // Earnings counter
  useEffect(() => {
    let v = 0;
    const target = 750;
    const step = target / 40;
    const t = setInterval(() => {
      v += step;
      if (v >= target) { setEarnings(target); clearInterval(t); }
      else setEarnings(Math.floor(v));
    }, 40);
    return () => clearInterval(t);
  }, []);

  const handleApply = () => {
    setApplied(true);
    setTimeout(() => setApplied(false), 2000);
  };

  const currentPlatform = platforms[platformIdx];

  return (
    <div className="relative w-full max-w-md mx-auto select-none" style={{ minHeight: 340 }}>
      {/* Main app card */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        whileHover={{ y: -4, boxShadow: "0 24px 60px rgba(16,185,129,0.12)" }}
        className="bg-[#111] border border-[#222] rounded-2xl p-5 shadow-2xl cursor-default"
        style={{ transition: "box-shadow 0.3s" }}
      >
        {/* App header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-lg">🤖</div>
            <div>
              <p className="text-sm font-semibold text-white font-['Poppins']">FitTrack Pro</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <motion.span
                  key={currentPlatform}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.25 }}
                  className={`text-[10px] font-medium px-1.5 py-0.5 rounded border ${platformColors[currentPlatform]}`}
                >
                  {currentPlatform}
                </motion.span>
                <span className="text-[10px] text-emerald-400 font-medium">• Active</span>
              </div>
            </div>
          </div>
          <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-1 rounded-lg font-semibold">₹500</span>
        </div>

        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs text-[#71717a] mb-1.5">
            <span>Testers recruited</span>
            <span className="text-emerald-400 font-medium">8 / 10</span>
          </div>
          <div className="h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80%" }}
              transition={{ delay: 1, duration: 1.2, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #10b981, #34d399)" }}
            />
          </div>
        </div>

        {/* Tester avatars row */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex -space-x-2">
            {testers.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.1 + i * 0.12 }}
                title={t.name}
                className={`w-7 h-7 rounded-full border-2 border-[#111] flex items-center justify-center text-[10px] font-bold ${t.color}`}
              >
                {t.initials}
              </motion.div>
            ))}
          </div>
          <span className="text-xs text-[#71717a] ml-1">+4 more active</span>
        </div>

        {/* Apply button */}
        <motion.button
          onClick={handleApply}
          whileTap={{ scale: 0.96 }}
          className={`w-full py-2 rounded-xl text-sm font-semibold transition-all duration-300 ${
            applied
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              : "bg-emerald-500 text-white hover:bg-emerald-400"
          }`}
        >
          {applied ? "Applied ✓" : "Apply to Test"}
        </motion.button>
      </motion.div>

      {/* Floating notification feed */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.5 }}
        className="absolute -left-10 top-8 w-52 bg-[#111] border border-[#222] rounded-xl p-3 shadow-xl hidden sm:block"
      >
        <p className="text-[10px] text-[#71717a] font-medium uppercase tracking-wide mb-2">Live Feed</p>
        <motion.div
          key={notifIdx}
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex items-start gap-2"
        >
          <span className="text-sm mt-0.5">{notifications[notifIdx].icon}</span>
          <div>
            <p className="text-[11px] text-white leading-tight">{notifications[notifIdx].text}</p>
            <p className="text-[10px] text-[#71717a] mt-0.5">{notifications[notifIdx].time}</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating earnings badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.7, duration: 0.4 }}
        className="absolute -right-6 bottom-8 bg-[#111] border border-emerald-500/20 rounded-xl px-3 py-2.5 shadow-lg hidden sm:flex items-center gap-2.5"
      >
        <div className="w-8 h-8 bg-emerald-500/15 rounded-lg flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
        </div>
        <div>
          <p className="text-xs font-bold text-white">₹{earnings}</p>
          <p className="text-[10px] text-[#71717a]">Earned this month</p>
        </div>
      </motion.div>

      {/* Rating badge top right */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.9, duration: 0.4 }}
        className="absolute -right-4 top-4 bg-[#111] border border-amber-500/20 rounded-xl px-2.5 py-1.5 shadow-lg hidden sm:flex items-center gap-1.5"
      >
        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
        <p className="text-xs font-semibold text-white">4.9</p>
        <p className="text-[10px] text-[#71717a]">Top Tester</p>
      </motion.div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Helmet>
        <title>TestFast — Beta Testing Platform for Indie Developers</title>
        <meta name="description" content="TestFast connects indie developers with real testers. Launch faster, get feedback earlier, and ship with confidence." />
        <meta property="og:title" content="TestFast — Beta Testing Platform for Indie Developers" />
        <meta property="og:description" content="Connect with real testers. Get feedback fast. Ship with confidence." />
      </Helmet>
      <Navbar />

      {/* Hero */}
      <section
        className="pt-32 pb-20 px-6 relative overflow-hidden"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E")`,
        }}
      >
        {/* Dot grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(circle, #333 1px, transparent 1px)",
            backgroundSize: "28px 28px",
            opacity: 0.18,
          }}
        />
        {/* Emerald radial glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 70% 50% at 75% 50%, rgba(16,185,129,0.07) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium px-3 py-1.5 rounded-full mb-6"
              >
                <Zap className="w-3 h-3" />
                Built for indie developers & testers
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight font-['Poppins'] mb-6"
              >
                Get Real Testers For Your App Before{" "}
                <span className="text-emerald-400">Play Store</span> Release
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg text-[#a1a1aa] leading-relaxed mb-8"
              >
                TestFast helps developers find active app testers and helps testers earn by testing real applications.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-wrap gap-3"
              >
                <Link href="/signup?role=developer">
                  <Button variant="primary" size="lg" className="gap-2">
                    Hire Testers <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/signup?role=tester">
                  <Button variant="outline" size="lg">
                    Become a Tester
                  </Button>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-6 mt-10 pt-8 border-t border-[#222]"
              >
                {[
                  { icon: Shield, text: "Verified testers" },
                  { icon: Clock, text: "Fast matching" },
                  { icon: Award, text: "Rated & reviewed" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2 text-sm text-[#71717a]">
                    <Icon className="w-4 h-4 text-emerald-400" />
                    {text}
                  </div>
                ))}
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <InteractiveHeroPanel />
            </motion.div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 border-t border-[#222]">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <Badge variant="default" className="mb-4">How it works</Badge>
            <h2 className="text-3xl font-bold font-['Poppins'] mb-4">Simple. Fast. Effective.</h2>
            <p className="text-[#a1a1aa] max-w-md mx-auto">Get your app tested in 3 simple steps</p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                step: "01",
                icon: Code2,
                title: "Publish Your App",
                desc: "List your app with testing requirements, reward amount, and testing duration.",
              },
              {
                step: "02",
                icon: Users,
                title: "Match with Testers",
                desc: "Active testers discover and apply to test your app. Review profiles and accept.",
              },
              {
                step: "03",
                icon: TestTube,
                title: "Get Quality Feedback",
                desc: "Testers test your app for the required period and you receive real-world insights.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <FadeIn key={item.step} delay={i * 0.1}>
                  <div className="bg-[#111] border border-[#222] rounded-xl p-6 relative">
                    <div className="text-5xl font-bold text-[#1a1a1a] font-['Poppins'] mb-4 select-none">{item.step}</div>
                    <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-emerald-400" />
                    </div>
                    <h3 className="font-semibold text-white text-lg font-['Poppins'] mb-2">{item.title}</h3>
                    <p className="text-[#a1a1aa] text-sm leading-relaxed">{item.desc}</p>

                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <Badge variant="default" className="mb-4">Features</Badge>
            <h2 className="text-3xl font-bold font-['Poppins'] mb-4">Everything you need</h2>
            <p className="text-[#a1a1aa] max-w-md mx-auto">All tools in one platform to manage your testing pipeline</p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: Users, title: "Verified Tester Pool", desc: "Access hundreds of real testers with rated profiles and device inventories." },
              { icon: BarChart2, title: "App Analytics", desc: "Track tester activity, test progress, and completion rates in real-time." },
              { icon: MessageSquare, title: "Direct Messaging", desc: "Communicate directly with testers or developers through built-in messaging." },
              { icon: Shield, title: "Secure Payments", desc: "Reward testers securely. Funds held in escrow until testing is complete." },
              { icon: Smartphone, title: "Multi-Platform", desc: "Support for Android, iOS, and Web apps. One platform for all." },
              { icon: Clock, title: "Time-bound Testing", desc: "Set custom testing durations. Perfect for Play Store requirements." },
            ].map((f, i) => {
              const Icon = f.icon;
              return (
                <FadeIn key={f.title} delay={i * 0.07}>
                  <div className="bg-[#111] border border-[#222] rounded-xl p-5 hover:border-[#2a2a2a] transition-colors">
                    <div className="w-9 h-9 bg-emerald-500/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-4.5 h-4.5 text-emerald-400" />
                    </div>
                    <h3 className="font-semibold text-white mb-2 font-['Poppins']">{f.title}</h3>
                    <p className="text-sm text-[#a1a1aa] leading-relaxed">{f.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* For Developers */}
      <section id="for-developers" className="py-20 px-6 border-t border-[#222]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <Badge variant="default" className="mb-4">For Developers</Badge>
              <h2 className="text-3xl font-bold font-['Poppins'] mb-4">Ship with confidence</h2>
              <p className="text-[#a1a1aa] mb-8 leading-relaxed">
                Satisfy Google Play Store's 12-day closed testing requirement with real, active testers. No more begging friends or family.
              </p>
              <div className="space-y-4">
                {[
                  "Publish your app in minutes",
                  "Set your own reward and testing duration",
                  "Accept/reject tester applications",
                  "Track all active testers in one dashboard",
                  "Direct messaging with testers",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[#a1a1aa]">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Link href="/signup?role=developer">
                <Button variant="primary" className="mt-8 gap-2">
                  Start Hiring Testers <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="bg-[#111] border border-[#222] rounded-2xl p-6 space-y-4">
                <h3 className="text-sm font-semibold text-[#a1a1aa] uppercase tracking-wide">Developer Dashboard</h3>
                {[
                  { label: "Active Apps", value: "3", icon: Package, color: "text-emerald-400" },
                  { label: "Total Testers", value: "24", icon: Users, color: "text-blue-400" },
                  { label: "Pending Applications", value: "7", icon: Clock, color: "text-amber-400" },
                  { label: "Total Spent", value: "₹8,400", icon: DollarSign, color: "text-emerald-400" },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div key={stat.label} className="flex items-center justify-between py-3 border-b border-[#1a1a1a] last:border-0">
                      <div className="flex items-center gap-3">
                        <Icon className={`w-4 h-4 ${stat.color}`} />
                        <span className="text-sm text-[#a1a1aa]">{stat.label}</span>
                      </div>
                      <span className="text-sm font-semibold text-white">{stat.value}</span>
                    </div>
                  );
                })}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* For Testers */}
      <section id="for-testers" className="py-20 px-6 bg-[#0d0d0d] border-t border-[#222]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <FadeIn delay={0.2} className="order-2 lg:order-1">
              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: "🤖", title: "FitTrack Pro", reward: "₹500", days: "14 days", status: "Apply" },
                  { icon: "🍎", title: "StudyMate AI", reward: "₹750", days: "21 days", status: "Apply" },
                  { icon: "🌐", title: "InvoiceZap", reward: "₹300", days: "7 days", status: "Applied" },
                  { icon: "🤖", title: "ChatBuddy", reward: "₹400", days: "10 days", status: "Apply" },
                ].map((app) => (
                  <div key={app.title} className="bg-[#111] border border-[#222] rounded-xl p-4">
                    <div className="text-2xl mb-2">{app.icon}</div>
                    <h4 className="text-xs font-semibold text-white font-['Poppins'] mb-1">{app.title}</h4>
                    <p className="text-xs text-emerald-400 font-medium mb-1">{app.reward}</p>
                    <p className="text-[10px] text-[#71717a] mb-3">{app.days}</p>
                    <div className={`text-center text-[10px] font-medium py-1.5 rounded-lg ${
                      app.status === "Applied"
                        ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                        : "bg-emerald-500 text-white"
                    }`}>
                      {app.status}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn className="order-1 lg:order-2">
              <Badge variant="default" className="mb-4">For Testers</Badge>
              <h2 className="text-3xl font-bold font-['Poppins'] mb-4">Earn by testing real apps</h2>
              <p className="text-[#a1a1aa] mb-8 leading-relaxed">
                Get paid to do what you love — finding bugs and testing new apps. Build your reputation and earn consistently.
              </p>
              <div className="space-y-4">
                {[
                  "Browse apps looking for testers",
                  "Apply with one click",
                  "Earn rewards upon acceptance",
                  "Build a rated tester profile",
                  "Work on your schedule",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3 text-sm text-[#a1a1aa]">
                    <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
              <Link href="/signup?role=tester">
                <Button variant="primary" className="mt-8 gap-2">
                  Start Earning <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 px-6 border-t border-[#222]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Active Testers", to: 2400, suffix: "+" },
              { label: "Apps Tested", to: 850, suffix: "+" },
              { label: "Avg. Match Time", to: 24, prefix: "<", suffix: "h" },
              { label: "Satisfaction Rate", to: 98, suffix: "%" },
            ].map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="bg-[#111] border border-[#222] rounded-xl p-6 text-center">
                  <p className="text-3xl font-bold text-white font-['Poppins'] mb-2">
                    <Counter to={stat.to} prefix={stat.prefix} suffix={stat.suffix} />
                  </p>
                  <p className="text-sm text-[#71717a]">{stat.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-[#0d0d0d] border-t border-[#222]">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <Badge variant="default" className="mb-4">Testimonials</Badge>
            <h2 className="text-3xl font-bold font-['Poppins']">What they're saying</h2>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Arjun Mehta",
                role: "Indie Developer",
                quote: "TestFast helped me get the 12 testers I needed for Play Store in just 2 days. The testers were active and sent real feedback. Worth every rupee.",
                rating: 5,
              },
              {
                name: "Priya Patel",
                role: "App Tester",
                quote: "I've completed 32 tests on TestFast and earned over ₹15,000. The platform is clean, payments are on time, and developers are easy to work with.",
                rating: 5,
              },
              {
                name: "Chen Wei",
                role: "Startup Founder",
                quote: "We launched on the Play Store without issues. TestFast's testers found 3 critical bugs before our public launch. Saved our reputation.",
                rating: 5,
              },
            ].map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.1}>
                <div className="bg-[#111] border border-[#222] rounded-xl p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-[#a1a1aa] text-sm leading-relaxed mb-6">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 bg-emerald-500/20 rounded-full flex items-center justify-center text-xs font-bold text-emerald-400">
                      {t.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{t.name}</p>
                      <p className="text-xs text-[#71717a]">{t.role}</p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 border-t border-[#222]">
        <div className="max-w-7xl mx-auto">
          <FadeIn className="text-center mb-12">
            <Badge variant="default" className="mb-4">Pricing</Badge>
            <h2 className="text-3xl font-bold font-['Poppins'] mb-4">Simple, transparent pricing</h2>
            <p className="text-[#a1a1aa]">Start for free. Pay only when you scale.</p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                name: "Free",
                price: "Free",
                sub: "Forever",
                features: ["Access to testers worldwide", "2 Active Apps", "Up to 15 Testers", "Basic Messaging", "14-day testing"],
                cta: "Get Started",
                popular: false,
              },
              {
                name: "Growth",
                price: "₹499",
                sub: "per month",
                features: ["10 Active Apps", "Up to 100 Testers", "60-day testing", "Premium Testers", "Testing Analytics"],
                cta: "Start Free Trial",
                popular: true,
              },
              {
                name: "Pro",
                price: "₹1,999",
                sub: "per month",
                features: ["Unlimited Apps", "Unlimited Testers", "Custom testing periods", "Advanced Testing Analytics", "Developer Support"],
                cta: "Contact Sales",
                popular: false,
              },
            ].map((plan, i) => (
              <FadeIn key={plan.name} delay={i * 0.1}>
                <div className={`bg-[#111] border rounded-xl p-6 flex flex-col relative ${
                  plan.popular ? "border-emerald-500/40" : "border-[#222]"
                }`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-emerald-500 text-white text-xs font-semibold px-3 py-1 rounded-full">Most Popular</span>
                    </div>
                  )}
                  <div className="mb-6">
                    <h3 className="font-bold text-white text-lg font-['Poppins'] mb-1">{plan.name}</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-3xl font-bold text-white font-['Poppins']">{plan.price}</span>
                      <span className="text-sm text-[#71717a]">/ {plan.sub}</span>
                    </div>
                  </div>
                  <div className="space-y-3 mb-6 flex-1">
                    {plan.features.map((f) => (
                      <div key={f} className="flex items-center gap-2 text-sm text-[#a1a1aa]">
                        <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        {f}
                      </div>
                    ))}
                  </div>
                  <Link href="/signup">
                    <Button
                      variant={plan.popular ? "primary" : "outline"}
                      className="w-full"
                    >
                      {plan.cta}
                    </Button>
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <section className="py-20 px-6 border-t border-[#222] bg-[#0d0d0d]">
        <FadeIn>
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <img src="/logo-v5.png" alt="TestFast" className="w-14 h-14 object-contain" />
            </div>
            <h2 className="text-3xl font-bold font-['Poppins'] mb-4">
              Ready to launch your app?
            </h2>
            <p className="text-[#a1a1aa] mb-8">
              Join thousands of developers and testers already using TestFast.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/signup?role=developer">
                <Button variant="primary" size="lg" className="gap-2">
                  Hire Testers <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/signup?role=tester">
                <Button variant="outline" size="lg">
                  Become a Tester
                </Button>
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#222] py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src="/logo-v5.png" alt="TestFast" className="w-6 h-6 object-contain" />
            <span className="font-bold text-sm text-white font-['Poppins']">TestFast</span>
          </div>
          <p className="text-xs text-[#71717a]">© 2026 TestFast. Built for indie developers.</p>
        </div>
      </footer>
    </div>
  );
}
