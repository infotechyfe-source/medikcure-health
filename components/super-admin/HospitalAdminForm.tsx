"use client";

import Link from "next/link";
import {
  ArrowLeft,
  Save,
  User,
  Mail,
  Phone,
  Lock,
  Building2,
} from "lucide-react";

interface Hospital {
  id: number;
  name: string;
}

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  hospitalId: string;
  isActive: boolean;
}

interface Props {
  formData: FormData;
  hospitals: Hospital[];
  loading: boolean;
  fetchingHospitals: boolean;
  error: string;
  success: string;
  onChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => void;
  onStatusChange: (status: boolean) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function HospitalAdminForm({
  formData,
  hospitals,
  loading,
  fetchingHospitals,
  error,
  success,
  onChange,
  onStatusChange,
  onSubmit,
}: Props) {
  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <Link
            href="/super-admin/hospital-admins"
            className="inline-flex items-center gap-2 text-indigo-600 hover:underline mb-3"
          >
            <ArrowLeft size={18} />
            Back to Hospital Admins
          </Link>

          <h1 className="text-3xl font-bold">
            Create Hospital Admin
          </h1>

          <p className="text-slate-500 mt-1">
            Create an administrator account and assign it
            to a hospital.
          </p>

        </div>

      </div>

      <form
        onSubmit={onSubmit}
        className="bg-white rounded-2xl border shadow-sm p-8 space-y-10"
      >

        {error && (
          <div className="rounded-lg bg-red-50 border border-red-200 p-4 text-red-600">
            {error}
          </div>
        )}

        {success && (
          <div className="rounded-lg bg-green-50 border border-green-200 p-4 text-green-700">
            {success}
          </div>
        )}

        {/* Personal Details */}

        <section>

          <h2 className="text-xl font-semibold mb-6">
            Personal Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Full Name */}

            <div>

              <label className="block text-sm font-medium mb-2">
                Full Name *
              </label>

              <div className="relative">

                <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <input
                  type="text"
                  required
                  name="fullName"
                  value={formData.fullName}
                  onChange={onChange}
                  placeholder="Rahul Sharma"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

            {/* Email */}

            <div>

              <label className="block text-sm font-medium mb-2">
                Email *
              </label>

              <div className="relative">

                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <input
                  type="email"
                  required
                  name="email"
                  value={formData.email}
                  onChange={onChange}
                  placeholder="admin@hospital.com"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

            {/* Phone */}

            <div>

              <label className="block text-sm font-medium mb-2">
                Phone Number
              </label>

              <div className="relative">

                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={onChange}
                  placeholder="+91 9876543210"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

            {/* Hospital */}

            <div>

              <label className="block text-sm font-medium mb-2">
                Assign Hospital *
              </label>

              <div className="relative">

                <Building2 className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <select
                  required
                  name="hospitalId"
                  value={formData.hospitalId}
                  onChange={onChange}
                  disabled={fetchingHospitals}
                  className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="">
                    Select Hospital
                  </option>

                  {hospitals.map((hospital) => (
                    <option
                      key={hospital.id}
                      value={hospital.id}
                    >
                      {hospital.name}
                    </option>
                  ))}

                </select>

              </div>

            </div>

          </div>

        </section>

        {/* Login Credentials */}

        <section>

          <h2 className="text-xl font-semibold mb-6">
            Login Credentials
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            {/* Password */}

            <div>

              <label className="block text-sm font-medium mb-2">
                Password *
              </label>

              <div className="relative">

                <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <input
                  type="password"
                  required
                  name="password"
                  value={formData.password}
                  onChange={onChange}
                  placeholder="Enter Password"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

            {/* Confirm Password */}

            <div>

              <label className="block text-sm font-medium mb-2">
                Confirm Password *
              </label>

              <div className="relative">

                <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <input
                  type="password"
                  required
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={onChange}
                  placeholder="Confirm Password"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

          </div>

        </section>

        {/* Status */}

        <section>

          <h2 className="text-xl font-semibold mb-6">
            Account Status
          </h2>

          <select
            value={formData.isActive.toString()}
            onChange={(e) =>
              onStatusChange(e.target.value === "true")
            }
            className="w-full md:w-72 rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="true">
              Active
            </option>

            <option value="false">
              Inactive
            </option>

          </select>

        </section>

        {/* Footer */}

        <div className="border-t pt-8 flex justify-end gap-4">

          <Link
            href="/super-admin/hospital-admins"
            className="rounded-xl border px-6 py-3 hover:bg-gray-100"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            <Save size={18} />

            {loading
              ? "Creating..."
              : "Create Hospital Admin"}
          </button>

        </div>

      </form>

    </div>
  );
}