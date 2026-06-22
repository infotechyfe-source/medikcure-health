import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  CalendarDays,
  HeartPulse,
  Activity,
  Stethoscope,
  Pill,
} from "lucide-react";

const activities = [
  {
    title: "Appointment with Primary Care",
    time: "2 Hours Ago",
    icon: Stethoscope,
    color:
      "bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400",
  },
  {
    title: "Blood Pressure Check",
    time: "5 Hours Ago",
    icon: HeartPulse,
    color:
      "bg-red-100 text-red-600 dark:bg-red-950 dark:text-red-400",
  },
  {
    title: "Physical Therapy Session",
    time: "Yesterday",
    icon: Activity,
    color:
      "bg-green-100 text-green-600 dark:bg-green-950 dark:text-green-400",
  },
  {
    title: "Medication Updated",
    time: "2 Days Ago",
    icon: Pill,
    color:
      "bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-400",
  },
  {
    title: "Diet Consultation",
    time: "3 Days Ago",
    icon: CalendarDays,
    color:
      "bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400",
  },
];

export default function RecentActivity() {
  return (
    <Card className="border shadow-sm">
      <CardHeader className="border-b pb-4">
        <CardTitle className="text-xl font-semibold">
          Recent Activity
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <div className="max-h-[360px] overflow-y-auto">
          {activities.map((activity, index) => (
            <div
              key={activity.title}
              className="group relative flex gap-4 px-6 py-5 hover:bg-muted/30 transition-colors"
            >
              {/* Timeline */}
              {index !== activities.length - 1 && (
                <div className="absolute left-[39px] top-14 h-full w-px bg-border" />
              )}

              {/* Icon */}
              <div
                className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${activity.color}`}
              >
                <activity.icon className="h-5 w-5" />
              </div>

              {/* Content */}
              <div className="flex-1">
                <h4 className="text-sm font-medium leading-none">
                  {activity.title}
                </h4>

                <p className="mt-2 text-xs text-muted-foreground">
                  {activity.time}
                </p>
              </div>

              {/* Status Dot */}
              <div className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}