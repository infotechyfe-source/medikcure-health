"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", appointments: 200 },
  { month: "Feb", appointments: 180 },
  { month: "Mar", appointments: 220 },
  { month: "Apr", appointments: 190 },
  { month: "May", appointments: 260 },
  { month: "Jun", appointments: 300 },
];

export default function AppointmentChart() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-bold">
          Appointments
        </h2>

        <select className="rounded border px-3 py-2">
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </div>

      <div className="h-[350px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />
            <YAxis />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="appointments"
              stroke="#2563eb"
              strokeWidth={3}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}