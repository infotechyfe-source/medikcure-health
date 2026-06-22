import Image from "next/image";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const doctors = [
  {
    name: "Dr. Mick Thompson",
    specialization: "Cardiologist",
    bookings: 20,
    avatar: "https://i.pravatar.cc/150?img=12",
  },
  {
    name: "Dr. Sarah Johnson",
    specialization: "Orthopedic Surgeon",
    bookings: 15,
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    name: "Dr. Emily Carter",
    specialization: "Pediatrician",
    bookings: 12,
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  {
    name: "Dr. David Lee",
    specialization: "Gynecologist",
    bookings: 8,
    avatar: "https://i.pravatar.cc/150?img=15",
  },
  {
    name: "Dr. Anna Kim",
    specialization: "Psychiatrist",
    bookings: 6,
    avatar: "https://i.pravatar.cc/150?img=24",
  },
];

export default function DoctorsList() {
  return (
    <Card className="border shadow-sm">
      <CardHeader className="border-b ">
        <CardTitle className="text-xl font-semibold">
          My Doctors
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <div className="max-h-90 overflow-y-auto">
          {doctors.map((doctor, index) => (
            <div
              key={doctor.name}
              className={`flex items-center justify-between px-6  transition-colors hover:bg-muted/30 ${
                index !== doctors.length - 1
                  ? "border-b"
                  : ""
              }`}
            >
              {/* Doctor Info */}
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border">
                  <Image
                    src={doctor.avatar}
                    alt={doctor.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h4 className="font-medium text-sm">
                    {doctor.name}
                  </h4>

                  <p className="text-xs text-muted-foreground">
                    {doctor.specialization}
                  </p>
                </div>
              </div>

              {/* Booking Badge */}
              <span className="rounded-md border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-600 dark:border-red-900 dark:bg-red-950 dark:text-red-400">
                {doctor.bookings
                  .toString()
                  .padStart(2, "0")}{" "}
                Bookings
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}