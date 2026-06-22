"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
} from "lucide-react";

interface HospitalFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  website: string;
  logo: string;
  licenseNumber: string;
  gstNumber: string;
  isActive: boolean;
}

const initialState: HospitalFormData = {
  name: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  state: "",
  country: "India",
  postalCode: "",
  website: "",
  logo: "",
  licenseNumber: "",
  gstNumber: "",
  isActive: true,
};

export default function CreateHospitalPage() {
  const router = useRouter();

  const [formData, setFormData] =
    useState<HospitalFormData>(initialState);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSelect = (
    e: React.ChangeEvent<HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      isActive: e.target.value === "true",
    }));
  };

  const handleSubmit = async (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const res = await fetch(
        "/api/super-admin/hospitals",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message ||
            "Unable to create hospital."
        );
      }

      setSuccess("Hospital created successfully.");

      setTimeout(() => {
        router.push(
          "/super-admin/hospitals"
        );
      }, 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">

      <div className="flex items-center justify-between">

        <div>

          <Link
            href="/super-admin/hospitals"
            className="inline-flex items-center gap-2 text-indigo-600 hover:underline mb-3"
          >
            <ArrowLeft size={18} />

            Back to Hospitals
          </Link>

          <h1 className="text-3xl font-bold">
            Create Hospital
          </h1>

          <p className="text-slate-500 mt-1">
            Register a new hospital in
            the MediKure platform.
          </p>

        </div>

      </div>

      <form
        onSubmit={handleSubmit}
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

        <section>

          <h2 className="text-xl font-semibold mb-6">
            Hospital Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label className="block text-sm font-medium mb-2">
                Hospital Name *
              </label>

              <div className="relative">

                <Building2 className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <input
                  type="text"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="ABC Hospital"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

              </div>

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Email
              </label>

              <div className="relative">

                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="hospital@email.com"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

              </div>

            </div>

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
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

              </div>

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Website
              </label>

              <div className="relative">

                <Globe className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://hospital.com"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

              </div>

            </div>

                        {/* Address */}

            <div className="md:col-span-2">

              <label className="block text-sm font-medium mb-2">
                Address
              </label>

              <div className="relative">

                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <textarea
                  name="address"
                  rows={4}
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Hospital Address"
                  className="w-full rounded-xl border pl-11 pr-4 py-3 resize-none focus:ring-2 focus:ring-indigo-500 outline-none"
                />

              </div>

            </div>

          </div>

        </section>

        {/* Location */}

        <section>

          <h2 className="text-xl font-semibold mb-6">
            Location Details
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

            <div>

              <label className="block text-sm font-medium mb-2">
                City
              </label>

              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Delhi"
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                State
              </label>

              <input
                type="text"
                name="state"
                value={formData.state}
                onChange={handleChange}
                placeholder="Delhi"
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Country
              </label>

              <input
                type="text"
                name="country"
                value={formData.country}
                onChange={handleChange}
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Postal Code
              </label>

              <input
                type="text"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                placeholder="110001"
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

            </div>

          </div>

        </section>

        {/* Registration */}

        <section>

          <h2 className="text-xl font-semibold mb-6">
            Registration Details
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label className="block text-sm font-medium mb-2">
                License Number
              </label>

              <input
                type="text"
                name="licenseNumber"
                value={formData.licenseNumber}
                onChange={handleChange}
                placeholder="LIC123456"
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                GST Number
              </label>

              <input
                type="text"
                name="gstNumber"
                value={formData.gstNumber}
                onChange={handleChange}
                placeholder="22AAAAA0000A1Z5"
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

            </div>

          </div>

        </section>

        {/* Logo & Status */}

        <section>

          <h2 className="text-xl font-semibold mb-6">
            Other Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div>

              <label className="block text-sm font-medium mb-2">
                Logo URL
              </label>

              <input
                type="text"
                name="logo"
                value={formData.logo}
                onChange={handleChange}
                placeholder="https://example.com/logo.png"
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
              />

            </div>

            <div>

              <label className="block text-sm font-medium mb-2">
                Status
              </label>

              <select
                value={formData.isActive.toString()}
                onChange={handleSelect}
                className="w-full rounded-xl border px-4 py-3 focus:ring-2 focus:ring-indigo-500 outline-none"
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

        </section>

        {/* Footer */}

        <div className="border-t pt-8 flex justify-end gap-4">

          <Link
            href="/super-admin/hospitals"
            className="rounded-xl border px-6 py-3 hover:bg-gray-100 transition"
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
              : "Create Hospital"}
          </button>

        </div>

      </form>

    </div>
  );
}