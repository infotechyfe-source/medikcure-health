import DoctorStats from "@/components/doctor/doctor-stats";
import UpcomingAppointments from "@/components/doctor/upcoming-appointments";
import AppointmentChart from "@/components/doctor/appointment-chart";

export default function DoctorDashboardPage() {
  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold">
            Doctor Dashboard
          </h1>
          <p className="text-gray-500">
            Welcome back, Dr. John Smith
          </p>
        </div>

        <div className="flex gap-3">
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-white">
            + New Appointment
          </button>

          <button className="rounded-lg border px-4 py-2">
            Schedule Availability
          </button>
        </div>
      </div>

      {/* Stats */}
      <DoctorStats />

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <UpcomingAppointments />
        </div>

        <div className="lg:col-span-2">
          <AppointmentChart />
        </div>
      </div>
    </div>
  );
}