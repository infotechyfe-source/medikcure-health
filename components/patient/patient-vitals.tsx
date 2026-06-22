"use client";

import {
  Weight,
  Ruler,
  Activity,
  HeartPulse,
  Thermometer,
  Droplets,
  TrendingUp,
} from "lucide-react";

const vitals = [
  {
    label: "Weight",
    value: "100 Kg",
    change: "+2%",
    icon: Weight,
    iconBg: "bg-blue-100 dark:bg-blue-950",
    iconColor: "text-blue-600 dark:text-blue-400",
  },
  {
    label: "Height",
    value: "154 Cm",
    change: "0%",
    icon: Ruler,
    iconBg: "bg-violet-100 dark:bg-violet-950",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    label: "BMI",
    value: "19.2",
    change: "-1%",
    icon: Activity,
    iconBg: "bg-emerald-100 dark:bg-emerald-950",
    iconColor: "text-emerald-600 dark:text-emerald-400",
  },
  {
    label: "Pulse",
    value: "97 bpm",
    change: "+4%",
    icon: HeartPulse,
    iconBg: "bg-red-100 dark:bg-red-950",
    iconColor: "text-red-600 dark:text-red-400",
  },
  {
    label: "SPO2",
    value: "98%",
    change: "+1%",
    icon: Droplets,
    iconBg: "bg-cyan-100 dark:bg-cyan-950",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    label: "Temperature",
    value: "101°F",
    change: "+3%",
    icon: Thermometer,
    iconBg: "bg-amber-100 dark:bg-amber-950",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
];

export default function PatientVitals() {
  return (
    <div className="rounded-xl border bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-6 py-5">
        <div>
          <h3 className="text-lg font-semibold">
            Patient Vitals
          </h3>

          <p className="text-sm text-muted-foreground">
            Latest health measurements
          </p>
        </div>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700 dark:bg-emerald-950 dark:text-emerald-400">
          Updated Today
        </span>
      </div>

      {/* Vitals Grid */}
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
  {vitals.map((item) => (
    <div
      key={item.label}
      className="flex items-center gap-3 rounded-lg border p-4"
    >
      <div
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${item.iconBg}`}
      >
        <item.icon
          className={`h-4 w-4 ${item.iconColor}`}
        />
      </div>

      <div className="flex-1">
        <p className="text-xs text-muted-foreground">
          {item.label}
        </p>

        <h4 className="font-semibold">
          {item.value}
        </h4>
      </div>

      <span className="text-xs font-medium text-emerald-600">
        {item.change}
      </span>
    </div>
  ))}
</div>
    </div>
  );
}