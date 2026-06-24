"use client";

import { useEffect, useMemo, useState } from "react";
import HospitalAdminStats from "@/components/super-admin/HospitalAdminStats";
import HospitalAdminsTable from "@/components/super-admin/HospitalAdminsTable";
import { Plus } from "lucide-react";
import Link from "next/link";

export interface HospitalAdmin {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  isActive: boolean;
  createdAt: string;

  hospital: {
    id: number;
    name: string;
  } | null;
}

export default function HospitalAdminsPage() {
  const [admins, setAdmins] = useState<HospitalAdmin[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  useEffect(() => {
    fetchAdmins();
  }, []);

  async function fetchAdmins() {
    try {
      setLoading(true);

      const res = await fetch(
        "/api/super-admin/hospital-admins"
      );

      const data = await res.json();

      if (res.ok) {
        setAdmins(data.admins);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  const filteredAdmins = useMemo(() => {
    return admins.filter((admin) => {
      const matchSearch =
        admin.fullName
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        admin.email
          .toLowerCase()
          .includes(search.toLowerCase()) ||
        admin.hospital?.name
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchStatus =
        status === "All" ||
        (status === "Active" && admin.isActive) ||
        (status === "Inactive" && !admin.isActive);

      return matchSearch && matchStatus;
    });
  }, [admins, search, status]);

  const total = admins.length;

  const active = admins.filter(
    (x) => x.isActive
  ).length;

  const inactive = total - active;

  const hospitals = new Set(
    admins
      .filter((x) => x.hospital)
      .map((x) => x.hospital?.id)
  ).size;

  return (
    <div className="min-h-screen bg-slate-50 p-8">

      {/* Header */}

      <div className="flex items-center justify-between mb-8">

        <div>

          <h1 className="text-3xl font-bold">
            Hospital Admins
          </h1>

          <p className="text-slate-500 mt-2">
            Manage Hospital Administrators
          </p>

        </div>

        <Link
          href="/super-admin/hospital-admins/create"
          className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
        >
          <Plus size={18} />
          Create Hospital Admin
        </Link>

      </div>

      <HospitalAdminStats
        total={total}
        active={active}
        inactive={inactive}
        hospitals={hospitals}
      />

      <HospitalAdminsTable
        admins={filteredAdmins}
        loading={loading}
        search={search}
        status={status}
        setSearch={setSearch}
        setStatus={setStatus}
        refresh={fetchAdmins}
      />

    </div>
  );
}