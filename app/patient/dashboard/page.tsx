// src/app/patient/dashboard/page.tsx

import DashboardStats from "../../../components/patient/dashboard-stats";
import DoctorsList from "../../../components/patient/doctors-list";
import PrescriptionsList from "../../../components/patient/prescriptions-list";
import RecentActivity from "../../../components/patient/recent-activity";
import PatientVitals from "../../../components/patient/patient-vitals";
import ConsultationChart from "../../../components/patient/consultation-chart";
import RecentTransactions from "../../../components/patient/recent-transactions";
import RecentAppointments from "../../../components/patient/recent-appointments";

export default function PatientDashboardPage() {
  return (
    <div className="space-y-6 bg-muted/30 min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold tracking-tight">
          Patient Dashboard
        </h1>

        <button className="rounded-lg bg-primary px-4 py-2 text-white font-medium hover:opacity-90">
          + New Appointment
        </button>
      </div>

      {/* Stats */}
      <DashboardStats />

      {/* Doctors / Prescriptions / Activity */}
      <div className="grid gap-6 lg:grid-cols-3">
        <DoctorsList />
        <PrescriptionsList />
        <RecentActivity />
      </div>

      {/* Vitals */}
      <PatientVitals />

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ConsultationChart />
        <RecentTransactions />
      </div>

      {/* Appointments Table */}
      <RecentAppointments />
    </div>
  );
}