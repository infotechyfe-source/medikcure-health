"use client";

import {
  Clock3,
  CheckCircle2,
} from "lucide-react";

const availability = [
  { day: "Mon", time: "09:00 - 17:00" },
  { day: "Tue", time: "09:00 - 17:00" },
  { day: "Wed", time: "09:00 - 17:00" },
  { day: "Thu", time: "09:00 - 17:00" },
  { day: "Fri", time: "09:00 - 17:00" },
  { day: "Sat", time: "10:00 - 14:00" },
];

export default function AvailabilityCard() {
  return (
    <div className="rounded-3xl border bg-card shadow-sm">
      {/* Header */}
      <div className="border-b p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-lg">
              Availability
            </h2>

            <p className="text-xs text-muted-foreground mt-1">
              Weekly schedule
            </p>
          </div>

          <select className="h-9 rounded-xl border bg-background px-3 text-sm">
            <option>Trustcare Clinic</option>
            <option>City Hospital</option>
          </select>
        </div>
      </div>

      {/* Status */}
      <div className="px-5 pt-4">
        <div
          className="
            flex items-center gap-2
            rounded-xl
            bg-green-500/10
            px-3 py-2
          "
        >
          <CheckCircle2 className="h-4 w-4 text-green-600" />

          <span className="text-sm font-medium text-green-600">
            Available Today
          </span>
        </div>
      </div>

      {/* Schedule */}
      <div className="p-5 pt-4">
        <div className="space-y-3">
          {availability.map((item) => (
            <div
              key={item.day}
              className="
                flex items-center justify-between
                rounded-xl
                border
                px-3 py-2.5
                hover:bg-muted/40
                transition-colors
              "
            >
              <span
                className="
                  flex h-8 w-8 items-center justify-center
                  rounded-lg
                  bg-muted
                  text-xs font-semibold
                "
              >
                {item.day}
              </span>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock3 className="h-3.5 w-3.5" />
                {item.time}
              </div>
            </div>
          ))}

          {/* Sunday */}
          <div
            className="
              flex items-center justify-between
              rounded-xl
              border
              border-red-500/20
              bg-red-500/5
              px-3 py-2.5
            "
          >
            <span
              className="
                flex h-8 w-8 items-center justify-center
                rounded-lg
                bg-red-100
                text-xs font-semibold
                text-red-600
                dark:bg-red-500/10
              "
            >
              Sun
            </span>

            <span className="text-sm font-medium text-red-500">
              Closed
            </span>
          </div>
        </div>

        {/* Button */}
        <button
          className="
            mt-5
            w-full
            rounded-xl
            border
            py-2.5
            text-sm
            font-medium
            transition-all
            hover:bg-muted
          "
        >
          Edit Availability
        </button>
      </div>
    </div>
  );
}