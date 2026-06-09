"use client";

import { useState } from "react";
import { Building2, User, Mail, Lock } from "lucide-react";

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl rounded-2xl bg-white shadow-xl border">
        <div className="grid md:grid-cols-2">
          
          {/* Left Side */}
          <div className="bg-blue-600 text-white p-10 rounded-l-2xl">
            <h1 className="text-4xl font-bold mb-4">
              MediKureHealth
            </h1>

            <p className="text-blue-100">
              Complete Hospital Management System
              for modern healthcare organizations.
            </p>

            <div className="mt-10 space-y-4">
              <div>✓ Appointment Management</div>
              <div>✓ Billing & Payments</div>
              <div>✓ Pharmacy Management</div>
              <div>✓ Laboratory Module</div>
              <div>✓ Multi Hospital SaaS</div>
            </div>
          </div>

          {/* Right Side */}
          <div className="p-8">
            <h2 className="text-2xl font-bold mb-6">
              Register Hospital
            </h2>

            <form className="space-y-4">

              <div>
                <label className="text-sm font-medium">
                  Hospital Name
                </label>

                <div className="relative mt-1">
                  <Building2
                    className="absolute left-3 top-3"
                    size={18}
                  />

                  <input
                    className="w-full border rounded-lg pl-10 p-3"
                    placeholder="Apollo Hospital"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Hospital Email
                </label>

                <div className="relative mt-1">
                  <Mail
                    className="absolute left-3 top-3"
                    size={18}
                  />

                  <input
                    type="email"
                    className="w-full border rounded-lg pl-10 p-3"
                    placeholder="hospital@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Admin Name
                </label>

                <div className="relative mt-1">
                  <User
                    className="absolute left-3 top-3"
                    size={18}
                  />

                  <input
                    className="w-full border rounded-lg pl-10 p-3"
                    placeholder="John Smith"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Admin Email
                </label>

                <input
                  type="email"
                  className="w-full border rounded-lg p-3 mt-1"
                  placeholder="admin@example.com"
                />
              </div>

              <div>
                <label className="text-sm font-medium">
                  Password
                </label>

                <div className="relative mt-1">
                  <Lock
                    className="absolute left-3 top-3"
                    size={18}
                  />

                  <input
                    type="password"
                    className="w-full border rounded-lg pl-10 p-3"
                    placeholder="********"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium">
                  Subscription Plan
                </label>

                <select className="w-full border rounded-lg p-3 mt-1">
                  <option>Starter</option>
                  <option>Professional</option>
                  <option>Enterprise</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-lg"
              >
                Register Hospital
              </button>

              <p className="text-center text-sm text-gray-500">
                Already have an account?
                <a
                  href="/login"
                  className="text-blue-600 ml-1"
                >
                  Login
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}