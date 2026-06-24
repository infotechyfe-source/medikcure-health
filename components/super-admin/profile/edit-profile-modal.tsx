"use client";

import { useEffect, useState } from "react";
import {
  X,
  Save,
  User,
  Mail,
  Phone,
  Image as ImageIcon,
} from "lucide-react";

interface Profile {
  id: number;
  fullName: string;
  email: string;
  phone: string | null;
  profileImage: string | null;
}

interface Props {
  open: boolean;
  onClose: () => void;
  profile: Profile;
  onSuccess: () => void;
}

export default function EditProfileModal({
  open,
  onClose,
  profile,
  onSuccess,
}: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    profileImage: "",
  });

  useEffect(() => {
    if (profile && open) {
      setFormData({
        fullName: profile.fullName || "",
        email: profile.email || "",
        phone: profile.phone || "",
        profileImage: profile.profileImage || "",
      });
    }
  }, [profile, open]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const { name, value } = e.target;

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
        "/api/super-admin/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update profile."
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

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">

      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">

        {/* Header */}

        <div className="flex items-center justify-between border-b p-6">

          <div>

            <h2 className="text-2xl font-bold">
              Edit Profile
            </h2>

            <p className="mt-1 text-slate-500">
              Update your personal information.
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
          className="space-y-6 p-8"
        >

          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">
              {error}
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">

            {/* Full Name */}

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
                  className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

            {/* Email */}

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
                  className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>
                        {/* Phone */}

            <div>

              <label className="mb-2 block text-sm font-medium">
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
                  className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

            {/* Profile Image */}

            <div>

              <label className="mb-2 block text-sm font-medium">
                Profile Image URL
              </label>

              <div className="relative">

                <ImageIcon className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />

                <input
                  type="text"
                  name="profileImage"
                  value={formData.profileImage}
                  onChange={handleChange}
                  placeholder="https://example.com/profile.jpg"
                  className="w-full rounded-xl border py-3 pl-11 pr-4 outline-none focus:ring-2 focus:ring-indigo-500"
                />

              </div>

            </div>

          </div>

          {/* Profile Preview */}

          <div className="rounded-xl border bg-slate-50 p-5">

            <h3 className="mb-4 font-semibold">
              Profile Preview
            </h3>

            <div className="flex items-center gap-4">

              <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-indigo-100">

                {formData.profileImage ? (

                  <img
                    src={formData.profileImage}
                    alt="Profile Preview"
                    className="h-full w-full object-cover"
                  />

                ) : (

                  <User className="h-10 w-10 text-indigo-600" />

                )}

              </div>

              <div>

                <h4 className="text-lg font-semibold">
                  {formData.fullName || "Your Name"}
                </h4>

                <p className="text-slate-500">
                  {formData.email || "your@email.com"}
                </p>

                <p className="text-sm text-slate-400">
                  {formData.phone || "No phone number"}
                </p>

              </div>

            </div>

          </div>

          {/* Footer */}

          <div className="flex justify-end gap-3 border-t pt-6">

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border px-6 py-3 hover:bg-slate-100 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              <Save size={18} />

              {loading
                ? "Saving..."
                : "Save Changes"}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}