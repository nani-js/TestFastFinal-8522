import { motion } from "framer-motion";
import { Clock, DollarSign, Users, ExternalLink } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { getInitials, getPlatformIcon } from "../lib/utils";

interface AppCardProps {
  app: {
    id: string;
    title: string;
    description: string;
    platform: string;
    reward: number;
    testersRequired: number;
    testingDays: number;
    apkLink?: string | null;
    developerName?: string | null;
    developerImage?: string | null;
    developerId?: string;
  };
  onApply?: (app: any) => void;
  applied?: boolean;
  applicationStatus?: "pending" | "accepted" | "rejected";
}

export function AppCard({ app, onApply, applied, applicationStatus }: AppCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2, borderColor: "#2a2a2a" }}
      transition={{ duration: 0.2 }}
      className="bg-[#111] border border-[#222] rounded-xl p-5 flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#1a1a1a] rounded-lg flex items-center justify-center text-xl">
            {getPlatformIcon(app.platform)}
          </div>
          <div>
            <h3 className="font-semibold text-white text-sm font-['Poppins']">{app.title}</h3>
            <p className="text-xs text-[#71717a] capitalize">{app.platform}</p>
          </div>
        </div>
        {app.reward === 0 ? (
          <Badge variant="default">Free</Badge>
        ) : (
          <Badge variant="success">${app.reward}</Badge>
        )}
      </div>

      {/* Description */}
      <p className="text-sm text-[#a1a1aa] line-clamp-2 leading-relaxed">{app.description}</p>

      {/* Meta */}
      <div className="flex items-center gap-4 text-xs text-[#71717a]">
        <span className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {app.testingDays} days
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5" />
          {app.testersRequired} testers
        </span>
        {app.apkLink && (
          <a
            href={app.apkLink}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors ml-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            Link
          </a>
        )}
      </div>

      {/* Developer */}
      {app.developerName && (
        <div className="flex items-center gap-2 pt-1 border-t border-[#1a1a1a]">
          <div className="w-6 h-6 bg-emerald-500/20 rounded-full flex items-center justify-center text-[10px] font-semibold text-emerald-400">
            {getInitials(app.developerName)}
          </div>
          <span className="text-xs text-[#71717a]">{app.developerName}</span>
        </div>
      )}

      {/* CTA */}
      {onApply && (
        <div>
          {applied ? (
            <div className="flex items-center justify-center py-2">
              {applicationStatus === "accepted" ? (
                <Badge variant="success" className="text-sm px-4 py-1.5">Accepted ✓</Badge>
              ) : applicationStatus === "rejected" ? (
                <Badge variant="danger" className="text-sm px-4 py-1.5">Rejected</Badge>
              ) : (
                <Badge variant="warning" className="text-sm px-4 py-1.5">Applied — Pending</Badge>
              )}
            </div>
          ) : (
            <Button variant="primary" className="w-full" onClick={() => onApply(app)}>
              Apply to Test
            </Button>
          )}
        </div>
      )}
    </motion.div>
  );
}
