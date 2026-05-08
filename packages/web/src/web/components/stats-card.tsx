import { motion } from "framer-motion";
import { cn } from "../lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  delta?: string;
  positive?: boolean;
  className?: string;
}

export function StatsCard({ label, value, icon: Icon, delta, positive, className }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn("bg-[#111] border border-[#222] rounded-xl p-5", className)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs text-[#71717a] font-medium uppercase tracking-wide mb-2">{label}</p>
          <p className="text-2xl font-bold text-white font-['Poppins']">{value}</p>
          {delta && (
            <p className={`text-xs mt-1.5 ${positive ? "text-emerald-400" : "text-red-400"}`}>
              {positive ? "+" : ""}{delta}
            </p>
          )}
        </div>
        <div className="w-10 h-10 bg-emerald-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-emerald-400" />
        </div>
      </div>
    </motion.div>
  );
}
