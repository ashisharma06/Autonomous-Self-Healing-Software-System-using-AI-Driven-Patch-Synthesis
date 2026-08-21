"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bug,
  Sparkles,
  ShieldCheck,
  GitPullRequest,
  Settings,
  Cpu,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const mainNavItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Faults", href: "/faults", icon: Bug },
  { label: "Patches", href: "/patches", icon: Sparkles },
  { label: "Trust Engine", href: "/trust-engine", icon: ShieldCheck },
  { label: "Pull Requests", href: "/pull-requests", icon: GitPullRequest },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    // Hide sidebar on small screens, show on large (responsive)
    <aside className="hidden lg:flex w-64 bg-white border-r border-slate-200 flex-col justify-between h-screen shrink-0 sticky top-0">
      {/* Branding */}
      <div>
        <div className="p-5 border-b border-slate-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-indigo-600 flex items-center justify-center text-white shadow-sm">
            <Cpu className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-semibold text-slate-900 text-sm leading-tight">
              Self-Healing AI
            </h1>
            <p className="text-xs text-slate-500 font-normal">
              Autonomous Software Repair
            </p>
          </div>
        </div>

        {/* Main Navigation */}
        <nav className="p-3 space-y-1">
          <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Navigation
          </div>
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href ||
              (item.href !== "/dashboard" && pathname.startsWith(item.href));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                  isActive
                    ? "bg-indigo-50 text-indigo-700 font-semibold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
                )}
              >
                <Icon
                  className={cn(
                    "w-4 h-4 shrink-0",
                    isActive ? "text-indigo-600" : "text-slate-400"
                  )}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom Settings */}
      <div className="p-3 border-t border-slate-100">
        <Link
          href="/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
            pathname.startsWith("/settings")
              ? "bg-indigo-50 text-indigo-700 font-semibold"
              : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
          )}
        >
          <Settings
            className={cn(
              "w-4 h-4 shrink-0",
              pathname.startsWith("/settings")
                ? "text-indigo-600"
                : "text-slate-400"
            )}
          />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
