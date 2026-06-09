import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

const activities = [
  "Appointment with Primary Care",
  "Blood Pressure Check",
  "Physical Therapy Session",
  "Diet Consultation"
];

export default function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Recent Activity
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {activities.map((activity) => (
          <div key={activity}>
            <p>{activity}</p>

            <p className="text-sm text-muted-foreground">
              24 Apr 2025
            </p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}