import AdminStats from "@/components/admin/admin-stats";
import AppointmentStatistics from "@/components/admin/appointment-statistics";
import AppointmentCalendar from "@/components/admin/appointment-calendar";

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6 p-6 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-3xl font-bold text-slate-900">
          Admin Dashboard
        </h1>

        <div className="flex gap-3">
          <button className="rounded-lg bg-indigo-600 px-5 py-3 text-white font-medium hover:bg-indigo-700">
            + New Appointment
          </button>

          <button className="rounded-lg border bg-white px-5 py-3">
            Schedule Availability
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <AdminStats />

      {/* Charts Section */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <AppointmentStatistics />
        </div>

        <div>
          <AppointmentCalendar />
        </div>
      </div>
    </div>
  );
}