"use client";

import Image from "next/image";
import {
  CalendarDays,
  Clock3,
  Video,
  Stethoscope,
  ChevronRight,
} from "lucide-react";

const appointments = [
  {
    id: "#AP455698",
    name: "Andrew Billard",
    department: "Cardiology",
    type: "Online Consultation",
    time: "06:30 PM",
    avatar: "/avatars/patient-1.jpg",
    online: true,
  },
  {
    id: "#AP455699",
    name: "Emma Watson",
    department: "Neurology",
    type: "Physical Visit",
    time: "08:00 PM",
    avatar: "/avatars/patient-2.jpg",
    online: false,
  },
];

export default function UpcomingAppointments() {
  return (
    <div className="rounded-3xl border bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-6 py-5">
        <div>
          <h2 className="text-xl font-semibold">
            Upcoming Appointments
          </h2>

          <p className="text-sm text-muted-foreground">
            Scheduled consultations for today
          </p>
        </div>

        <select className="rounded-xl border bg-background px-3 py-2 text-sm outline-none">
          <option>Today</option>
          <option>Tomorrow</option>
          <option>This Week</option>
        </select>
      </div>

      {/* Appointment List */}
      <div className="space-y-4 p-5">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="
              group
              rounded-2xl
              border
              p-4
              transition-all
              duration-300
              hover:border-primary/30
              hover:bg-muted/30
            "
          >
            {/* Top */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <Image
                  src={appointment.avatar}
                  alt={appointment.name}
                  width={52}
                  height={52}
                  className="rounded-full border"
                />

                <div>
                  <h3 className="font-semibold">
                    {appointment.name}
                  </h3>

                  <p className="text-xs text-muted-foreground">
                    {appointment.id}
                  </p>
                </div>
              </div>

              <ChevronRight
                className="
                  h-4
                  w-4
                  text-muted-foreground
                  transition-transform
                  group-hover:translate-x-1
                "
              />
            </div>

            {/* Details */}
            <div className="mt-4 grid gap-3">
              <div className="flex items-center gap-2 text-sm">
                <Stethoscope className="h-4 w-4 text-blue-500" />
                <span>{appointment.department}</span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                {appointment.online ? (
                  <Video className="h-4 w-4 text-violet-500" />
                ) : (
                  <CalendarDays className="h-4 w-4 text-green-500" />
                )}

                <span>{appointment.type}</span>
              </div>

              <div className="flex items-center gap-2 text-sm font-medium">
                <Clock3 className="h-4 w-4 text-orange-500" />
                <span>{appointment.time}</span>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-4 flex items-center justify-between">
              <span
                className={`
                  rounded-full
                  px-3
                  py-1
                  text-xs
                  font-medium
                  ${
                    appointment.online
                      ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400"
                      : "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400"
                  }
                `}
              >
                {appointment.online
                  ? "Online"
                  : "In Person"}
              </span>

              <button
                className="
                  text-sm
                  font-medium
                  text-primary
                  hover:underline
                "
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}