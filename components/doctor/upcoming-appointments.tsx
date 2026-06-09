// components/doctor/upcoming-appointments.tsx

export default function UpcomingAppointments() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-bold">
          Upcoming Appointments
        </h2>

        <select className="rounded border px-3 py-2">
          <option>Today</option>
          <option>Tomorrow</option>
        </select>
      </div>

      <div className="space-y-4">
        <div className="rounded-xl border p-4">
          <h3 className="font-semibold">
            Andrew Billard
          </h3>

          <p className="text-sm text-gray-500">
            #AP455698
          </p>

          <div className="mt-4 space-y-2 text-sm">
            <p>Department: Cardiology</p>
            <p>Type: Online Consultation</p>
            <p>06:30 PM</p>
          </div>
        </div>

        <div className="rounded-xl border p-4">
          <h3 className="font-semibold">
            Emma Watson
          </h3>

          <p className="text-sm text-gray-500">
            #AP455699
          </p>

          <div className="mt-4 space-y-2 text-sm">
            <p>Department: Neurology</p>
            <p>Type: Physical Visit</p>
            <p>08:00 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}