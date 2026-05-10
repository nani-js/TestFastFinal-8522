import { motion } from "framer-motion";
import { Star, Smartphone, CheckCircle } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { getInitials } from "../lib/utils";

interface TesterCardProps {
  tester: {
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
  };
  onHire?: (tester: any) => void;
  onMessage?: (tester: any) => void;
}

export function TesterCard({ tester, onHire, onMessage }: TesterCardProps) {
  const skills: string[] = (() => {
    try { return JSON.parse(tester.skills ?? "[]"); } catch { return []; }
  })();
  const devices: string[] = (() => {
    try { return JSON.parse(tester.devices ?? "[]"); } catch { return []; }
  })();

  const expColor = {
    beginner: "info",
    intermediate: "warning",
    expert: "success",
  } as const;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, borderColor: "#2a2a2a" }}
      transition={{ duration: 0.2 }}
      className="bg-[#111] border border-[#222] rounded-xl p-5 flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex items-center justify-center text-sm font-bold text-emerald-400 flex-shrink-0">
            {getInitials(tester.name ?? "?")}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-white text-sm font-['Poppins']">{tester.name}</h3>
              {tester.isPremium && (
                <span className="text-[10px] bg-amber-500/15 text-amber-400 border border-amber-500/20 px-1.5 py-0.5 rounded font-medium">PRO</span>
              )}
            </div>
            <div className="flex items-center gap-1 mt-0.5">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="text-xs text-[#a1a1aa]">{(tester.rating ?? 0).toFixed(1)}</span>
              <span className="text-[#2a2a2a] text-xs">·</span>
              <span className="text-xs text-[#71717a]">{tester.completedTests ?? 0} tests</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {tester.twitterHandle && (
            <a
              href={`https://x.com/${tester.twitterHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="w-7 h-7 flex items-center justify-center rounded-md bg-[#1a1a1a] hover:bg-[#222] transition-colors text-[#71717a] hover:text-white"
              title={`@${tester.twitterHandle} on X`}
            >
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.747l7.73-8.835L1.254 2.25H8.08l4.259 5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          )}
          <Badge variant={expColor[tester.experience as keyof typeof expColor] ?? "default"} className="capitalize">
            {tester.experience}
          </Badge>
        </div>
      </div>

      {/* Bio */}
      {tester.bio && (
        <p className="text-sm text-[#a1a1aa] line-clamp-2 leading-relaxed">{tester.bio}</p>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="default" className="text-xs">{skill}</Badge>
          ))}
        </div>
      )}

      {/* Devices */}
      {devices.length > 0 && (
        <div className="flex items-center gap-2 text-xs text-[#71717a]">
          <Smartphone className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{devices.slice(0, 2).join(", ")}</span>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 pt-1">
        {onMessage && (
          <Button variant="outline" size="sm" className="flex-1" onClick={() => onMessage(tester)}>
            Message
          </Button>
        )}
        {onHire && (
          <Button variant="primary" size="sm" className="flex-1" onClick={() => onHire(tester)}>
            Hire
          </Button>
        )}
      </div>
    </motion.div>
  );
}
