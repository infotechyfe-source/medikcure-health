import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

import { Avatar, AvatarFallback }
from "@/components/ui/avatar";

const doctors = [
  {
    name: "Dr. Mick Thompson",
    specialization: "Cardiologist",
    bookings: 20
  },
  {
    name: "Dr. Sarah Johnson",
    specialization: "Orthopedic Surgeon",
    bookings: 15
  },
  {
    name: "Dr. Emily Carter",
    specialization: "Pediatrician",
    bookings: 12
  }
];

export default function DoctorsList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Doctors</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        {doctors.map((doctor) => (
          <div
            key={doctor.name}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarFallback>
                  DR
                </AvatarFallback>
              </Avatar>

              <div>
                <p className="font-medium">
                  {doctor.name}
                </p>

                <p className="text-sm text-muted-foreground">
                  {doctor.specialization}
                </p>
              </div>
            </div>

            <span
              className="rounded-full border px-3 py-1 text-xs"
            >
              {doctor.bookings} Bookings
            </span>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}