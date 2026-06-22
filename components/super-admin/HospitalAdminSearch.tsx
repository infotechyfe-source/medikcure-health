"use client";

import { Search, Plus, Filter, Building2 } from "lucide-react";

interface HospitalAdminSearchProps {
  search: string;
  setSearch: (value: string) => void;

  status: string;
  setStatus: (value: string) => void;

  hospital: string;
  setHospital: (value: string) => void;

  hospitals: string[];

  onAdd: () => void;
}

export default function HospitalAdminSearch({
  search,
  setSearch,
  status,
  setStatus,
  hospital,
  setHospital,
  hospitals,
  onAdd,
}: HospitalAdminSearchProps) {
  return (
    <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">

      {/* Top Row */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        {/* Search */}

        <div className="relative w-full lg:max-w-md">

          <Search
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
          />

        </div>

        {/* Button */}

        <button
          onClick={onAdd}
          className="flex h-12 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <Plus size={18} />

          Add Hospital Admin
        </button>

      </div>

      {/* Filters */}

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">

        {/* Status */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">
            Status
          </label>

          <div className="relative">

            <Filter
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="All">
                All Status
              </option>

              <option value="Active">
                Active
              </option>

              <option value="Inactive">
                Inactive
              </option>

            </select>

          </div>

        </div>

        {/* Hospital */}

        <div>

          <label className="mb-2 block text-sm font-medium text-slate-700">
            Hospital
          </label>

          <div className="relative">

            <Building2
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <select
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
            >
              <option value="All">
                All Hospitals
              </option>

              {hospitals.map((item) => (
                <option
                  key={item}
                  value={item}
                >
                  {item}
                </option>
              ))}

            </select>

          </div>

        </div>

        {/* Summary */}

        <div className="flex items-end">

          <div className="flex h-11 w-full items-center justify-center rounded-xl border border-dashed border-indigo-300 bg-indigo-50 text-sm font-medium text-indigo-700">
            Search & Filter Hospital Admins
          </div>

        </div>

      </div>

    </div>
  );
}