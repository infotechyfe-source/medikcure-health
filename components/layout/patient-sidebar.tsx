"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/components/Navbar"; 
import {
  LayoutDashboard,
  Calendar,
  Stethoscope,
  FileText,
  Receipt,
  Settings,
  ChevronRight
} from "lucide-react";

const menu = [
  { title: "Dashboard", href: "/patient/dashboard", icon: LayoutDashboard },
  { title: "Appointments", href: "/patient/appointments", icon: Calendar },
  { title: "Doctors", href: "/patient/doctors", icon: Stethoscope },
  { title: "Prescriptions", href: "/patient/prescriptions", icon: FileText },
  { title: "Invoice", href: "/patient/invoices", icon: Receipt },
  { title: "Settings", href: "/patient/settings", icon: Settings },
];

export default function PatientSidebar() {
  const pathname = usePathname();

  return (
    <>
      {/* Master Navbar pinned full-width at the absolute top */}
      <div className="fixed top-0 left-0 right-0 h-16 z-50 bg-card border-b border-border">
        <Navbar />
      </div>

      {/* Sidebar pinned perfectly to the left edge beneath the top navbar */}
      <aside className="w-64 border-r border-border bg-card flex flex-col h-[calc(100vh-4rem)] fixed top-16 left-0 z-40">
        <div className="px-6 pt-6 pb-2">
          <span className="text-[11px] font-bold tracking-wider text-muted-foreground uppercase opacity-75">
            Main Menu
          </span>
        </div>

        <nav className="flex-1 px-4 py-2 space-y-1.5 overflow-y-auto">
          {menu.map((item) => {
            const Icon = item.icon;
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
                    className={isActive ? "text-indigo-600 dark:text-indigo-400" : "text-muted-foreground/80 group-hover:text-foreground"} 
                  />
                  <span>{item.title}</span>
                </div>

                {item.title === "Settings" && (
                  <ChevronRight 
                    size={14} 
                    className={isActive ? "text-indigo-600 dark:text-indigo-400 translate-x-0.5" : "text-muted-foreground/40 group-hover:text-foreground group-hover:translate-x-0.5"} 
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