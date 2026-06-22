"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import EditHospitalModal from "@/components/super-admin/edit-hospital-modal"
import {Building2,Plus,Search,Pencil,Trash2,Eye,RefreshCw,} from "lucide-react";

interface Hospital {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    city: string | null;
    state: string | null;
    website: string | null;
    isActive: boolean;
    createdAt: string;
}

export default function HospitalsPage() {
    const [hospitals, setHospitals] = useState<Hospital[]>([]);
    const [filteredHospitals, setFilteredHospitals] = useState<Hospital[]>([]);
    const [search, setSearch] = useState("");
    const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null);
    const [openEdit, setOpenEdit] = useState(false);
    const [loading, setLoading] = useState(true);

    const [deleting, setDeleting] = useState<number | null>(null);

    const [error, setError] = useState("");

    async function fetchHospitals() {
        try {
            setLoading(true);

            const response = await fetch(
                "/api/super-admin/hospitals",
                {
                    cache: "no-store",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Unable to fetch hospitals"
                );
            }

            setHospitals(data.hospitals);
            setFilteredHospitals(data.hospitals);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchHospitals();
    }, []);

    useEffect(() => {
        const keyword = search.toLowerCase();

        const filtered = hospitals.filter((hospital) => {
            return (
                hospital.name.toLowerCase().includes(keyword) ||
                (hospital.email || "")
                    .toLowerCase()
                    .includes(keyword) ||
                (hospital.city || "")
                    .toLowerCase()
                    .includes(keyword)
            );
        });

        setFilteredHospitals(filtered);
    }, [search, hospitals]);

    const totalHospitals = hospitals.length;

    const activeHospitals = useMemo(() => {
        return hospitals.filter((h) => h.isActive).length;
    }, [hospitals]);

    const inactiveHospitals = useMemo(() => {
        return hospitals.filter((h) => !h.isActive).length;
    }, [hospitals]);

    async function deleteHospital(id: number) {
        const confirmed = confirm(
            "Are you sure you want to delete this hospital?"
        );

        if (!confirmed) return;

        try {
            setDeleting(id);

            const response = await fetch(
                `/api/super-admin/hospitals/${id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message);
            }

            fetchHospitals();
        } catch (err: any) {
            alert(err.message);
        } finally {
            setDeleting(null);
        }
    }

    return (
        <div className="space-y-8">

            {/* Header */}

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-3xl font-bold">
                        Hospital Management
                    </h1>

                    <p className="text-slate-500 mt-1">
                        Manage all hospitals registered in MediKure.
                    </p>

                </div>

                <Link
                    href="/super-admin/hospitals/create"
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
                >
                    <Plus size={18} />

                    Add Hospital
                </Link>

            </div>

            {/* Stats */}

            <div className="grid gap-6 md:grid-cols-3">

                <div className="rounded-xl border bg-white p-6">

                    <div className="flex items-center gap-4">

                        <div className="rounded-lg bg-blue-100 p-3">

                            <Building2 className="h-7 w-7 text-blue-600" />

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">
                                Total Hospitals
                            </p>

                            <h2 className="text-3xl font-bold">
                                {totalHospitals}
                            </h2>

                        </div>

                    </div>

                </div>

                <div className="rounded-xl border bg-white p-6">

                    <p className="text-sm text-slate-500">
                        Active Hospitals
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-green-600">
                        {activeHospitals}
                    </h2>

                </div>

                <div className="rounded-xl border bg-white p-6">

                    <p className="text-sm text-slate-500">
                        Inactive Hospitals
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-red-600">
                        {inactiveHospitals}
                    </h2>

                </div>

            </div>

            {/* Search */}

            <div className="rounded-xl border bg-white p-5">

                <div className="flex gap-4">

                    <div className="relative flex-1">

                        <Search
                            className="absolute left-3 top-3.5 text-gray-400"
                            size={18}
                        />

                        <input
                            value={search}
                            onChange={(e) =>
                                setSearch(e.target.value)
                            }
                            placeholder="Search hospital..."
                            className="w-full rounded-xl border pl-10 pr-4 py-3"
                        />

                    </div>

                    <button
                        onClick={fetchHospitals}
                        className="rounded-xl border px-4"
                    >
                        <RefreshCw size={18} />
                    </button>

                </div>

            </div>

            {/* Error */}

            {error && (
                <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
                    {error}
                </div>
            )}

            {/* Loading */}

            {loading ? (
                <div className="rounded-xl border bg-white p-12 text-center">
                    <RefreshCw className="mx-auto mb-4 h-8 w-8 animate-spin text-indigo-600" />
                    <p className="text-slate-500">
                        Loading hospitals...
                    </p>
                </div>
            ) : filteredHospitals.length === 0 ? (
                <div className="rounded-xl border bg-white p-12 text-center">

                    <Building2 className="mx-auto mb-4 h-16 w-16 text-slate-300" />

                    <h2 className="text-xl font-semibold">
                        No Hospitals Found
                    </h2>

                    <p className="mt-2 text-slate-500">
                        Create your first hospital to get started.
                    </p>

                    <Link
                        href="/super-admin/hospitals/create"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
                    >
                        <Plus size={18} />
                        Add Hospital
                    </Link>

                </div>
            ) : (

                <div className="overflow-hidden rounded-xl border bg-white shadow-sm">

                    <div className="overflow-x-auto">

                        <table className="min-w-full">

                            <thead className="bg-slate-50">

                                <tr>

                                    <th className="px-6 py-4 text-left text-sm font-semibold">
                                        Hospital
                                    </th>

                                    <th className="px-6 py-4 text-left text-sm font-semibold">
                                        Contact
                                    </th>

                                    <th className="px-6 py-4 text-left text-sm font-semibold">
                                        Location
                                    </th>

                                    <th className="px-6 py-4 text-left text-sm font-semibold">
                                        Status
                                    </th>

                                    <th className="px-6 py-4 text-left text-sm font-semibold">
                                        Created
                                    </th>

                                    <th className="px-6 py-4 text-center text-sm font-semibold">
                                        Actions
                                    </th>

                                </tr>

                            </thead>

                            <tbody>

                                {filteredHospitals.map((hospital) => (

                                    <tr
                                        key={hospital.id}
                                        className="border-t hover:bg-slate-50"
                                    >

                                        <td className="px-6 py-5">

                                            <div className="font-semibold">
                                                {hospital.name}
                                            </div>

                                            <div className="text-sm text-slate-500">
                                                {hospital.website || "-"}
                                            </div>

                                        </td>

                                        <td className="px-6 py-5">

                                            <div>
                                                {hospital.email || "-"}
                                            </div>

                                            <div className="text-sm text-slate-500">
                                                {hospital.phone || "-"}
                                            </div>

                                        </td>

                                        <td className="px-6 py-5">

                                            {hospital.city || "-"}

                                            {hospital.state &&
                                                `, ${hospital.state}`}

                                        </td>

                                        <td className="px-6 py-5">

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${hospital.isActive
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {hospital.isActive
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>

                                        </td>

                                        <td className="px-6 py-5 text-sm">

                                            {new Date(
                                                hospital.createdAt
                                            ).toLocaleDateString()}

                                        </td>

                                        <td className="px-6 py-5">

                                            <div className="flex justify-center gap-3">

                                                <Link
                                                    href={`/super-admin/hospitals/${hospital.id}`}
                                                    className="rounded-lg p-2 hover:bg-blue-100"
                                                    title="View"
                                                >
                                                    <Eye
                                                        size={18}
                                                        className="text-blue-600"
                                                    />
                                                </Link>

                                                <button
                                                    onClick={() => {
                                                        setSelectedHospital(hospital);
                                                        setOpenEdit(true);
                                                    }}
                                                >
                                                    <Pencil size={18} />
                                                </button>

                                                <button
                                                    onClick={() =>
                                                        deleteHospital(
                                                            hospital.id
                                                        )
                                                    }
                                                    disabled={
                                                        deleting ===
                                                        hospital.id
                                                    }
                                                    className="rounded-lg p-2 hover:bg-red-100"
                                                    title="Delete"
                                                >
                                                    <Trash2
                                                        size={18}
                                                        className="text-red-600"
                                                    />
                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                        <EditHospitalModal
                            open={openEdit}
                            onClose={() => setOpenEdit(false)}
                            hospital={selectedHospital}
                            onSuccess={fetchHospitals}
                        />

                    </div>

                </div>

            )}

        </div>
    );
}