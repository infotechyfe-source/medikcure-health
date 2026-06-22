"use client";

import Image from "next/image";
import {
  MoreVertical,
  FileText,
  Search,
} from "lucide-react";

const appointments = [
  {
    id: 1,
    patient: "Alberto Ripley",
    phone: "+1 56556 54565",
    avatar: "https://i.pravatar.cc/150?img=12",
    date: "27 May 2025",
    time: "09:30 AM",
    mode: "Online",
    status: "Checked Out",
    fee: "$400",
  },
  {
    id: 2,
    patient: "Susan Babin",
    phone: "+1 65658 95654",
    avatar: "https://i.pravatar.cc/150?img=32",
    date: "26 May 2025",
    time: "10:15 AM",
    mode: "Online",
    status: "Checked In",
    fee: "$370",
  },
  {
    id: 3,
    patient: "Carol Lam",
    phone: "+1 55654 56647",
    avatar: "https://i.pravatar.cc/150?img=47",
    date: "25 May 2025",
    time: "02:40 PM",
    mode: "In-Person",
    status: "Cancelled",
    fee: "$450",
  },
  {
    id: 4,
    patient: "Marsha Noland",
    phone: "+1 65668 54558",
    avatar: "https://i.pravatar.cc/150?img=24",
    date: "24 May 2025",
    time: "11:30 AM",
    mode: "In-Person",
    status: "Scheduled",
    fee: "$310",
  },
  {
    id: 5,
    patient: "John Elsass",
    phone: "+1 47851 26300",
    avatar: "https://i.pravatar.cc/150?img=15",
    date: "23 May 2025",
    time: "04:10 PM",
    mode: "Online",
    status: "Scheduled",
    fee: "$400",
  },
];

const statusStyles = {
  "Checked Out":
    "bg-green-100 text-green-700 dark:bg-green-500/15 dark:text-green-400",

  "Checked In":
    "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400",

  Cancelled:
    "bg-red-100 text-red-700 dark:bg-red-500/15 dark:text-red-400",

  Scheduled:
    "bg-blue-100 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400",
};

export default function RecentAppointments() {
  return (
    <div className="overflow-hidden rounded-3xl border bg-card shadow-sm">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b px-6 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-xl font-semibold">
            Recent Appointments
          </h2>

          <p className="text-sm text-muted-foreground">
            Manage and monitor patient consultations
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />

            <input
              type="text"
              placeholder="Search patient..."
              className="h-10 rounded-xl border bg-background pl-10 pr-4 text-sm outline-none"
            />
          </div>

          <select className="h-10 rounded-xl border bg-background px-4 text-sm">
            <option>Weekly</option>
            <option>Monthly</option>
            <option>Yearly</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px]">
          <thead className="bg-muted/30">
            <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground">
              <th className="px-6 py-4">Patient</th>
              <th className="px-6 py-4">Date & Time</th>
              <th className="px-6 py-4">Mode</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Fees</th>
              <th className="px-6 py-4 text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>
            {appointments.map((item) => (
              <tr
                key={item.id}
                className="
                  border-b
                  transition-colors
                  hover:bg-primary/5
                  last:border-none
                "
              >
                {/* Patient */}
                <td className="px-6 py-5">
                  <div className="flex items-center gap-4">
                    <Image
                      src={item.avatar}
                      alt={item.patient}
                      width={48}
                      height={48}
                      className="rounded-full border"
                    />

                    <div>
                      <p className="font-semibold">
                        {item.patient}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {item.phone}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Date */}
                <td className="px-6 py-5">
                  <div>
                    <p className="font-medium">
                      {item.date}
                    </p>

                    <p className="text-sm text-muted-foreground">
                      {item.time}
                    </p>
                  </div>
                </td>

                {/* Mode */}
                <td className="px-6 py-5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      item.mode === "Online"
                        ? "bg-violet-100 text-violet-700 dark:bg-violet-500/15 dark:text-violet-400"
                        : "bg-cyan-100 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-400"
                    }`}
                  >
                    {item.mode}
                  </span>
                </td>

                {/* Status */}
                <td className="px-6 py-5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      statusStyles[
                        item.status as keyof typeof statusStyles
                      ]
                    }`}
                  >
                    {item.status}
                  </span>
                </td>

                {/* Fee */}
                <td className="px-6 py-5">
                  <span className="font-semibold text-green-600">
                    {item.fee}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-6 py-5">
                  <div className="flex justify-end gap-2">
                    <button
                      className="
                        flex h-10 w-10 items-center justify-center
                        rounded-xl border transition-colors
                        hover:bg-primary/10
                      "
                    >
                      <FileText className="h-4 w-4" />
                    </button>

                    <button
                      className="
                        flex h-10 w-10 items-center justify-center
                        rounded-xl border transition-colors
                        hover:bg-primary/10
                      "
                    >
                      <MoreVertical className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between border-t px-6 py-4">
        <p className="text-sm text-muted-foreground">
          Showing 5 recent appointments
        </p>

        <button className="text-sm font-medium text-primary hover:underline">
          View All Appointments
        </button>
      </div>
    </div>
  );
}