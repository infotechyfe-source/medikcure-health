import { Card, CardContent } from "@/components/ui/card";
import {
  Calendar,
  Users,
  HeartPulse,
  Activity
} from "lucide-react";

const stats = [
  {
    title: "Total Appointments",
    value: "24",
    icon: Calendar
  },
  {
    title: "Online Consultations",
    value: "36",
    icon: Users
  },
  {
    title: "Blood Pressure",
    value: "89",
    icon: HeartPulse
  },
  {
    title: "Heart Rate",
    value: "87",
    icon: Activity
  }
];

export default function DashboardStats() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <Card key={item.title}>
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-muted-foreground">
                {item.title}
              </p>

              <h2 className="text-3xl font-bold">
                {item.value}
              </h2>
            </div>

            <item.icon
              className="h-10 w-10 text-blue-600"
            />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}