"use client";

import { useEffect, useState } from "react";
import {
  User,
  Mail,
  Phone,
  Shield,
  Calendar,
  Pencil,
  Lock,
  CheckCircle2,
  Loader2,
} from "lucide-react";

import EditProfileModal from "@/components/super-admin/profile/edit-profile-modal";
import ChangePasswordModal from "@/components/super-admin/profile/change-password-modal";

interface Profile {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  profileImage: string | null;
  role: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function SuperAdminProfilePage() {
  const [profile, setProfile] =
    useState<Profile | null>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [openEdit, setOpenEdit] =
    useState(false);

  const [openPassword, setOpenPassword] =
    useState(false);

  async function fetchProfile() {
    try {
      setLoading(true);

      const response = await fetch(
        "/api/super-admin/profile",
        {
          cache: "no-store",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to load profile."
        );
      }

      setProfile(data.user);

    } catch (err: any) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }

  useEffect(() => {
    fetchProfile();
  }, []);

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-600">
        {error || "Profile not found."}
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {/* Header */}

      <div className="flex items-center justify-between">

        <div>

          <h1 className="text-3xl font-bold">
            My Profile
          </h1>

          <p className="mt-1 text-slate-500">
            Manage your Super Admin account.
          </p>

        </div>

        <div className="flex gap-3">

          <button
            onClick={() => setOpenEdit(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
          >
            <Pencil size={18} />

            Edit Profile

          </button>

          <button
            onClick={() =>
              setOpenPassword(true)
            }
            className="inline-flex items-center gap-2 rounded-xl border px-5 py-3 hover:bg-slate-50"
          >
            <Lock size={18} />

            Change Password

          </button>

        </div>

      </div>

      {/* Top Card */}

      <div className="rounded-2xl border bg-white p-8">

        <div className="flex flex-col items-center gap-5 md:flex-row">

          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-indigo-100">

            {profile.profileImage ? (

              <img
                src={profile.profileImage}
                className="h-28 w-28 rounded-full object-cover"
                alt="Profile"
              />

            ) : (

              <User className="h-14 w-14 text-indigo-600" />

            )}

          </div>

          <div className="flex-1">

            <h2 className="text-3xl font-bold">
              {profile.fullName}
            </h2>

            <p className="mt-1 text-slate-500">
              {profile.email}
            </p>

            <div className="mt-4 flex flex-wrap gap-3">

              <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
                {profile.role.replaceAll("_", " ")}
              </span>

              <span
                className={`rounded-full px-4 py-2 text-sm font-semibold ${
                  profile.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {profile.isActive
                  ? "Active"
                  : "Inactive"}
              </span>

            </div>

          </div>

        </div>

      </div>
            {/* Information Grid */}

      <div className="grid gap-6 lg:grid-cols-2">

        {/* Personal Information */}

        <div className="rounded-2xl border bg-white p-6">

          <h2 className="mb-6 text-xl font-semibold">
            Personal Information
          </h2>

          <div className="space-y-6">

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-indigo-100 p-3">

                <User className="h-5 w-5 text-indigo-600" />

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Full Name
                </p>

                <h3 className="font-semibold">
                  {profile.fullName}
                </h3>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-blue-100 p-3">

                <Mail className="h-5 w-5 text-blue-600" />

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Email Address
                </p>

                <h3 className="font-semibold">
                  {profile.email}
                </h3>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-green-100 p-3">

                <Phone className="h-5 w-5 text-green-600" />

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Phone Number
                </p>

                <h3 className="font-semibold">
                  {profile.phone || "-"}
                </h3>

              </div>

            </div>

          </div>

        </div>

        {/* Account Information */}

        <div className="rounded-2xl border bg-white p-6">

          <h2 className="mb-6 text-xl font-semibold">
            Account Information
          </h2>

          <div className="space-y-6">

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-purple-100 p-3">

                <Shield className="h-5 w-5 text-purple-600" />

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Role
                </p>

                <h3 className="font-semibold">
                  {profile.role.replaceAll("_", " ")}
                </h3>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-emerald-100 p-3">

                <CheckCircle2 className="h-5 w-5 text-emerald-600" />

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Status
                </p>

                <h3 className="font-semibold">
                  {profile.isActive
                    ? "Active"
                    : "Inactive"}
                </h3>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-orange-100 p-3">

                <Calendar className="h-5 w-5 text-orange-600" />

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Account Created
                </p>

                <h3 className="font-semibold">
                  {new Date(
                    profile.createdAt
                  ).toLocaleDateString()}
                </h3>

              </div>

            </div>

            <div className="flex items-center gap-4">

              <div className="rounded-xl bg-cyan-100 p-3">

                <Calendar className="h-5 w-5 text-cyan-600" />

              </div>

              <div>

                <p className="text-sm text-slate-500">
                  Last Updated
                </p>

                <h3 className="font-semibold">
                  {new Date(
                    profile.updatedAt
                  ).toLocaleDateString()}
                </h3>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Security */}

      <div className="rounded-2xl border bg-white p-6">

        <h2 className="mb-6 text-xl font-semibold">
          Security
        </h2>

        <div className="grid gap-6 md:grid-cols-2">

          <div className="rounded-xl border p-5">

            <h3 className="font-semibold">
              Password
            </h3>

            <p className="mt-2 text-slate-500">
              Your password is securely encrypted.
            </p>

            <button
              onClick={() => setOpenPassword(true)}
              className="mt-5 rounded-lg bg-indigo-600 px-5 py-2 text-white hover:bg-indigo-700"
            >
              Change Password
            </button>

          </div>

          <div className="rounded-xl border p-5">

            <h3 className="font-semibold">
              Two-Factor Authentication
            </h3>

            <p className="mt-2 text-slate-500">
              Two-factor authentication will be available in a future update.
            </p>

            <button
              disabled
              className="mt-5 rounded-lg bg-slate-200 px-5 py-2 text-slate-500"
            >
              Coming Soon
            </button>

          </div>

        </div>

      </div>

      {/* Modals */}

      <EditProfileModal
        open={openEdit}
        onClose={() => setOpenEdit(false)}
        profile={profile}
        onSuccess={fetchProfile}
      />

      <ChangePasswordModal
        open={openPassword}
        onClose={() => setOpenPassword(false)}
        onSuccess={fetchProfile}
      />

    </div>
  );
}