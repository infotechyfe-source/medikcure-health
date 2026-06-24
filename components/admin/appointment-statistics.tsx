"use client";

import { useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
import {
  CalendarCheck2,
  CalendarX2,
  CalendarClock,
  CircleCheckBig,
} from "lucide-react";

const monthlyData = [
  { month: "Jan", total: 210 },
  { month: "Feb", total: 260 },
  { month: "Mar", total: 340 },
  { month: "Apr", total: 280 },
  { month: "May", total: 440 },
  { month: "Jun", total: 380 },
  { month: "Jul", total: 470 },
  { month: "Aug", total: 520 },
];

const yearlyData = [
  { month: "2021", total: 2400 },
  { month: "2022", total: 3200 },
  { month: "2023", total: 3900 },
  { month: "2024", total: 4700 },
  { month: "2025", total: 5600 },
  { month: "2026", total: 6200 },
];

export default function AppointmentStatistics() {
  const [view, setView] = useState("Monthly");

  const data =
    view === "Monthly" ? monthlyData : yearlyData;

  const stats = [
    {
      title: "Total",
      value: "6,314",
      icon: CalendarCheck2,
      color: "bg-indigo-100 text-indigo-600",
    },
    {
      title: "Cancelled",
      value: "456",
      icon: CalendarX2,
      color: "bg-red-100 text-red-600",
    },
    {
      title: "Rescheduled",
      value: "745",
      icon: CalendarClock,
      color: "bg-amber-100 text-amber-600",
    },
    {
      title: "Completed",
      value: "4,578",
      icon: CircleCheckBig,
      color: "bg-emerald-100 text-emerald-600",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="flex items-center justify-between border-b px-6 py-5">

        <div>

          <h2 className="text-lg font-semibold text-slate-800">
            Appointment Statistics
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            Overview of hospital appointments
          </p>

        </div>

        <select
          value={view}
          onChange={(e) => setView(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option>Monthly</option>
          <option>Yearly</option>
        </select>

      </div>

      {/* Statistics */}

      <div className="grid grid-cols-2 gap-4 p-6 xl:grid-cols-4">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:shadow-sm"
            >
              <div className="flex items-center justify-between">

                <div>

                  <p className="text-xs font-medium text-slate-500">
                    {item.title}
                  </p>

                  <h3 className="mt-2 text-2xl font-bold text-slate-800">
                    {item.value}
                  </h3>

                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon size={20} />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Chart */}

      <div className="h-[320px] px-6 pb-6">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >

            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke="#e5e7eb"
            />

            <XAxis
              dataKey="month"
              tick={{
                fontSize: 12,
                fill: "#64748b",
              }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{
                fontSize: 12,
                fill: "#64748b",
              }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              cursor={{
                fill: "#f8fafc",
              }}
            />

            <Bar
              dataKey="total"
              fill="#4f46e5"
              radius={[8, 8, 0, 0]}
              barSize={32}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}