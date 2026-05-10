import { useRoute, useLocation } from "wouter";
import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft, Users, MousePointer, Clock, Bug, TrendingUp, CheckCircle,
  Smartphone, Monitor, Activity, BarChart2
} from "lucide-react";
import { Sidebar } from "../../components/sidebar";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";

// ── Seeded dummy data ──────────────────────────────────────────────────────────
const DAYS = ["May 1","May 2","May 3","May 4","May 5","May 6","May 7","May 8","May 9","May 10","May 11","May 12","May 13","May 14"];
const ACTIVE_TESTERS  = [4,6,5,8,11,9,13,10,14,16,12,15,17,18];
const DAILY_CLICKS    = [320,410,380,520,690,580,740,610,820,910,780,870,940,1020];
const SESSION_DIST    = [
  { label: "< 2 min",   value: 12, color: "#f59e0b" },
  { label: "2 – 5 min", value: 34, color: "#10b981" },
  { label: "5 – 10 min",value: 29, color: "#3b82f6" },
  { label: "> 10 min",  value: 25, color: "#8b5cf6" },
];
const TOP_SCREENS = [
  { name: "Home / Dashboard", pct: 92 },
  { name: "Workout Log",      pct: 74 },
  { name: "Progress Charts",  pct: 61 },
  { name: "Settings",         pct: 48 },
  { name: "Profile",          pct: 35 },
  { name: "Notifications",    pct: 22 },
];
const RECENT_SESSIONS = [
  { name: "Arjun S.",    duration: "6m 12s", clicks: 84,  device: "Android", time: "2m ago",   initials: "A" },
  { name: "Priya K.",    duration: "3m 45s", clicks: 52,  device: "iOS",     time: "11m ago",  initials: "P" },
  { name: "Rahul M.",    duration: "9m 03s", clicks: 121, device: "Android", time: "24m ago",  initials: "R" },
  { name: "Sneha T.",    duration: "2m 18s", clicks: 31,  device: "Web",     time: "38m ago",  initials: "S" },
  { name: "Vikram D.",   duration: "5m 55s", clicks: 76,  device: "Android", time: "1h ago",   initials: "V" },
];
const DEVICES = [
  { label: "Android", pct: 60, color: "#10b981" },
  { label: "iOS",     pct: 30, color: "#3b82f6" },
  { label: "Web",     pct: 10, color: "#8b5cf6" },
];

// ── SVG Line Chart ─────────────────────────────────────────────────────────────
function LineChart({ data, labels, color = "#10b981", unit = "" }: { data: number[]; labels?: string[]; color?: string; unit?: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const W = 400; const H = 80; const pad = 8;
  const min = Math.min(...data); const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((v, i) => ({
    x: pad + (i / (data.length - 1)) * (W - pad * 2),
    y: H - pad - ((v - min) / range) * (H - pad * 2),
    v,
  }));
  const pts = points.map(p => `${p.x},${p.y}`).join(" ");
  const fillPts = `${pad},${H} ` + pts + ` ${W - pad},${H}`;

  const hovPt = hovered !== null ? points[hovered] : null;
  const gradId = `grad-${color.replace("#","")}`;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-20" preserveAspectRatio="none"
      onMouseLeave={() => setHovered(null)}>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={fillPts} fill={`url(#${gradId})`} />
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />

      {/* Hover vertical line */}
      {hovPt && (
        <line x1={hovPt.x} y1={pad} x2={hovPt.x} y2={H - pad}
          stroke={color} strokeWidth="1" strokeDasharray="3,2" opacity="0.5" />
      )}

      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y}
          r={hovered === i ? 5 : 2.5}
          fill={hovered === i ? "#fff" : color}
          stroke={hovered === i ? color : "none"}
          strokeWidth="2"
          style={{ cursor: "crosshair", transition: "r 0.1s" }}
          onMouseEnter={() => setHovered(i)}
        />
      ))}

      {/* Tooltip */}
      {hovPt && hovered !== null && (() => {
        const label = labels?.[hovered] ?? `Point ${hovered + 1}`;
        const valStr = `${hovPt.v}${unit}`;
        const fullText = `${label}: ${valStr}`;
        const tw = fullText.length * 5.5 + 12;
        const th = 18;
        let tx = hovPt.x - tw / 2;
        if (tx < 2) tx = 2;
        if (tx + tw > W - 2) tx = W - tw - 2;
        const ty = hovPt.y - th - 7 < 0 ? hovPt.y + 9 : hovPt.y - th - 7;
        return (
          <g pointerEvents="none">
            <rect x={tx} y={ty} width={tw} height={th} rx="4"
              fill="#1a1a1a" stroke="#444" strokeWidth="0.8" />
            <text x={tx + tw / 2} y={ty + th / 2 + 4}
              textAnchor="middle" fontSize="8" fill="white" fontFamily="monospace">
              {fullText}
            </text>
          </g>
        );
      })()}
    </svg>
  );
}

// ── SVG Bar Chart ──────────────────────────────────────────────────────────────
function BarChart({ data, labels, color = "#10b981", unit = "" }: { data: number[]; labels?: string[]; color?: string; unit?: string }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const W = 400; const H = 80; const pad = 4; const gap = 3;
  const max = Math.max(...data);
  const bw = (W - pad * 2 - gap * (data.length - 1)) / data.length;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-20" preserveAspectRatio="none"
      onMouseLeave={() => setHovered(null)}>
      {data.map((v, i) => {
        const bh = (v / max) * (H - pad * 2);
        const x = pad + i * (bw + gap);
        const y = H - pad - bh;
        const isHov = hovered === i;
        return (
          <rect key={i} x={x} y={y} width={bw} height={bh}
            fill={color} opacity={isHov ? 1 : 0.75} rx="2"
            style={{ cursor: "crosshair", transition: "opacity 0.1s" }}
            onMouseEnter={() => setHovered(i)}
          />
        );
      })}

      {/* Tooltip */}
      {hovered !== null && (() => {
        const v = data[hovered];
        const label = labels?.[hovered] ?? `Bar ${hovered + 1}`;
        const valStr = `${v.toLocaleString()}${unit}`;
        const fullText = `${label}: ${valStr}`;
        const tw = fullText.length * 5.5 + 12;
        const th = 18;
        const bh = (v / max) * (H - pad * 2);
        const x = pad + hovered * (bw + gap);
        const barCx = x + bw / 2;
        const barTop = H - pad - bh;
        let tx = barCx - tw / 2;
        if (tx < 2) tx = 2;
        if (tx + tw > W - 2) tx = W - tw - 2;
        const ty = barTop - th - 5 < 0 ? barTop + 5 : barTop - th - 5;
        return (
          <g pointerEvents="none">
            <rect x={tx} y={ty} width={tw} height={th} rx="4"
              fill="#1a1a1a" stroke="#444" strokeWidth="0.8" />
            <text x={tx + tw / 2} y={ty + th / 2 + 4}
              textAnchor="middle" fontSize="8" fill="white" fontFamily="monospace">
              {fullText}
            </text>
          </g>
        );
      })()}
    </svg>
  );
}

// ── Donut Ring ─────────────────────────────────────────────────────────────────
function DonutRings({ devices }: { devices: typeof DEVICES }) {
  const r = 36; const cx = 50; const cy = 50;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg viewBox="0 0 100 100" className="w-24 h-24">
      {devices.map((d, i) => {
        const dash = (d.pct / 100) * circ;
        const el = (
          <circle key={i} cx={cx} cy={cy} r={r}
            fill="none" stroke={d.color} strokeWidth="14"
            strokeDasharray={`${dash} ${circ - dash}`}
            strokeDashoffset={-offset}
            transform="rotate(-90 50 50)"
            strokeLinecap="butt"
          />
        );
        offset += dash;
        return el;
      })}
      <text x="50" y="53" textAnchor="middle" fontSize="13" fontWeight="bold" fill="white">18</text>
      <text x="50" y="62" textAnchor="middle" fontSize="5.5" fill="#71717a">testers</text>
    </svg>
  );
}

// ── Main Page ──────────────────────────────────────────────────────────────────
export default function AppAnalytics() {
  const [, setLocation] = useLocation();

  const stats = [
    { label: "Active Testers Today", value: "18",    icon: Users,         delta: "+3 from yesterday",  positive: true  },
    { label: "Total Sessions",       value: "342",   icon: Activity,      delta: "+28 this week",      positive: true  },
    { label: "Avg. Session Duration",value: "4m 32s",icon: Clock,         delta: "-12s from last week",positive: false },
    { label: "Total In-App Clicks",  value: "5,840", icon: MousePointer,  delta: "+620 this week",     positive: true  },
    { label: "Bug Reports",          value: "7",     icon: Bug,           delta: "2 new today",        positive: false },
    { label: "Completion Rate",      value: "74%",   icon: CheckCircle,   delta: "+4% this week",      positive: true  },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      <Sidebar role="developer" />
      <main className="md:pl-60 min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">

          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
            <button
              onClick={() => setLocation("/developer/apps")}
              className="flex items-center gap-2 text-[#71717a] hover:text-white transition-colors text-sm w-fit"
            >
              <ArrowLeft className="w-4 h-4" /> Back to Apps
            </button>
            <div className="sm:ml-auto flex items-center gap-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-[#1a1a1a] rounded-lg flex items-center justify-center text-base">🏃</div>
                <div>
                  <h1 className="text-lg font-bold text-white font-['Poppins'] leading-tight">FitTrack Pro</h1>
                  <p className="text-xs text-[#71717a]">Android · Testing in progress</p>
                </div>
              </div>
              <Badge variant="success">Active</Badge>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mb-6">
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="bg-[#111] border border-[#222] rounded-xl p-4 sm:p-5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] sm:text-xs text-[#71717a] font-medium uppercase tracking-wide mb-1.5 leading-tight">{s.label}</p>
                      <p className="text-xl sm:text-2xl font-bold text-white font-['Poppins']">{s.value}</p>
                      <p className={`text-[10px] sm:text-xs mt-1 ${s.positive ? "text-emerald-400" : "text-amber-400"}`}>{s.delta}</p>
                    </div>
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mb-4">

            {/* Daily Active Testers */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
              className="bg-[#111] border border-[#222] rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-white font-['Poppins']">Daily Active Testers</h3>
                  <p className="text-xs text-[#71717a]">Last 14 days</p>
                </div>
                <span className="text-emerald-400 text-xs font-semibold bg-emerald-500/10 px-2 py-0.5 rounded-md">+22%</span>
              </div>
              <LineChart data={ACTIVE_TESTERS} labels={DAYS} color="#10b981" unit=" testers" />
              <div className="flex justify-between mt-2">
                {DAYS.filter((_, i) => i % 2 === 0).map(d => (
                  <span key={d} className="text-[9px] text-[#444]">{d.split(" ")[1]}</span>
                ))}
              </div>
            </motion.div>

            {/* Daily In-App Clicks */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
              className="bg-[#111] border border-[#222] rounded-xl p-5"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold text-white font-['Poppins']">Daily In-App Clicks</h3>
                  <p className="text-xs text-[#71717a]">Last 14 days</p>
                </div>
                <span className="text-blue-400 text-xs font-semibold bg-blue-500/10 px-2 py-0.5 rounded-md">+18%</span>
              </div>
              <BarChart data={DAILY_CLICKS} labels={DAYS} color="#3b82f6" unit=" clicks" />
              <div className="flex justify-between mt-2">
                {DAYS.filter((_, i) => i % 2 === 0).map(d => (
                  <span key={d} className="text-[9px] text-[#444]">{d.split(" ")[1]}</span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bottom Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">

            {/* Session Duration */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="bg-[#111] border border-[#222] rounded-xl p-5"
            >
              <h3 className="text-sm font-semibold text-white font-['Poppins'] mb-1">Session Duration</h3>
              <p className="text-xs text-[#71717a] mb-4">Distribution across testers</p>
              <div className="space-y-3">
                {SESSION_DIST.map((s) => (
                  <div key={s.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#a1a1aa]">{s.label}</span>
                      <span className="text-white font-medium">{s.value}%</span>
                    </div>
                    <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${s.value}%` }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="h-full rounded-full"
                        style={{ backgroundColor: s.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top Screens */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
              className="bg-[#111] border border-[#222] rounded-xl p-5"
            >
              <h3 className="text-sm font-semibold text-white font-['Poppins'] mb-1">Top Screens Visited</h3>
              <p className="text-xs text-[#71717a] mb-4">% of sessions that visited</p>
              <div className="space-y-2.5">
                {TOP_SCREENS.map((s, i) => (
                  <div key={s.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-[#a1a1aa] truncate pr-2">{s.name}</span>
                      <span className="text-white font-medium flex-shrink-0">{s.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-[#1a1a1a] rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${s.pct}%` }}
                        transition={{ duration: 0.8, delay: 0.45 + i * 0.05 }}
                        className="h-full rounded-full bg-emerald-500"
                        style={{ opacity: 1 - i * 0.12 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Device Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="bg-[#111] border border-[#222] rounded-xl p-5"
            >
              <h3 className="text-sm font-semibold text-white font-['Poppins'] mb-1">Device Breakdown</h3>
              <p className="text-xs text-[#71717a] mb-4">Platforms used by testers</p>
              <div className="flex items-center gap-6">
                <DonutRings devices={DEVICES} />
                <div className="space-y-3 flex-1">
                  {DEVICES.map((d) => (
                    <div key={d.label} className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
                      <span className="text-xs text-[#a1a1aa] flex-1">{d.label}</span>
                      <span className="text-xs font-semibold text-white">{d.pct}%</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-[#1a1a1a] grid grid-cols-3 gap-2 text-center">
                {DEVICES.map(d => (
                  <div key={d.label}>
                    <p className="text-base font-bold text-white">{Math.round(18 * d.pct / 100)}</p>
                    <p className="text-[10px] text-[#71717a]">{d.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Recent Tester Sessions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
            className="bg-[#111] border border-[#222] rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-sm font-semibold text-white font-['Poppins']">Recent Tester Sessions</h3>
                <p className="text-xs text-[#71717a]">Latest activity from your testers</p>
              </div>
              <Badge variant="success">Live</Badge>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px]">
                <thead>
                  <tr className="border-b border-[#1a1a1a]">
                    {["Tester","Duration","Clicks","Device","Time"].map(h => (
                      <th key={h} className="text-left text-[11px] font-medium text-[#71717a] uppercase tracking-wide pb-2 pr-4">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#1a1a1a]">
                  {RECENT_SESSIONS.map((s, i) => (
                    <motion.tr
                      key={s.name}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.5 + i * 0.06 }}
                    >
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 bg-emerald-500/20 rounded-full flex items-center justify-center text-xs font-bold text-emerald-400 flex-shrink-0">
                            {s.initials}
                          </div>
                          <span className="text-sm text-white font-medium">{s.name}</span>
                        </div>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="text-sm text-[#a1a1aa] flex items-center gap-1">
                          <Clock className="w-3 h-3" />{s.duration}
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <span className="text-sm text-[#a1a1aa] flex items-center gap-1">
                          <MousePointer className="w-3 h-3" />{s.clicks}
                        </span>
                      </td>
                      <td className="py-3 pr-4">
                        <Badge variant={s.device === "Android" ? "success" : s.device === "iOS" ? "info" : "default"}>
                          {s.device}
                        </Badge>
                      </td>
                      <td className="py-3">
                        <span className="text-xs text-[#555]">{s.time}</span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
