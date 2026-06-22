"use client";

import Image from "next/image";
import { CalendarDays, MoreVertical, ChevronDown } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const appointments = [
  {
    id: 1,
    doctor: "Dr. Mick Thompson",
    specialty: "Cardiologist",
    avatar: "https://i.pravatar.cc/150?img=12",
    date: "27 May 2025 - 09:30 AM",
    fee: "$400",
    mode: "Online",
    status: "Checked Out",
  },
  {
    id: 2,
    doctor: "Dr. Sarah Johnson",
    specialty: "Orthopedic Surgeon",
    avatar: "https://i.pravatar.cc/150?img=32",
    date: "26 May 2025 - 10:15 AM",
    fee: "$370",
    mode: "Online",
    status: "Checked In",
  },
  {
    id: 3,
    doctor: "Dr. Emily Carter",
    specialty: "Pediatrician",
    avatar: "https://i.pravatar.cc/150?img=47",
    date: "25 May 2025 - 02:40 PM",
    fee: "$450",
    mode: "In-Person",
    status: "Cancelled",
  },
  {
    id: 4,
    doctor: "Dr. David Lee",
    specialty: "Gynecologist",
    avatar: "https://i.pravatar.cc/150?img=15",
    date: "24 May 2025 - 11:30 AM",
    fee: "$310",
    mode: "In-Person",
    status: "Scheduled",
  },
  {
    id: 5,
    doctor: "Dr. Anna Kim",
    specialty: "Psychiatrist",
    avatar: "https://i.pravatar.cc/150?img=24",
    date: "23 May 2025 - 04:10 PM",
    fee: "$400",
    mode: "Online",
    status: "Scheduled",
  },
];

function StatusBadge({ status }: { status: string }) {
  const styles = {
    "Checked Out":
      "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400",
    "Checked In":
      "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-400",
    Cancelled:
      "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400",
    Scheduled:
      "bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-400",
  };

  return (
    <span
      className={`rounded-md px-2.5 py-1 text-xs font-medium ${
        styles[status as keyof typeof styles]
      }`}
    >
      {status}
    </span>
  );
}

export default function RecentAppointments() {
  return (
    <Card className="border shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <CardTitle className="text-xl font-semibold">
          Recent Appointments
        </CardTitle>

        <button className="flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:bg-muted">
          Weekly
          <ChevronDown className="h-4 w-4" />
        </button>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px]">
            <thead>
              <tr className="border-b bg-muted/20">
                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Name & Designation
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Date & Time
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Consultation Fees
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Mode
                </th>

                <th className="px-6 py-4 text-left text-sm font-semibold">
                  Status
                </th>

                <th className="px-6 py-4 text-right text-sm font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {appointments.map((item) => (
                <tr
                  key={item.id}
                  className="border-b transition-colors hover:bg-muted/30"
                >
                  {/* Doctor */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 overflow-hidden rounded-full">
                        <Image
                          src={item.avatar}
                          alt={item.doctor}
                          fill
                          className="object-cover"
                        />
                      </div>

                      <div>
                        <h4 className="font-medium">
                          {item.doctor}
                        </h4>

                        <p className="text-sm text-muted-foreground">
                          {item.specialty}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* Date */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CalendarDays className="h-4 w-4" />
                      {item.date}
                    </div>
                  </td>

                  {/* Fee */}
                  <td className="px-6 py-4 font-semibold">
                    {item.fee}
                  </td>

                  {/* Mode */}
                  <td className="px-6 py-4 text-muted-foreground">
                    {item.mode}
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <StatusBadge status={item.status} />
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button className="rounded-md border p-2 hover:bg-muted">
                        <CalendarDays className="h-4 w-4" />
                      </button>

                      <button className="rounded-md border p-2 hover:bg-muted">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}