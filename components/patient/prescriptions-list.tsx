import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

import {
  Eye,
  Download
} from "lucide-react";

const prescriptions = [
  {
    title: "Cardiology Prescription",
    date: "20 Apr 2025"
  },
  {
    title: "Dentist Prescription",
    date: "25 Mar 2025"
  }
];

export default function PrescriptionsList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>
          Prescriptions
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {prescriptions.map((item) => (
          <div
            key={item.title}
            className="flex justify-between items-center"
          >
            <div>
              <p className="font-medium">
                {item.title}
              </p>

              <p className="text-sm text-muted-foreground">
                {item.date}
              </p>
            </div>

            <div className="flex gap-2">
              <Eye
                className="h-4 w-4 cursor-pointer"
              />

              <Download
                className="h-4 w-4 cursor-pointer"
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}