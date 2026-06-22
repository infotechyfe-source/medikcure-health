"use client";
import CreateUserModal from "@/components/super-admin/users/create-user-modal";
import { useEffect, useMemo, useState } from "react";
import {
    Users,
    Plus,
    Search,
    RefreshCw,
    Pencil,
    Trash2,
    Eye,
    UserCog,
    Stethoscope,
    HeartPulse,
} from "lucide-react";

interface User {
    id: number;
    fullName: string;
    email: string;
    phone: string | null;
    role:
    | "SUPER_ADMIN"
    | "HOSPITAL_ADMIN"
    | "DOCTOR"
    | "NURSE"
    | "PATIENT";
    isActive: boolean;
    createdAt: string;

    hospital: {
        id: number;
        name: string;
    } | null;
}

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [filteredUsers, setFilteredUsers] =
        useState<User[]>([]);
    const [openCreateModal, setOpenCreateModal] =
        useState(false);
    const [loading, setLoading] =
        useState(true);

    const [search, setSearch] =
        useState("");

    const [roleFilter, setRoleFilter] =
        useState("ALL");

    const [error, setError] =
        useState("");

    const [deleting, setDeleting] =
        useState<number | null>(null);

    async function fetchUsers() {
        try {
            setLoading(true);

            const response = await fetch(
                "/api/super-admin/users",
                {
                    cache: "no-store",
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    "Unable to fetch users."
                );
            }

            setUsers(data.users);
            setFilteredUsers(data.users);

        } catch (err: any) {

            setError(err.message);

        } finally {

            setLoading(false);

        }
    }

    useEffect(() => {
        fetchUsers();
    }, []);

    useEffect(() => {

        let data = [...users];

        if (roleFilter !== "ALL") {
            data = data.filter(
                (user) =>
                    user.role === roleFilter
            );
        }

        if (search) {
            const keyword =
                search.toLowerCase();

            data = data.filter(
                (user) =>
                    user.fullName
                        .toLowerCase()
                        .includes(keyword) ||
                    user.email
                        .toLowerCase()
                        .includes(keyword) ||
                    (user.phone || "")
                        .toLowerCase()
                        .includes(keyword)
            );
        }

        setFilteredUsers(data);

    }, [users, search, roleFilter]);

    async function deleteUser(id: number) {

        if (
            !confirm(
                "Delete this user?"
            )
        )
            return;

        try {

            setDeleting(id);

            const response = await fetch(
                `/api/super-admin/users/${id}`,
                {
                    method: "DELETE",
                }
            );

            const data =
                await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message
                );
            }

            fetchUsers();

        } catch (err: any) {

            alert(err.message);

        } finally {

            setDeleting(null);

        }
    }

    const totalUsers =
        users.length;

    const activeUsers =
        useMemo(
            () =>
                users.filter(
                    (u) =>
                        u.isActive
                ).length,
            [users]
        );

    const hospitalAdmins =
        useMemo(
            () =>
                users.filter(
                    (u) =>
                        u.role ===
                        "HOSPITAL_ADMIN"
                ).length,
            [users]
        );

    const doctors =
        useMemo(
            () =>
                users.filter(
                    (u) =>
                        u.role ===
                        "DOCTOR"
                ).length,
            [users]
        );

    return (

        <div className="space-y-8">

            {/* Header */}

            <div className="flex items-center justify-between">

                <div>

                    <h1 className="text-3xl font-bold">
                        Users Management
                    </h1>

                    <p className="mt-1 text-slate-500">
                        Manage all system users.
                    </p>

                </div>

                <button
                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
                >
                    <Plus size={18} />

                    Create User
                </button>

            </div>

            {/* Statistics */}

            <div className="grid gap-6 lg:grid-cols-4">

                <div className="rounded-xl border bg-white p-6">

                    <div className="flex items-center gap-4">

                        <div className="rounded-lg bg-blue-100 p-3">

                            <Users className="h-7 w-7 text-blue-600" />

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">
                                Total Users
                            </p>

                            <h2 className="text-3xl font-bold">
                                {totalUsers}
                            </h2>

                        </div>

                    </div>

                </div>

                <div className="rounded-xl border bg-white p-6">

                    <div className="flex items-center gap-4">

                        <div className="rounded-lg bg-green-100 p-3">

                            <HeartPulse className="h-7 w-7 text-green-600" />

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">
                                Active Users
                            </p>

                            <h2 className="text-3xl font-bold">
                                {activeUsers}
                            </h2>

                        </div>

                    </div>

                </div>

                <div className="rounded-xl border bg-white p-6">

                    <div className="flex items-center gap-4">

                        <div className="rounded-lg bg-indigo-100 p-3">

                            <UserCog className="h-7 w-7 text-indigo-600" />

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">
                                Hospital Admins
                            </p>

                            <h2 className="text-3xl font-bold">
                                {hospitalAdmins}
                            </h2>

                        </div>

                    </div>

                </div>

                <div className="rounded-xl border bg-white p-6">

                    <div className="flex items-center gap-4">

                        <div className="rounded-lg bg-orange-100 p-3">

                            <Stethoscope className="h-7 w-7 text-orange-600" />

                        </div>

                        <div>

                            <p className="text-sm text-slate-500">
                                Doctors
                            </p>

                            <h2 className="text-3xl font-bold">
                                {doctors}
                            </h2>

                        </div>

                    </div>

                </div>

            </div>

            {/* Search & Filter */}

            <div className="rounded-xl border bg-white p-5">

                <div className="grid gap-4 md:grid-cols-3">

                    <div className="relative">

                        <Search
                            size={18}
                            className="absolute left-3 top-3.5 text-gray-400"
                        />

                        <input
                            value={search}
                            onChange={(e) =>
                                setSearch(
                                    e.target.value
                                )
                            }
                            placeholder="Search users..."
                            className="w-full rounded-xl border py-3 pl-10 pr-4"
                        />

                    </div>

                    <select
                        value={roleFilter}
                        onChange={(e) =>
                            setRoleFilter(
                                e.target.value
                            )
                        }
                        className="rounded-xl border px-4"
                    >
                        <option value="ALL">
                            All Roles
                        </option>

                        <option value="HOSPITAL_ADMIN">
                            Hospital Admin
                        </option>

                        <option value="DOCTOR">
                            Doctor
                        </option>

                        <option value="NURSE">
                            Nurse
                        </option>

                        <option value="PATIENT">
                            Patient
                        </option>

                    </select>

                    <button
                        onClick={fetchUsers}
                        className="flex items-center justify-center rounded-xl border"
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
                        Loading users...
                    </p>

                </div>

            ) : filteredUsers.length === 0 ? (

                <div className="rounded-xl border bg-white p-12 text-center">

                    <Users className="mx-auto mb-4 h-16 w-16 text-slate-300" />

                    <h2 className="text-xl font-semibold">
                        No Users Found
                    </h2>

                    <p className="mt-2 text-slate-500">
                        There are no users matching your search.
                    </p>

                </div>

            ) : (

                <div className="overflow-hidden rounded-xl border bg-white shadow-sm">

                    <div className="overflow-x-auto">

                        <table className="min-w-full">

                            <thead className="bg-slate-50">

                                <tr>

                                    <th className="px-6 py-4 text-left text-sm font-semibold">
                                        User
                                    </th>

                                    <th className="px-6 py-4 text-left text-sm font-semibold">
                                        Hospital
                                    </th>

                                    <th className="px-6 py-4 text-left text-sm font-semibold">
                                        Role
                                    </th>

                                    <th className="px-6 py-4 text-left text-sm font-semibold">
                                        Phone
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

                                {filteredUsers.map((user) => (

                                    <tr
                                        key={user.id}
                                        className="border-t hover:bg-slate-50"
                                    >

                                        <td className="px-6 py-5">

                                            <div className="font-semibold">
                                                {user.fullName}
                                            </div>

                                            <div className="text-sm text-slate-500">
                                                {user.email}
                                            </div>

                                        </td>

                                        <td className="px-6 py-5">

                                            {user.hospital?.name || "-"}

                                        </td>

                                        <td className="px-6 py-5">

                                            <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">

                                                {user.role.replaceAll("_", " ")}

                                            </span>

                                        </td>

                                        <td className="px-6 py-5">

                                            {user.phone || "-"}

                                        </td>

                                        <td className="px-6 py-5">

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold ${user.isActive
                                                        ? "bg-green-100 text-green-700"
                                                        : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {user.isActive
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>

                                        </td>

                                        <td className="px-6 py-5 text-sm">

                                            {new Date(
                                                user.createdAt
                                            ).toLocaleDateString()}

                                        </td>

                                        <td className="px-6 py-5">

                                            <div className="flex justify-center gap-2">

                                                <button
                                                    className="rounded-lg p-2 hover:bg-blue-100"
                                                    title="View"
                                                >
                                                    <Eye
                                                        size={18}
                                                        className="text-blue-600"
                                                    />
                                                </button>

                                                <button
                                                    onClick={() => setOpenCreateModal(true)}
                                                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
                                                >
                                                    <Plus size={18} />
                                                    Create User
                                                </button>

                                                <button
                                                    disabled={deleting === user.id}
                                                    onClick={() =>
                                                        deleteUser(user.id)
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
                        <CreateUserModal
                            open={openCreateModal}
                            onClose={() => setOpenCreateModal(false)}
                            onSuccess={fetchUsers}
                        />
                    </div>

                </div>

            )}

        </div>

    );
}