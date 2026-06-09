"use client";

import {
  BarChart,
  Bar,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", total: 2100 },
  { month: "Feb", total: 2600 },
  { month: "Mar", total: 3400 },
  { month: "Apr", total: 2800 },
  { month: "May", total: 4400 },
  { month: "Jun", total: 3800 },
];

export default function AppointmentStatistics() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Appointment Statistics
        </h2>

        <select className="rounded-lg border px-4 py-2">
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </div>

      <div className="mb-6 grid grid-cols-4 gap-4">
        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p>All</p>
          <h3 className="text-3xl font-bold">
            6314
          </h3>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p>Cancelled</p>
          <h3 className="text-3xl font-bold">
            456
          </h3>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p>Reschedule</p>
          <h3 className="text-3xl font-bold">
            745
          </h3>
        </div>

        <div className="rounded-xl bg-slate-50 p-4 text-center">
          <p>Completed</p>
          <h3 className="text-3xl font-bold">
            4578
          </h3>
        </div>
      </div>

      <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#4f46e5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}