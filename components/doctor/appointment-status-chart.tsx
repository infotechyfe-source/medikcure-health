"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Completed",
    value: 260,
    color: "#22c55e",
  },
  {
    name: "Pending",
    value: 21,
    color: "#eab308",
  },
  {
    name: "Cancelled",
    value: 50,
    color: "#ef4444",
  },
];

const total = data.reduce(
  (acc, item) => acc + item.value,
  0
);

export default function AppointmentStatusChart() {
  return (
    <div className="rounded-3xl border bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b p-5">
        <div>
          <h2 className="font-semibold text-lg">
            Appointment Status
          </h2>

          <p className="mt-1 text-xs text-muted-foreground">
            Appointment distribution overview
          </p>
        </div>

        <select className="h-9 rounded-xl border bg-background px-3 text-sm">
          <option>Monthly</option>
          <option>Weekly</option>
          <option>Yearly</option>
        </select>
      </div>

      {/* Chart */}
      <div className="p-5">
        <div className="relative h-[240px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={75}
                outerRadius={100}
                paddingAngle={3}
                strokeWidth={0}
              >
                {data.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={entry.color}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          {/* Center Content */}
          <div
            className="
              absolute inset-0
              flex flex-col
              items-center justify-center
            "
          >
            <h3 className="text-3xl font-bold">
              {total}
            </h3>

            <p className="text-xs text-muted-foreground">
              Total
            </p>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-4 space-y-3">
          {data.map((item) => {
            const percentage = Math.round(
              (item.value / total) * 100
            );

            return (
              <div
                key={item.name}
                className="
                  flex items-center
                  justify-between
                  rounded-xl
                  border
                  px-4 py-3
                "
              >
                <div className="flex items-center gap-3">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{
                      backgroundColor:
                        item.color,
                    }}
                  />

                  <span className="font-medium">
                    {item.name}
                  </span>
                </div>

                <div className="text-right">
                  <p className="font-semibold">
                    {item.value}
                  </p>

                  <p className="text-xs text-muted-foreground">
                    {percentage}%
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}