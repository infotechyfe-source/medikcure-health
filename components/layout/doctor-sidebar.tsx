"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar"; // Imports your existing master logo navbar cleanly
import {
  LayoutDashboard,
  Calendar,
  Clock,
  FileText,
  Users,
  Star,
  CalendarOff,
  Settings,
  ChevronRight
} from "lucide-react";

const menus = [
  {
    label: "Dashboard",
    href: "/doctor/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Appointments",
    href: "/doctor/appointments",
    icon: Calendar,
  },
  {
    label: "My Schedule",
    href: "/doctor/schedule",
    icon: Clock,
  },
  {
    label: "Prescriptions",
    href: "/doctor/prescriptions",
    icon: FileText,
  },
  {
    label: "Patients",
    href: "/doctor/patients",
    icon: Users,
  },
  {
    label: "Reviews",
    href: "/doctor/reviews",
    icon: Star,
  },
  {
    label: "Leave Requests",
    href: "/doctor/leave",
    icon: CalendarOff,
  },
  {
    label: "Settings",
    href: "/doctor/settings",
    icon: Settings,
  },
];

export default function DoctorSidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* 1. MASTER APP BANNER WRAPPER:
        Mounts your existing Navbar right at the absolute top of the screen.
        Forces logo and action controls full-width.
      */}
      <div className="fixed top-0 left-0 right-0 h-16 z-50 bg-card border-b border-border">
        <Navbar />
      </div>

      {/* 2. SIDEBAR SIDE-NAV PANEL:
        Positioned fixed exactly below the 4rem (h-16) top navbar.
        Matches visual padding rules across dashboards.
      */}
      <aside className="w-64 border-r border-border bg-card flex flex-col h-[calc(100vh-4rem)] fixed top-16 left-0 z-40">
        
        {/* Subtitle menu label matching reference screenshots */}
        <div className="px-6 pt-6 pb-2">
          <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase opacity-75">
            Main Menu
          </span>
        </div>

        {/* Dynamic Nav Links Stack Container */}
        <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto">
          {menus.map((item) => {
            const Icon = item.icon;
            // Matches exact route highlights even if sub-routes are opened
            const isActive = pathname === item.href || pathname?.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between rounded-xl px-4 py-3 text-[14px] font-semibold tracking-wide transition-all duration-150 ${
                  isActive
                    ? "bg-indigo-50/80 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400 border border-indigo-100/20 shadow-2xs"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                }`}
              >
                <div className="flex items-center gap-3.5">
                  <Icon 
                    size={18} 
                    className={`transition-colors duration-150 ${
                      isActive 
                        ? "text-indigo-600 dark:text-indigo-400" 
                        : "text-muted-foreground/80 group-hover:text-foreground"
                    }`} 
                  />
                  <span>{item.label}</span>
                </div>

                {/* Inline structural chevron indicator added specifically to Settings block */}
                {item.label === "Settings" && (
                  <ChevronRight 
                    size={14} 
                    className={`transition-transform duration-150 ${
                      isActive 
                        ? "text-indigo-600 dark:text-indigo-400 translate-x-0.5" 
                        : "text-muted-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5"
                    }`} 
                  />
                )}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}