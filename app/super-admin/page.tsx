"use client";

import Link from "next/link";
import {
  Building2,
  Users,
  UserCog,
  Stethoscope,
  Activity,
  Plus,
  ArrowRight,
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Hospitals",
    value: 12,
    icon: Building2,
    color: "bg-blue-500",
    href: "/super-admin/hospitals",
  },
  {
    title: "Hospital Admins",
    value: 18,
    icon: UserCog,
    color: "bg-indigo-500",
    href: "/super-admin/hospital-admins",
  },
  {
    title: "Doctors",
    value: 145,
    icon: Stethoscope,
    color: "bg-emerald-500",
    href: "/super-admin/doctors",
  },
  {
    title: "Patients",
    value: 2458,
    icon: Users,
    color: "bg-orange-500",
    href: "/super-admin/patients",
  },
];

const recentHospitals = [
  {
    name: "City Care Hospital",
    admin: "Rahul Sharma",
    doctors: 24,
    status: "Active",
  },
  {
    name: "Apollo Medical",
    admin: "Neha Singh",
    doctors: 36,
    status: "Active",
  },
  {
    name: "Max Health",
    admin: "Amit Verma",
    doctors: 18,
    status: "Pending",
  },
  {
    name: "Fortis Hospital",
    admin: "Sandeep Kumar",
    doctors: 42,
    status: "Active",
  },
];

export default function SuperAdminDashboard() {
  return (
    <div className="space-y-8">

      {/* Header */}
      <div className="flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-bold text-foreground">
            Super Admin Dashboard
          </h1>

          <p className="text-muted-foreground mt-1">
            Welcome back! Here's what's happening across your hospitals.
          </p>
        </div>

        <Link
          href="/super-admin/hospitals/create"
          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white font-semibold hover:bg-indigo-700 transition"
        >
          <Plus size={18} />
          Add Hospital
        </Link>

      </div>

      {/* Statistics */}

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((item) => {

          const Icon = item.icon;

          return (
            <Link
              key={item.title}
              href={item.href}
              className="rounded-2xl border bg-card p-6 hover:shadow-lg transition"
            >
              <div className="flex justify-between">

                <div>

                  <p className="text-sm text-muted-foreground">
                    {item.title}
                  </p>

                  <h2 className="mt-3 text-4xl font-bold">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`h-14 w-14 rounded-xl ${item.color} flex items-center justify-center text-white`}
                >
                  <Icon size={28} />
                </div>

              </div>

              <div className="mt-6 flex items-center gap-2 text-sm text-emerald-600 font-medium">

                <TrendingUp size={16} />

                +12% this month

              </div>

            </Link>
          );
        })}
      </div>

      {/* Middle Grid */}

      <div className="grid gap-6 lg:grid-cols-3">

        {/* Recent Hospitals */}

        <div className="lg:col-span-2 rounded-2xl border bg-card">

          <div className="flex items-center justify-between p-6 border-b">

            <h2 className="text-lg font-semibold">
              Recent Hospitals
            </h2>

            <Link
              href="/super-admin/hospitals"
              className="text-indigo-600 text-sm font-semibold flex items-center gap-1"
            >
              View All
              <ArrowRight size={15} />
            </Link>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="border-b text-left">

                  <th className="px-6 py-4 text-sm">
                    Hospital
                  </th>

                  <th className="px-6 py-4 text-sm">
                    Admin
                  </th>

                  <th className="px-6 py-4 text-sm">
                    Doctors
                  </th>

                  <th className="px-6 py-4 text-sm">
                    Status
                  </th>

                </tr>

              </thead>

              <tbody>

                {recentHospitals.map((hospital) => (

                  <tr
                    key={hospital.name}
                    className="border-b hover:bg-muted/40"
                  >
                    <td className="px-6 py-4 font-medium">
                      {hospital.name}
                    </td>

                    <td className="px-6 py-4">
                      {hospital.admin}
                    </td>

                    <td className="px-6 py-4">
                      {hospital.doctors}
                    </td>

                    <td className="px-6 py-4">

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          hospital.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {hospital.status}
                      </span>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

        {/* Quick Actions */}

        <div className="rounded-2xl border bg-card p-6">

          <h2 className="text-lg font-semibold mb-6">
            Quick Actions
          </h2>

          <div className="space-y-4">

            <Link
              href="/super-admin/hospitals/create"
              className="flex items-center justify-between rounded-xl border p-4 hover:bg-muted transition"
            >
              <div className="flex items-center gap-3">

                <Building2 className="text-indigo-600" />

                <span>Create Hospital</span>

              </div>

              <ArrowRight size={18} />

            </Link>

            <Link
              href="/super-admin/hospital-admins/create"
              className="flex items-center justify-between rounded-xl border p-4 hover:bg-muted transition"
            >
              <div className="flex items-center gap-3">

                <UserCog className="text-blue-600" />

                <span>Create Hospital Admin</span>

              </div>

              <ArrowRight size={18} />

            </Link>

            <Link
              href="/super-admin/reports"
              className="flex items-center justify-between rounded-xl border p-4 hover:bg-muted transition"
            >
              <div className="flex items-center gap-3">

                <Activity className="text-green-600" />

                <span>View Reports</span>

              </div>

              <ArrowRight size={18} />

            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}