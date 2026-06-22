import { Card, CardContent } from "../../components/ui/card";
import {
  Calendar,
  Users,
  HeartPulse,
  Activity, 
  TrendingUp,
} from "lucide-react";

const stats = [
  {
    title: "Total Appointments",
    value: "24",
    change: "+12%",
    icon: Calendar,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Online Consultations",
    value: "36",
    change: "+18%",
    icon: Users,
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "Blood Pressure",
    value: "89",
    change: "+5%",
    icon: HeartPulse,
    color: "from-red-500 to-pink-500",
  },
  {
    title: "Heart Rate",
    value: "87",
    change: "+8%",
    icon: Activity,
    color: "from-emerald-500 to-green-500",
  },
];

export default function DashboardStats() {
  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <Card
          key={item.title}
          className="group relative overflow-hidden border-0 bg-white dark:bg-zinc-900 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div
            className={`absolute top-0 left-0 h-1 w-full bg-linear-to-r ${item.color}`}
          />

          <CardContent className="p-2">
            <div className="flex items-start justify-between">
              {/* Content */}
              <div>
                <p className="text-sm text-muted-foreground font-medium">
                  {item.title}
                </p>

                <h2 className="mt-2 text-3xl font-bold tracking-tight">
                  {item.value}
                </h2>

                <div className="mt-3 flex items-center gap-1 text-sm text-emerald-600 dark:text-emerald-400">
                  <TrendingUp className="h-4 w-4" />
                  {item.change} this month
                </div>
              </div>

              {/* Icon */}
              <div
                className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-r ${item.color} shadow-lg`}
              >
                <item.icon className="h-7 w-7 text-white" />
              </div>
            </div>

            {/* Background Glow */}
            <div
              className={`absolute -right-6 -bottom-6 h-24 w-24 rounded-full bg-linear-to-r ${item.color} opacity-10 blur-2xl`}
            />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}