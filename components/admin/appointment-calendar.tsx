"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  CircleCheckBig,
  CircleX,
} from "lucide-react";

export default function AppointmentCalendar() {
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const stats = [
    {
      title: "Today's",
      value: 28,
      icon: CalendarDays,
      bg: "bg-indigo-100",
      color: "text-indigo-600",
    },
    {
      title: "Completed",
      value: 19,
      icon: CircleCheckBig,
      bg: "bg-emerald-100",
      color: "text-emerald-600",
    },
    {
      title: "Pending",
      value: 7,
      icon: Clock3,
      bg: "bg-amber-100",
      color: "text-amber-600",
    },
    {
      title: "Cancelled",
      value: 2,
      icon: CircleX,
      bg: "bg-red-100",
      color: "text-red-600",
    },
  ];

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">

      {/* Header */}

      <div className="flex items-center justify-between border-b px-6 py-5">

        <div>

          <h2 className="text-lg font-semibold text-slate-800">
            Appointment Overview
          </h2>

          <p className="mt-1 text-xs text-slate-500">
            View appointments by date
          </p>

        </div>

        <select className="rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-indigo-500">
          <option>All Types</option>
          <option>General</option>
          <option>Dental</option>
          <option>Cardiology</option>
        </select>

      </div>

      {/* Calendar */}

      <div className="px-6 pt-5">

        <label className="mb-2 block text-xs font-semibold text-slate-500">
          Select Date
        </label>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
        />

      </div>

      {/* Stats */}

      <div className="grid grid-cols-2 gap-4 p-6">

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

                  <h3 className="mt-2 text-2xl font-bold text-slate-900">
                    {item.value}
                  </h3>

                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg}`}
                >
                  <Icon
                    size={20}
                    className={item.color}
                  />
                </div>

              </div>
            </div>
          );
        })}

      </div>

      {/* Footer */}

      <div className="border-t px-6 py-4">

        <div className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-500 p-5 text-white">

          <p className="text-sm font-medium opacity-90">
            Upcoming Appointment
          </p>

          <h3 className="mt-2 text-lg font-semibold">
            Dr. John Smith
          </h3>

          <p className="mt-1 text-sm opacity-90">
            Cardiology • 10:30 AM
          </p>

        </div>

      </div>

    </div>
  );
}