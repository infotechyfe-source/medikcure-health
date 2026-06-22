"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import {
  TrendingUp,
  CalendarDays,
} from "lucide-react";

const data = [
  { month: "Jan", appointments: 200 },
  { month: "Feb", appointments: 180 },
  { month: "Mar", appointments: 220 },
  { month: "Apr", appointments: 190 },
  { month: "May", appointments: 260 },
  { month: "Jun", appointments: 300 },
];

function CustomTooltip({
  active,
  payload,
}: any) {
  if (active && payload?.length) {
    return (
      <div className="rounded-xl border bg-background p-3 shadow-lg">
        <p className="text-sm font-medium">
          {payload[0].payload.month}
        </p>

        <p className="mt-1 text-sm text-primary">
          {payload[0].value} Appointments
        </p>
      </div>
    );
  }

  return null;
}

export default function AppointmentChart() {
  return (
    <div className="overflow-hidden rounded-3xl border bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-6 py-5">
        <div>
          <h2 className="text-xl font-semibold">
            Appointment Analytics
          </h2>

          <p className="text-sm text-muted-foreground">
            Monthly appointment performance
          </p>
        </div>

        <select className="rounded-xl border bg-background px-3 py-2 text-sm outline-none">
          <option>Monthly</option>
          <option>Yearly</option>
        </select>
      </div>

      {/* Stats */}
      <div className="grid gap-4 border-b px-6 py-5 md:grid-cols-3">
        <div>
          <p className="text-sm text-muted-foreground">
            Total Appointments
          </p>

          <h3 className="mt-1 text-3xl font-bold">
            1,350
          </h3>
        </div>

        <div>
          <p className="text-sm text-muted-foreground">
            This Month
          </p>

          <h3 className="mt-1 text-3xl font-bold">
            300
          </h3>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100 dark:bg-green-500/15">
            <TrendingUp className="h-6 w-6 text-green-600" />
          </div>

          <div>
            <p className="text-sm text-muted-foreground">
              Growth
            </p>

            <p className="font-semibold text-green-600">
              +18.4%
            </p>
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="h-[420px] p-6">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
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
              stroke="hsl(var(--border))"
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              content={<CustomTooltip />}
            />

            <Line
              type="monotone"
              dataKey="appointments"
              stroke="#2563eb"
              strokeWidth={4}
              dot={{
                r: 5,
                strokeWidth: 2,
                fill: "#2563eb",
              }}
              activeDot={{
                r: 8,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t px-6 py-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="h-4 w-4" />
          Last updated today
        </div>

        <button className="text-sm font-medium text-primary hover:underline">
          View Full Report
        </button>
      </div>
    </div>
  );
}