"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
} from "lucide-react";

const menuItems = [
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

  return (
    <aside className="w-72 border-r bg-white">
      {/* Logo */}
      <div className="border-b p-6">
        <h1 className="text-2xl font-bold text-blue-600">
          MediKureHealth
        </h1>

        <p className="text-sm text-gray-500">
          Admin Portal
        </p>
      </div>

      {/* Admin Info */}
      <div className="border-b p-4">
        <div className="rounded-xl bg-slate-100 p-4">
          <h3 className="font-semibold">
            City Hospital
          </h3>

          <p className="text-sm text-gray-500">
            Administrator
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="p-4">
        <p className="mb-4 text-xs font-semibold uppercase text-gray-400">
          Main Menu
        </p>

        <div className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;

            const active =
              pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  active
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-slate-100"
                }`}
              >
                <Icon size={18} />

                <span>{item.title}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </aside>
  );
}