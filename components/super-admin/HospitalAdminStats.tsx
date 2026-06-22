"use client";

import {
  Building2,
  Users,
  UserCheck,
  UserX,
} from "lucide-react";

interface Props {
  total: number;
  active: number;
  inactive: number;
  hospitals: number;
}

export default function HospitalAdminStats({
  total,
  active,
  inactive,
  hospitals,
}: Props) {
  const cards = [
    {
      title: "Total Admins",
      value: total,
      color: "bg-indigo-600",
      icon: <Users size={22} />,
    },
    {
      title: "Active",
      value: active,
      color: "bg-green-600",
      icon: <UserCheck size={22} />,
    },
    {
      title: "Inactive",
      value: inactive,
      color: "bg-red-600",
      icon: <UserX size={22} />,
    },
    {
      title: "Hospitals",
      value: hospitals,
      color: "bg-orange-500",
      icon: <Building2 size={22} />,
    },
  ];

  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4 mb-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">
                {card.title}
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-900">
                {card.value}
              </h2>
            </div>

            <div
              className={`flex h-14 w-14 items-center justify-center rounded-xl text-white ${card.color}`}
            >
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}