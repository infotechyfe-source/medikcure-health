"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import { useEffect, useState } from "react";

import {
  LayoutDashboard,
  Users,
  UserCog,
  CalendarDays,
  Receipt,
  Pill,
  FlaskConical,
  Building2,
  BriefcaseMedical,
  BarChart3,
  Settings,
  ChevronRight,
  Building,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    href: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Doctors",
    href: "/admin/doctors",
    icon: UserCog,
  },
  {
    title: "Patients",
    href: "/admin/patients",
    icon: Users,
  },
  {
    title: "Appointments",
    href: "/admin/appointments",
    icon: CalendarDays,
  },
  {
    title: "Billing",
    href: "/admin/billing",
    icon: Receipt,
  },
  {
    title: "Pharmacy",
    href: "/admin/pharmacy",
    icon: Pill,
  },
  {
    title: "Laboratory",
    href: "/admin/laboratory",
    icon: FlaskConical,
  },
  {
    title: "Departments",
    href: "/admin/departments",
    icon: Building2,
  },
  {
    title: "Staff",
    href: "/admin/staff",
    icon: BriefcaseMedical,
  },
  {
    title: "Reports",
    href: "/admin/reports",
    icon: BarChart3,
  },
  {
    title: "Settings",
    href: "/admin/settings",
    icon: Settings,
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const [admin, setAdmin] = useState<any>(null);

  useEffect(() => {
  const stored =
    localStorage.getItem("user") ||
    sessionStorage.getItem("user");

  if (!stored) return;

  const user = JSON.parse(stored);

  fetch("/api/admin/profile", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      userId: user.id,
    }),
  })
    .then((res) => res.json())
    .then((data) => {
      if (data.success) {
        setAdmin(data.admin);
      }
    });
}, []);
  return (
    <>
      {/* Top Navbar */}
      <div className="fixed top-0 left-0 right-0 h-16 z-50 bg-card border-b border-border">
        <Navbar />
      </div>

      {/* Sidebar */}
      <aside className="fixed left-0 top-16 z-40 flex h-[calc(100vh-4rem)] w-72 flex-col border-r border-border bg-card">

        {/* Hospital Card */}

        <div className="border-b border-border p-5">

          <div className="rounded-2xl border border-indigo-100 bg-linear-to-br from-indigo-50 to-white p-4 shadow-sm">

  <div className="flex items-center gap-3">

    {admin?.hospital?.logo ? (
      <img
        src={admin.hospital.logo}
        alt={admin.hospital.name}
        className="h-12 w-12 rounded-xl object-cover"
      />
    ) : (
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 text-white">
        <Building size={22} />
      </div>
    )}

    <div>

      <h3 className="text-sm font-bold text-slate-900">
        {admin?.hospital?.name || "Loading..."}
      </h3>

      <p className="text-xs text-slate-500">
        {admin?.fullName || ""}
      </p>

    </div>

  </div>

</div>

        </div>

        {/* Menu */}

        <div className="px-6 pt-5 pb-2">

          <span className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground opacity-75">

            Main Menu

          </span>

        </div>

        <nav className="flex-1 space-y-1.5 overflow-y-auto px-4 py-2">

          {menu.map((item) => {

            const Icon = item.icon;

            const active =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);

            return (

              <Link
                key={item.href}
                href={item.href}
                className={`group flex items-center justify-between rounded-xl px-4 py-3 text-[14px] font-semibold tracking-wide transition-all duration-150 ${active
                    ? "border border-indigo-100/30 bg-indigo-50 text-indigo-600 shadow-sm"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
                  }`}
              >

                <div className="flex items-center gap-3.5">

                  <Icon
                    size={18}
                    className={
                      active
                        ? "text-indigo-600"
                        : "text-muted-foreground/70 group-hover:text-foreground"
                    }
                  />

                  <span>{item.title}</span>

                </div>

                {item.title === "Settings" && (
                  <ChevronRight
                    size={15}
                    className={
                      active
                        ? "translate-x-1 text-indigo-600"
                        : "text-muted-foreground/40 group-hover:translate-x-1"
                    }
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