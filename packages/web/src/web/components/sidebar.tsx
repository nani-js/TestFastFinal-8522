import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "wouter";
import {
  Zap, LayoutDashboard, Package, Users, MessageSquare, Settings, LogOut,
  Search, FileText, Menu, X, ChevronRight
} from "lucide-react";
import { authClient } from "../lib/auth";
import { getInitials } from "../lib/utils";

interface SidebarProps {
  role: "developer" | "tester";
}

export function Sidebar({ role }: SidebarProps) {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { data: session } = authClient.useSession();

  const developerLinks = [
    { href: "/dashboard/developer", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/developer/apps", label: "Your Apps", icon: Package },
    { href: "/dashboard/developer/testers", label: "Explore Testers", icon: Users },
    { href: "/dashboard/developer/messages", label: "Messages", icon: MessageSquare },
    { href: "/dashboard/developer/settings", label: "Settings", icon: Settings },
  ];

  const testerLinks = [
    { href: "/dashboard/tester", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/tester/explore", label: "Explore Apps", icon: Search },
    { href: "/dashboard/tester/applications", label: "Applications", icon: FileText },
    { href: "/dashboard/tester/messages", label: "Messages", icon: MessageSquare },
    { href: "/dashboard/tester/settings", label: "Settings", icon: Settings },
  ];

  const links = role === "developer" ? developerLinks : testerLinks;

  const handleLogout = async () => {
    await authClient.signOut();
    window.location.href = "/";
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <Link href="/">
        <div className="flex items-center gap-2.5 px-4 py-5 border-b border-[#222] cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-7 h-7 bg-emerald-500 rounded-lg flex items-center justify-center flex-shrink-0">
            <Zap className="w-3.5 h-3.5 text-white" fill="white" />
          </div>
          <span className="font-bold text-white font-['Poppins']">TestFast</span>
        </div>
      </Link>

      {/* Nav links */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location === link.href || (link.href !== "/dashboard/developer" && link.href !== "/dashboard/tester" && location.startsWith(link.href));
          return (
            <Link key={link.href} href={link.href}>
              <motion.div
                whileHover={{ x: 2 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm cursor-pointer transition-colors ${
                  isActive
                    ? "bg-emerald-500/10 text-emerald-400 font-medium"
                    : "text-[#a1a1aa] hover:text-white hover:bg-[#1a1a1a]"
                }`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                {link.label}
                {isActive && <ChevronRight className="w-3 h-3 ml-auto" />}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div className="border-t border-[#222] p-3 space-y-1">
        {session?.user && (
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center text-xs font-semibold text-emerald-400 flex-shrink-0">
              {getInitials(session.user.name ?? "U")}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{session.user.name}</p>
              <p className="text-xs text-[#71717a] truncate capitalize">{role}</p>
            </div>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-[#a1a1aa] hover:text-red-400 hover:bg-red-500/5 w-full transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4 flex-shrink-0" />
          Logout
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex flex-col w-60 bg-[#0a0a0a] border-r border-[#222] fixed left-0 top-0 bottom-0 z-40">
        <SidebarContent />
      </aside>

      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-[#111] border border-[#222] rounded-lg text-white"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 md:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ type: "tween", duration: 0.25 }}
              className="fixed left-0 top-0 bottom-0 w-60 bg-[#0a0a0a] border-r border-[#222] z-50 md:hidden"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-1.5 text-[#71717a] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
