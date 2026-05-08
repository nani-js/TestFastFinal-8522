import { useRef, useEffect, useState } from "react";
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

// SVG Hero illustration
function HeroIllustration() {
  return (
    <div className="relative w-full max-w-lg mx-auto">
      {/* Main card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="bg-[#111] border border-[#222] rounded-2xl p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center text-sm">🤖</div>
            <div>
              <p className="text-sm font-semibold text-white font-['Poppins']">FitTrack Pro</p>
              <p className="text-xs text-[#71717a]">Android • Active</p>
            </div>
          </div>
          <span className="text-xs bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-1 rounded-md font-medium">₹500</span>
        </div>
        {/* Progress */}
        <div className="mb-3">
          <div className="flex justify-between text-xs text-[#71717a] mb-1.5">
            <span>Testers recruited</span>
            <span className="text-emerald-400">8/10</span>
          </div>
          <div className="h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "80%" }}
              transition={{ delay: 1, duration: 1, ease: "easeOut" }}
              className="h-full bg-emerald-500 rounded-full"
            />
          </div>
        </div>
        {/* Tester list */}
        <div className="space-y-2">
          {["Rahul S.", "Priya P.", "Mohamed A."].map((name, i) => (
            <motion.div
              key={name}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2 + i * 0.15 }}
              className="flex items-center gap-2 text-xs text-[#a1a1aa]"
            >
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
              {name}
              <span className="ml-auto text-emerald-400">Active</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Floating badge 1 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.5, duration: 0.4 }}
        className="absolute -left-8 top-12 bg-[#111] border border-[#222] rounded-xl px-3 py-2 shadow-lg hidden sm:flex items-center gap-2"
      >
        <div className="w-6 h-6 bg-amber-500/20 rounded-full flex items-center justify-center">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
        </div>
        <div>
          <p className="text-xs font-semibold text-white">4.9 Rating</p>
          <p className="text-[10px] text-[#71717a]">Top Tester</p>
        </div>
      </motion.div>

      {/* Floating badge 2 */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.7, duration: 0.4 }}
        className="absolute -right-6 bottom-12 bg-[#111] border border-[#222] rounded-xl px-3 py-2 shadow-lg hidden sm:flex items-center gap-2"
      >
        <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center">
          <DollarSign className="w-3 h-3 text-emerald-400" />
        </div>
        <div>
          <p className="text-xs font-semibold text-white">₹750 earned</p>
          <p className="text-[10px] text-[#71717a]">This month</p>
        </div>
      </motion.div>
    </div>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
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
              <HeroIllustration />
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
                    {i < 2 && (
                      <ChevronRight className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 text-[#333] hidden md:block" />
                    )}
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
                name: "Starter",
                price: "Free",
                sub: "Forever",
                features: ["1 active app", "Up to 5 testers", "Basic messaging", "7-day testing"],
                cta: "Get Started",
                popular: false,
              },
              {
                name: "Growth",
                price: "₹999",
                sub: "per month",
                features: ["5 active apps", "Up to 50 testers", "Full messaging", "30-day testing", "Priority matching", "Analytics"],
                cta: "Start Free Trial",
                popular: true,
              },
              {
                name: "Pro",
                price: "₹2,499",
                sub: "per month",
                features: ["Unlimited apps", "Unlimited testers", "Priority support", "Custom testing periods", "Advanced analytics", "API access"],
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
            <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Zap className="w-7 h-7 text-emerald-400" />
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
            <div className="w-6 h-6 bg-emerald-500 rounded-md flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" fill="white" />
            </div>
            <span className="font-bold text-sm text-white font-['Poppins']">TestFast</span>
          </div>
          <p className="text-xs text-[#71717a]">© 2025 TestFast. Built for indie developers.</p>
          <div className="flex gap-6 text-xs text-[#71717a]">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
