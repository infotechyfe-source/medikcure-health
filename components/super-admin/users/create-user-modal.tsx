"use client";

import { useEffect, useState } from "react";
import {
  X,
  Save,
  User,
  Mail,
  Lock,
  Phone,
  Building2,
  Image as ImageIcon,
} from "lucide-react";

interface Hospital {
  id: number;
  name: string;
}

interface Props {
  open: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export default function CreateUserModal({
  open,
  onClose,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [loadingHospitals, setLoadingHospitals] = useState(false);

  const [error, setError] = useState("");

  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    phone: "",
    role: "PATIENT",
    hospitalId: "",
    profileImage: "",
    isActive: true,
  });

  useEffect(() => {
    if (open) {
      fetchHospitals();
    }
  }, [open]);

  async function fetchHospitals() {
    try {
      setLoadingHospitals(true);

      const response = await fetch(
        "/api/super-admin/hospitals"
      );

      const data = await response.json();

      if (response.ok) {
        setHospitals(data.hospitals);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingHospitals(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    if (name === "isActive") {
      setFormData((prev) => ({
        ...prev,
        isActive: value === "true",
      }));

      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        "/api/super-admin/users",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            ...formData,
            hospitalId:
              formData.hospitalId === ""
                ? null
                : Number(formData.hospitalId),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to create user."
        );
      }

      setFormData({
        fullName: "",
        email: "",
        password: "",
        phone: "",
        role: "PATIENT",
        hospitalId: "",
        profileImage: "",
        isActive: true,
      });

      onSuccess();

      onClose();

    } catch (err: any) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">

      <div className="w-full max-w-4xl rounded-2xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">

          <div>

            <h2 className="text-2xl font-bold">
              Create User
            </h2>

            <p className="mt-1 text-slate-500">
              Add a new user to the system.
            </p>

          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-slate-100"
          >
            <X />
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="max-h-[80vh] overflow-y-auto p-8 space-y-8"
        >

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
              {error}
            </div>
          )}

          {/* Basic Information */}

          <div>

            <h3 className="mb-5 text-lg font-semibold">
              User Information
            </h3>

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Full Name
                </label>

                <div className="relative">

                  <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <input
                    required
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    className="w-full rounded-xl border py-3 pl-11 pr-4"
                  />

                </div>

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Email
                </label>

                <div className="relative">

                  <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <input
                    required
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border py-3 pl-11 pr-4"
                  />

                </div>

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Password
                </label>

                <div className="relative">

                  <Lock className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <input
                    required
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full rounded-xl border py-3 pl-11 pr-4"
                  />

                </div>

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Phone
                </label>

                <div className="relative">

                  <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full rounded-xl border py-3 pl-11 pr-4"
                  />

                </div>

              </div>
                            {/* Role */}

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Role
                </label>

                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                >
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

              </div>

              {/* Hospital */}

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Hospital
                </label>

                <div className="relative">

                  <Building2 className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <select
                    name="hospitalId"
                    value={formData.hospitalId}
                    onChange={handleChange}
                    disabled={loadingHospitals}
                    className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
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

              {/* Profile Image */}

              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-medium">
                  Profile Image URL
                </label>

                <div className="relative">

                  <ImageIcon className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <input
                    name="profileImage"
                    value={formData.profileImage}
                    onChange={handleChange}
                    placeholder="https://..."
                    className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                </div>

              </div>

              {/* Status */}

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Status
                </label>

                <select
                  name="isActive"
                  value={String(formData.isActive)}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="true">
                    Active
                  </option>

                  <option value="false">
                    Inactive
                  </option>

                </select>

              </div>

            </div>

          </div>

          {/* Footer */}

          <div className="flex justify-end gap-4 border-t pt-6">

            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border px-6 py-3 hover:bg-slate-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              <Save size={18} />

              {loading
                ? "Creating..."
                : "Create User"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}