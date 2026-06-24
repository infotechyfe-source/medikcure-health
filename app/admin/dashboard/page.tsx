"use client";

import { useEffect, useState } from "react";
import AdminStats from "@/components/admin/admin-stats";
import AppointmentStatistics from "@/components/admin/appointment-statistics";
import AppointmentCalendar from "@/components/admin/appointment-calendar";
import { CalendarDays, Plus, Building2 } from "lucide-react";

type AdminUser = {
  fullName: string;
  hospital?: {
    name: string;
  };
};

export default function AdminDashboardPage() {
  const [admin, setAdmin] = useState<AdminUser | null>(null);

  useEffect(() => {
    const stored =
      localStorage.getItem("user") ||
      sessionStorage.getItem("user");

    if (!stored) return;

    const user = JSON.parse(stored);

    setAdmin(user);
  }, []);

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-500 p-8 text-white shadow-lg">

        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

          <div>

            <div className="flex items-center gap-2 mb-3">

              <Building2 size={22} />

              <span className="text-indigo-100 text-sm font-medium">
                {admin?.hospital?.name || "Hospital"}
              </span>

            </div>

            <h1 className="text-4xl font-bold">
              Welcome,
              <span className="ml-2">
                {admin?.fullName || "Administrator"}
              </span>
            </h1>

            <p className="mt-3 text-indigo-100">
              Manage doctors, patients, appointments and hospital operations
              from one place.
            </p>

          </div>

          <div className="flex gap-3">

            <button className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-indigo-600 shadow hover:bg-indigo-50">

              <Plus size={18} />

              New Appointment

            </button>

            <button className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-3 font-semibold backdrop-blur hover:bg-white/20">

              <CalendarDays size={18} />

              Schedule

            </button>

          </div>

        </div>

      </div>

      {/* Statistics */}

      <AdminStats />

      {/* Analytics */}

      <div className="grid gap-6 xl:grid-cols-3">

        <div className="xl:col-span-2">

          <AppointmentStatistics />

        </div>

        <div>

          <AppointmentCalendar />

        </div>

      </div>

    </div>
  );
}