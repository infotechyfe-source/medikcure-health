"use client";

import {
  UserCog,
  Users,
  CalendarDays,
  Building2,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Doctors",
    value: 24,
    growth: "+4%",
    subtitle: "Last 30 Days",
    icon: UserCog,
    bg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  {
    title: "Patients",
    value: 1284,
    growth: "+12%",
    subtitle: "Last 30 Days",
    icon: Users,
    bg: "bg-emerald-100",
    iconColor: "text-emerald-600",
  },
  {
    title: "Appointments",
    value: 86,
    growth: "+8%",
    subtitle: "Today",
    icon: CalendarDays,
    bg: "bg-violet-100",
    iconColor: "text-violet-600",
  },
  {
    title: "Departments",
    value: 12,
    growth: "+2",
    subtitle: "Active",
    icon: Building2,
    bg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
];

export default function AdminStats() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>

                <h2 className="mt-2 text-4xl font-bold text-slate-900">
                  {item.value.toLocaleString()}
                </h2>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg}`}
              >
                <Icon
                  size={28}
                  className={item.iconColor}
                />
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between">
              <div className="flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1">
                <TrendingUp
                  size={14}
                  className="text-emerald-600"
                />

                <span className="text-sm font-semibold text-emerald-600">
                  {item.growth}
                </span>
              </div>

              <span className="text-xs text-slate-500">
                {item.subtitle}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}