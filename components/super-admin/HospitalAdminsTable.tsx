"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Search,
    Filter,
    Users,
    Eye,
    Pencil,
    Trash2,
} from "lucide-react";
import { HospitalAdmin } from "@/app/super-admin/hospital-admins/page";

interface Props {
    admins: HospitalAdmin[];
    loading: boolean;
    search: string;
    status: string;
    setSearch: (value: string) => void;
    setStatus: (value: string) => void;
    refresh: () => void;
}

export default function HospitalAdminsTable({
    admins,
    loading,
    search,
    status,
    setSearch,
    setStatus,
    refresh,
}: Props) {
    const [deletingId, setDeletingId] = useState<number | null>(null);

    async function deleteAdmin(id: number) {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this Hospital Admin?"
        );

        if (!confirmDelete) return;

        try {
            setDeletingId(id);

            const res = await fetch(
                `/api/super-admin/hospital-admins/${id}`,
                {
                    method: "DELETE",
                }
            );

            const data = await res.json();

            if (!res.ok) {
                alert(data.message);
                return;
            }

            alert("Hospital Admin deleted successfully.");

            refresh();
        } catch (err) {
            console.error(err);
            alert("Unable to delete Hospital Admin.");
        } finally {
            setDeletingId(null);
        }
    }

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-8">

            {/* Search */}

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
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                </div>

                <div className="relative">

                    <Filter
                        className="absolute left-3 top-3.5 text-slate-400"
                        size={18}
                    />

                    <select
                        value={status}
                        onChange={(e) =>
                            setStatus(e.target.value)
                        }
                        className="rounded-xl border border-slate-200 pl-10 pr-8 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                        <option>All</option>
                        <option>Active</option>
                        <option>Inactive</option>
                    </select>

                </div>

            </div>

            {/* Loading */}

            {loading && (
                <div className="py-20 text-center">

                    <div className="inline-block h-10 w-10 animate-spin rounded-full border-4 border-indigo-600 border-t-transparent"></div>

                    <p className="mt-4 text-slate-500">
                        Loading Hospital Admins...
                    </p>

                </div>
            )}

            {!loading && (

                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead>

                            <tr className="border-b text-left text-sm text-slate-500">

                                <th className="py-4">
                                    Name
                                </th>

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
                            {admins.map((admin) => (
                                <tr
                                    key={admin.id}
                                    className="border-b border-slate-100 hover:bg-slate-50"
                                >
                                    <td className="py-5">
                                        <div>
                                            <p className="font-semibold text-slate-900">
                                                {admin.fullName}
                                            </p>
                                        </div>
                                    </td>

                                    <td>{admin.email}</td>

                                    <td>{admin.phone || "-"}</td>

                                    <td>
                                        {admin.hospital?.name || "-"}
                                    </td>

                                    <td>
                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${admin.isActive
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                }`}
                                        >
                                            {admin.isActive
                                                ? "Active"
                                                : "Inactive"}
                                        </span>
                                    </td>

                                    <td>
                                        {new Date(
                                            admin.createdAt
                                        ).toLocaleDateString()}
                                    </td>

                                    <td>

                                        <div className="flex justify-center gap-2">

                                            <Link
                                                href={`/super-admin/hospital-admins/${admin.id}`}
                                                className="rounded-lg p-2 hover:bg-slate-100"
                                            >
                                                <Eye size={18} />
                                            </Link>

                                            <Link
                                                href={`/super-admin/hospital-admins/${admin.id}/edit`}
                                                className="rounded-lg p-2 hover:bg-slate-100"
                                            >
                                                <Pencil size={18} />
                                            </Link>

                                            <button
                                                onClick={() =>
                                                    deleteAdmin(admin.id)
                                                }
                                                disabled={
                                                    deletingId === admin.id
                                                }
                                                className="rounded-lg p-2 text-red-600 hover:bg-red-100 disabled:opacity-50"
                                            >
                                                <Trash2 size={18} />
                                            </button>

                                        </div>

                                    </td>

                                </tr>
                            ))}

                        </tbody>

                    </table>

                    {admins.length === 0 && (

                        <div className="py-20 text-center">

                            <Users
                                size={60}
                                className="mx-auto text-slate-300"
                            />

                            <h3 className="mt-5 text-xl font-semibold">
                                No Hospital Admin Found
                            </h3>

                            <p className="mt-2 text-slate-500">
                                No Hospital Admin matches your search.
                            </p>

                        </div>

                    )}

                </div>

            )}

            {/* Footer */}

            <div className="flex items-center justify-between mt-8">

                <p className="text-sm text-slate-500">
                    Showing {admins.length} Hospital Admin(s)
                </p>

                <Link
                    href="/super-admin/hospital-admins/create"
                    className="rounded-xl bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
                >
                    + Create Hospital Admin
                </Link>

            </div>

        </div>
    );
}