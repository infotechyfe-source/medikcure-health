// components/doctor/doctor-stats.tsx

const stats = [
  {
    title: "Total Appointments",
    value: "658",
    growth: "+95%",
  },
  {
    title: "Online Consultations",
    value: "125",
    growth: "-15%",
  },
  {
    title: "Cancelled Appointments",
    value: "35",
    growth: "+45%",
  },
];

export default function DoctorStats() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {stats.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl border bg-white p-6 shadow-sm"
        >
          <p className="text-gray-500">
            {item.title}
          </p>

          <div className="mt-3 flex items-center gap-3">
            <h2 className="text-4xl font-bold">
              {item.value}
            </h2>

            <span className="rounded bg-green-100 px-2 py-1 text-xs text-green-700">
              {item.growth}
            </span>
          </div>

          <div className="mt-4 h-16 rounded bg-slate-50" />
        </div>
      ))}
    </div>
  );
}