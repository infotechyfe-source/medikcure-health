"use client";

import {
  Users,
  Video,
  CalendarClock,
  ClipboardList,
  Stethoscope,
  RefreshCcw,
  TrendingUp,
  TrendingDown,
} from "lucide-react";

const stats = [
  {
    title: "Total Patients",
    value: "658",
    growth: "+31%",
    positive: true,
    icon: Users,
    color: "bg-indigo-500",
  },
  {
    title: "Video Consultations",
    value: "256",
    growth: "-21%",
    positive: false,
    icon: Video,
    color: "bg-cyan-500",
  },
  {
    title: "Rescheduled",
    value: "141",
    growth: "+64%",
    positive: true,
    icon: CalendarClock,
    color: "bg-green-500",
  },
  {
    title: "Pre Visits",
    value: "524",
    growth: "+38%",
    positive: true,
    icon: ClipboardList,
    color: "bg-rose-500",
  },
  {
    title: "Walk-ins",
    value: "21",
    growth: "+95%",
    positive: true,
    icon: Stethoscope,
    color: "bg-blue-500",
  },
  {
    title: "Follow Ups",
    value: "451",
    growth: "+76%",
    positive: true,
    icon: RefreshCcw,
    color: "bg-emerald-500",
  },
];

export default function MiniStats() {
  return (
    <div
      className="
        grid
        gap-5
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        2xl:grid-cols-3
      "
    >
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
              hover:shadow-xl
            "
          >
            {/* Glow */}
            <div
              className="
                absolute
                right-0
                top-0
                h-24
                w-24
                rounded-full
                bg-primary/5
                blur-3xl
              "
            />

            <div className="flex items-center gap-5">
              {/* Icon */}
              <div
                className={`
                  flex
                  h-16
                  w-16
                  shrink-0
                  items-center
                  justify-center
                  rounded-2xl
                  text-white
                  shadow-lg
                  ${item.color}
                `}
              >
                <Icon className="h-8 w-8" />
              </div>

              {/* Content */}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {item.title}
                </p>

                <h3 className="mt-1 text-4xl font-bold tracking-tight">
                  {item.value}
                </h3>

                <div className="mt-3 flex items-center gap-2">
                  <span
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
                      <TrendingUp className="h-3 w-3" />
                    ) : (
                      <TrendingDown className="h-3 w-3" />
                    )}

                    {item.growth}
                  </span>

                  <span className="text-xs text-muted-foreground">
                    vs last month
                  </span>
                </div>
              </div>
            </div>

            {/* Progress */}
            <div className="mt-5">
              <div className="h-2 overflow-hidden rounded-full bg-muted">
                <div
                  className={`h-full rounded-full ${item.color}`}
                  style={{
                    width: `${Math.min(
                      Number(item.growth.replace(/[^\d]/g, "")),
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}