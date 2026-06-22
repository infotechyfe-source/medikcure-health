"use client";

import {
  CalendarDays,
  Video,
  CalendarX,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

const stats = [
  {
    title: "Total Appointments",
    value: "658",
    growth: "+9.5%",
    positive: true,
    icon: CalendarDays,
    iconBg: "bg-blue-100 dark:bg-blue-500/15",
    iconColor: "text-blue-600",
  },
  {
    title: "Online Consultations",
    value: "125",
    growth: "-1.5%",
    positive: false,
    icon: Video,
    iconBg: "bg-violet-100 dark:bg-violet-500/15",
    iconColor: "text-violet-600",
  },
  {
    title: "Cancelled Appointments",
    value: "35",
    growth: "+4.5%",
    positive: true,
    icon: CalendarX,
    iconBg: "bg-red-100 dark:bg-red-500/15",
    iconColor: "text-red-600",
  },
];

export default function DoctorStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {stats.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.title}
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              bg-card
              p-6
              shadow-sm
              transition-all
              duration-300
              hover:-translate-y-1
              hover:shadow-lg
            "
          >
            {/* Top Row */}
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  {item.title}
                </p>

                <h2 className="mt-3 text-4xl font-bold tracking-tight">
                  {item.value}
                </h2>
              </div>

              <div
                className={`
                  flex
                  h-14
                  w-14
                  items-center
                  justify-center
                  rounded-2xl
                  ${item.iconBg}
                `}
              >
                <Icon
                  className={`h-7 w-7 ${item.iconColor}`}
                />
              </div>
            </div>

            {/* Bottom Row */}
            <div className="mt-6 flex items-center justify-between">
              <div
                className={`
                  inline-flex
                  items-center
                  gap-1
                  rounded-full
                  px-2.5
                  py-1
                  text-xs
                  font-semibold
                  ${
                    item.positive
                      ? "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400"
                      : "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400"
                  }
                `}
              >
                {item.positive ? (
                  <TrendingUp className="h-3.5 w-3.5" />
                ) : (
                  <TrendingDown className="h-3.5 w-3.5" />
                )}

                {item.growth}
              </div>

              <span className="text-xs text-muted-foreground">
                vs last month
              </span>
            </div>

            {/* Decorative Gradient */}
            <div
              className="
                absolute
                -right-10
                -top-10
                h-32
                w-32
                rounded-full
                bg-primary/5
                blur-3xl
              "
            />
          </div>
        );
      })}
    </div>
  );
}