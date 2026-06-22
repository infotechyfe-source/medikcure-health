"use client";

import Image from "next/image";

const patients = [
  {
    id: 1,
    name: "Alberto Ripley",
    avatar: "https://i.pravatar.cc/150?img=12",
    visits: 18,
    spent: "$4,850",
  },
  {
    id: 2,
    name: "Susan Babin",
    avatar: "https://i.pravatar.cc/150?img=32",
    visits: 15,
    spent: "$3,920",
  },
  {
    id: 3,
    name: "Carol Lam",
    avatar: "https://i.pravatar.cc/150?img=47",
    visits: 14,
    spent: "$3,610",
  },
  {
    id: 4,
    name: "Marsha Noland",
    avatar: "https://i.pravatar.cc/150?img=24",
    visits: 12,
    spent: "$2,980",
  },
  {
    id: 5,
    name: "John Elsass",
    avatar: "https://i.pravatar.cc/150?img=15",
    visits: 10,
    spent: "$2,450",
  },
];

export default function TopPatients() {
  return (
    <div className="rounded-2xl border bg-card shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-6 py-5">
        <h2 className="text-xl font-semibold">
          Top Patients
        </h2>

        <button className="text-sm font-medium text-primary hover:underline">
          View All
        </button>
      </div>

      {/* Patient List */}
      <div className="p-4">
        <div className="space-y-4">
          {patients.map((patient) => (
            <div
              key={patient.id}
              className="
                flex
                items-center
                justify-between
                rounded-xl
                border
                p-3
                transition-all
                hover:bg-muted/30
              "
            >
              <div className="flex items-center gap-3">
                <Image
                  src={patient.avatar}
                  alt={patient.name}
                  width={48}
                  height={48}
                  className="rounded-full"
                />

                <div>
                  <h4 className="font-medium">
                    {patient.name}
                  </h4>

                  <p className="text-sm text-muted-foreground">
                    {patient.visits} Visits
                  </p>
                </div>
              </div>

              <div className="text-right">
                <p className="font-semibold">
                  {patient.spent}
                </p>

                <p className="text-xs text-muted-foreground">
                  Total Spent
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <button
          className="mt-5 w-full rounded-xl border py-3 text-sm font-medium transition-colors hover:bg-muted">
          Load More
        </button>
      </div>
    </div>
  );
}