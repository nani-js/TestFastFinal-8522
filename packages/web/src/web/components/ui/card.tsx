import { cn } from "../../lib/utils";
import { motion } from "framer-motion";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover, onClick }: CardProps) {
  if (hover) {
    return (
      <motion.div
        whileHover={{ scale: 1.01, borderColor: "#2a2a2a" }}
        transition={{ duration: 0.15 }}
        onClick={onClick}
        className={cn(
          "bg-[#111] border border-[#222] rounded-xl p-6 cursor-pointer",
          className
        )}
      >
        {children}
      </motion.div>
    );
  }
  return (
    <div
      onClick={onClick}
      className={cn("bg-[#111] border border-[#222] rounded-xl p-6", className)}
    >
      {children}
    </div>
  );
}
