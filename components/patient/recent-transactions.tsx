"use client";

import Image from "next/image";
import { ChevronDown } from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const transactions = [
  {
    id: 1,
    name: "Dr. John Smith",
    specialty: "Neurosurgeon",
    amount: "$450",
    status: "Success",
    avatar: "https://i.pravatar.cc/150?img=11",
  },
  {
    id: 2,
    name: "Dr. Lisa White",
    specialty: "Oncologist",
    amount: "$350",
    status: "Success",
    avatar: "https://i.pravatar.cc/150?img=32",
  },
  {
    id: 3,
    name: "Dr. Patricia Brown",
    specialty: "Pulmonologist",
    amount: "$400",
    status: "Failed",
    avatar: "https://i.pravatar.cc/150?img=21",
  },
  {
    id: 4,
    name: "Dr. Rachel Green",
    specialty: "Urologist",
    amount: "$550",
    status: "Success",
    avatar: "https://i.pravatar.cc/150?img=47",
  },
  {
    id: 5,
    name: "Dr. Michael Smith",
    specialty: "Cardiologist",
    amount: "$600",
    status: "Success",
    avatar: "https://i.pravatar.cc/150?img=15",
  },
];

export default function RecentTransactions() {
  return (
    <Card className="border shadow-sm h-full">
      <CardHeader className="flex flex-row items-center justify-between border-b pb-4">
        <CardTitle className="text-xl font-semibold">
          Recent Transactions
        </CardTitle>

        <button className="flex items-center gap-1 rounded-md border px-3 py-1.5 text-sm hover:bg-muted">
          Weekly
          <ChevronDown className="h-4 w-4" />
        </button>
      </CardHeader>

      <CardContent className="p-0">
        <div className="max-h-[380px] overflow-y-auto">
          {transactions.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b px-6 py-4 last:border-b-0 hover:bg-muted/30 transition-colors"
            >
              {/* Doctor */}
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 overflow-hidden rounded-full">
                  <Image
                    src={item.avatar}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                <div>
                  <h4 className="font-medium text-sm">
                    {item.name}
                  </h4>

                  <p className="text-xs text-muted-foreground">
                    {item.specialty}
                  </p>
                </div>
              </div>

              {/* Fee */}
              <div className="hidden md:block">
                <p className="font-medium text-sm">
                  Consultation Fees
                </p>

                <p className="text-sm text-muted-foreground">
                  {item.amount}
                </p>
              </div>

              {/* Status */}
              <div>
                <span
                  className={`rounded-md px-3 py-1 text-xs font-medium ${
                    item.status === "Success"
                      ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400"
                      : "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-400"
                  }`}
                >
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}