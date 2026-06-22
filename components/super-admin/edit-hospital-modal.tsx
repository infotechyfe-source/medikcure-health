"use client";

import { useEffect, useState } from "react";
import {
  X,
  Save,
  Building2,
  Mail,
  Phone,
  Globe,
  MapPin,
} from "lucide-react";

interface Hospital {
  id: number;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  country: string | null;
  postalCode: string | null;
  website: string | null;
  logo: string | null;
  licenseNumber: string | null;
  gstNumber: string | null;
  isActive: boolean;
}

interface Props {
  open: boolean;
  onClose: () => void;
  hospital: Hospital | null;
  onSuccess: () => void;
}

export default function EditHospitalModal({
  open,
  onClose,
  hospital,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    country: "",
    postalCode: "",
    website: "",
    logo: "",
    licenseNumber: "",
    gstNumber: "",
    isActive: true,
  });

  useEffect(() => {
    if (!hospital) return;

    setFormData({
      name: hospital.name || "",
      email: hospital.email || "",
      phone: hospital.phone || "",
      address: hospital.address || "",
      city: hospital.city || "",
      state: hospital.state || "",
      country: hospital.country || "",
      postalCode: hospital.postalCode || "",
      website: hospital.website || "",
      logo: hospital.logo || "",
      licenseNumber: hospital.licenseNumber || "",
      gstNumber: hospital.gstNumber || "",
      isActive: hospital.isActive,
    });
  }, [hospital]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) => {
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
  };

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    if (!hospital) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/super-admin/hospitals/${hospital.id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Unable to update hospital."
        );
      }

      onSuccess();

      onClose();

    } catch (err: any) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }

  if (!open || !hospital) return null;

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">

      <div className="w-full max-w-5xl rounded-2xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">

          <div>

            <h2 className="text-2xl font-bold">
              Edit Hospital
            </h2>

            <p className="text-slate-500 mt-1">
              Update hospital information.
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
            <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-600">
              {error}
            </div>
          )}

          {/* Hospital Information */}

          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Hospital Information
            </h3>

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Hospital Name
                </label>

                <div className="relative">

                  <Building2 className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <input
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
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
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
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
                    className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                </div>

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Website
                </label>

                <div className="relative">

                  <Globe className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <input
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                </div>

              </div>

                            {/* Address */}

              <div className="md:col-span-2">

                <label className="mb-2 block text-sm font-medium">
                  Address
                </label>

                <div className="relative">

                  <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                  <textarea
                    rows={4}
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full resize-none rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
                  />

                </div>

              </div>

            </div>

          </div>

          {/* Location */}

          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Location
            </h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

              <div>

                <label className="mb-2 block text-sm font-medium">
                  City
                </label>

                <input
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  State
                </label>

                <input
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Country
                </label>

                <input
                  name="country"
                  value={formData.country}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Postal Code
                </label>

                <input
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

          </div>

          {/* Registration */}

          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Registration Details
            </h3>

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label className="mb-2 block text-sm font-medium">
                  License Number
                </label>

                <input
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

              <div>

                <label className="mb-2 block text-sm font-medium">
                  GST Number
                </label>

                <input
                  name="gstNumber"
                  value={formData.gstNumber}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

          </div>

          {/* Other */}

          <div>

            <h3 className="mb-5 text-lg font-semibold">
              Other Information
            </h3>

            <div className="grid md:grid-cols-2 gap-6">

              <div>

                <label className="mb-2 block text-sm font-medium">
                  Logo URL
                </label>

                <input
                  name="logo"
                  value={formData.logo}
                  onChange={handleChange}
                  className="w-full rounded-xl border px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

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
              className="rounded-xl border px-6 py-3 hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              <Save size={18} />

              {loading
                ? "Updating..."
                : "Update Hospital"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}