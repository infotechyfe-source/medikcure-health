// src/app/patient/dashboard/page.tsx

import DashboardStats from "@/components/patient/dashboard-stats";
import DoctorsList from "@/components/patient/doctors-list";
import PrescriptionsList from "@/components/patient/prescriptions-list";
import RecentActivity from "@/components/patient/recent-activity";

export default function PatientDashboardPage() {
  return (
    <div className="space-y-6 p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Patient Dashboard
        </h1>

        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
          + New Appointment
        </button>
      </div>

      <DashboardStats />

      <div className="grid gap-6 lg:grid-cols-3">
        <DoctorsList />
        <PrescriptionsList />
        <RecentActivity />
      </div>
    </div>
  );
}