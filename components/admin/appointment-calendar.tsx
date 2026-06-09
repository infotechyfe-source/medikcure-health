export default function AppointmentCalendar() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold">
          Appointments
        </h2>

        <select className="rounded border px-3 py-2">
          <option>All Type</option>
        </select>
      </div>

      <div className="flex justify-center">
        <input
          type="date"
          className="rounded-lg border p-3"
        />
      </div>

      <div className="mt-6 rounded-xl bg-slate-50 p-6 text-center">
        <h3 className="font-semibold">
          Today's Appointments
        </h3>

        <p className="mt-2 text-3xl font-bold text-indigo-600">
          28
        </p>
      </div>
    </div>
  );
}