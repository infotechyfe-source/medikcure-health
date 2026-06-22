"use client";

import { useMemo, useState } from "react";
import HospitalAdminStats from "@/components/super-admin/HospitalAdminStats";
import {
  Users,
  
  Plus,
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
} from "lucide-react";

type HospitalAdmin = {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  hospital: string;
  status: "Active" | "Inactive";
  createdAt: string;
};

const hospitalAdmins: HospitalAdmin[] = [
  {
    id: 1,
    fullName: "Rahul Sharma",
    email: "rahul@apollo.com",
    phone: "+91 9876543210",
    hospital: "Apollo Hospital",
    status: "Active",
    createdAt: "12 Jun 2026",
  },
  {
    id: 2,
    fullName: "Anjali Verma",
    email: "anjali@fortis.com",
    phone: "+91 9876541234",
    hospital: "Fortis Hospital",
    status: "Inactive",
    createdAt: "08 Jun 2026",
  },
  {
    id: 3,
    fullName: "Rakesh Kumar",
    email: "rakesh@max.com",
    phone: "+91 9898989898",
    hospital: "Max Healthcare",
    status: "Active",
    createdAt: "01 Jun 2026",
  },
];

export default function HospitalAdminsPage() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  

  const filteredAdmins = useMemo(() => {
    return hospitalAdmins.filter((admin) => {
      const matchSearch =
        admin.fullName.toLowerCase().includes(search.toLowerCase()) ||
        admin.email.toLowerCase().includes(search.toLowerCase());

      const matchStatus =
        status === "All" || admin.status === status;

      return matchSearch && matchStatus;
    });
  }, [search, status]);

  const total = hospitalAdmins.length;
  const active = hospitalAdmins.filter(
    (x) => x.status === "Active"
  ).length;

  const inactive = total - active;

  return (
    <div className="min-h-screen bg-slate-50 p-8">

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            Hospital Admins
          </h1>

          <p className="text-slate-500 mt-2">
            Manage all Hospital Administrators.
          </p>
        </div>

        <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white font-medium hover:bg-indigo-700 transition">
          <Plus size={18} />
          Add Hospital Admin
        </button>
      </div>

      {/* Stats */}

      <HospitalAdminStats
    total={total}
    active={active}
    inactive={inactive}
    hospitals={3}
/>

    

      {/* Search */}

      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">

        <div className="flex flex-col lg:flex-row gap-4 mb-6">

          <div className="relative flex-1">

            <Search
              className="absolute left-4 top-3.5 text-slate-400"
              size={18}
            />

            <input
              type="text"
              placeholder="Search Hospital Admin..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
            />

          </div>

          <div className="relative">

            <Filter
              className="absolute left-3 top-3.5 text-slate-400"
              size={17}
            />

            <select
              value={status}
              onChange={(e) =>
                setStatus(e.target.value)
              }
              className="rounded-xl border border-slate-200 pl-10 pr-8 py-3 outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option>All</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>

          </div>

        </div>

        {/* Table */}

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b border-slate-200 text-left text-sm text-slate-500">

                <th className="py-4">Name</th>

                <th>Email</th>

                <th>Phone</th>

                <th>Hospital</th>

                <th>Status</th>

                <th>Created</th>

                <th className="text-center">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {filteredAdmins.map((admin) => (

                <tr
                  key={admin.id}
                  className="border-b border-slate-100 hover:bg-slate-50"
                >

                  <td className="py-5">

                    <div>

                      <p className="font-semibold">
                        {admin.fullName}
                      </p>

                    </div>

                  </td>

                  <td>{admin.email}</td>

                  <td>{admin.phone}</td>

                  <td>{admin.hospital}</td>

                  <td>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        admin.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {admin.status}
                    </span>

                  </td>

                  <td>{admin.createdAt}</td>

                  <td>

                    <div className="flex justify-center gap-2">

                      <button className="rounded-lg p-2 hover:bg-slate-100">
                        <Eye size={18} />
                      </button>

                      <button className="rounded-lg p-2 hover:bg-slate-100">
                        <Pencil size={18} />
                      </button>

                      <button className="rounded-lg p-2 hover:bg-red-100 text-red-600">
                        <Trash2 size={18} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

          {filteredAdmins.length === 0 && (

            <div className="text-center py-20">

              <Users
                size={50}
                className="mx-auto text-slate-300"
              />

              <h3 className="mt-4 text-lg font-semibold">
                No Hospital Admin Found
              </h3>

              <p className="text-slate-500 mt-2">
                Try another search.
              </p>

            </div>

          )}

        </div>

        {/* Pagination */}

        <div className="flex items-center justify-between mt-8">

          <p className="text-sm text-slate-500">
            Showing {filteredAdmins.length} of {total}
          </p>

          <div className="flex gap-2">

            <button className="rounded-lg border px-4 py-2 hover:bg-slate-100">
              Previous
            </button>

            <button className="rounded-lg bg-indigo-600 text-white px-4 py-2">
              1
            </button>

            <button className="rounded-lg border px-4 py-2 hover:bg-slate-100">
              Next
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
  color,
}: {
  title: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}) {
  return (
    <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-6">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-slate-500 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold mt-2">
            {value}
          </h2>

        </div>

        <div
          className={`h-14 w-14 rounded-xl flex items-center justify-center text-white ${color}`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}