"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  CartesianGrid,
  Tooltip,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { ChevronDown } from "lucide-react";

const data = [
  {
    department: "Cardiology",
    current: 58,
    previous: 38,
  },
  {
    department: "Urology",
    current: 64,
    previous: 80,
  },
  {
    department: "Pediatrics",
    current: 72,
    previous: 20,
  },
  {
    department: "Gynecology",
    current: 78,
    previous: 20,
  },
  {
    department: "Psychiatrist",
    current: 70,
    previous: 66,
  },
  {
    department: "General",
    current: 36,
    previous: 20,
  },
];

export default function ConsultationChart() {
  return (
    <Card className="border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <CardTitle className="text-xl font-semibold">
          Consultation By Department
        </CardTitle>

        <button className="flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm">
          Monthly
          <ChevronDown className="h-4 w-4" />
        </button>
      </CardHeader>

      <CardContent className="h-[350px] pt-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{
              top: 10,
              right: 20,
              left: 20,
              bottom: 10,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              horizontal={false}
            />

            <XAxis
              type="number"
              domain={[0, 100]}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              type="category"
              dataKey="department"
              tickLine={false}
              axisLine={false}
              width={90}
            />

            <Tooltip />

            {/* Purple Bar */}
            <Bar
              dataKey="current"
              radius={[0, 4, 4, 0]}
              fill="#4F46E5"
              barSize={12}
            />

            {/* Teal Bar */}
            <Bar
              dataKey="previous"
              radius={[0, 4, 4, 0]}
              fill="#14B8A6"
              barSize={12}
            />
          </BarChart>
        </ResponsiveContainer>

        {/* Legend */}
        <div className="mt-4 flex items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-indigo-600" />
            <span className="text-sm text-muted-foreground">
              Current Month
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-teal-500" />
            <span className="text-sm text-muted-foreground">
              Previous Month
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}