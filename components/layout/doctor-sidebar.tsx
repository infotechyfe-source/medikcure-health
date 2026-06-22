"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import { useSidebar } from "@/components/doctor/sidebar-context";
import {LayoutDashboard,Calendar,Clock,FileText,Users,Star,CalendarOff,Settings,ChevronRight,PanelLeftClose,PanelLeftOpen,} from "lucide-react";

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
  const { collapsed, setCollapsed } =
  useSidebar();

  return (
    <>
      {/* Top Navbar */}
      <div className="fixed top-0 left-0 right-0 h-16 z-50 border-b bg-card">
        <Navbar />
      </div>

      {/* Sidebar */}
      <aside
        className={`
          fixed
          top-16
          left-0
          z-40
          h-[calc(100vh-4rem)]
          border-r
          bg-card
          transition-all
          duration-300
          ease-in-out
          ${
            collapsed
              ? "w-[80px]"
              : "w-64"
          }
        `}
      >
        {/* Header */}
        <div
          className={`flex items-center border-b px-4 py-4 ${
            collapsed ? "justify-center" : "justify-between"
          }`}
        >
          {!collapsed && (
            <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Main Menu
            </span>
          )}

          <button
            onClick={() =>
              setCollapsed(!collapsed)
            }
            className="
              flex
              h-9
              w-9
              items-center
              justify-center
              rounded-lg
              border
              hover:bg-accent
            "
          >
            {collapsed ? (
              <PanelLeftOpen size={18} />
            ) : (
              <PanelLeftClose size={18} />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-2 p-3">
          {menus.map((item) => {
            const Icon = item.icon;

            const isActive =
              pathname === item.href ||
              pathname.startsWith(
                `${item.href}/`
              );

            return (
              <Link
                key={item.href}
                href={item.href}
                title={collapsed ? item.label : ""}
                className={`
                  group
                  flex
                  items-center
                  rounded-xl
                  transition-all
                  duration-200
                  ${
                    collapsed
                      ? "justify-center px-0 py-3"
                      : "justify-between px-4 py-3"
                  }
                  ${
                    isActive
                      ? "bg-indigo-100 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400"
                      : "text-muted-foreground hover:bg-accent hover:text-foreground"
                  }
                `}
              >
                <div
                  className={`flex items-center ${
                    collapsed
                      ? ""
                      : "gap-3"
                  }`}
                >
                  <Icon size={20} />

                  {!collapsed && (
                    <span className="font-medium">
                      {item.label}
                    </span>
                  )}
                </div>

                {!collapsed &&
                  item.label ===
                    "Settings" && (
                    <ChevronRight
                      size={16}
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