const stats = [
  {
    title: "Doctors",
    value: "247",
    growth: "+95%",
    color: "bg-blue-600",
  },
  {
    title: "Patients",
    value: "4178",
    growth: "+25%",
    color: "bg-red-500",
  },
  {
    title: "Appointments",
    value: "12178",
    growth: "-15%",
    color: "bg-sky-500",
  },
  {
    title: "Revenue",
    value: "$55,1240",
    growth: "+25%",
    color: "bg-green-500",
  },
];

export default function AdminStats() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.title}
          className="rounded-2xl bg-white p-6 shadow-sm border"
        >
          <div className="flex justify-between">
            <div>
              <p className="text-gray-500">
                {item.title}
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                {item.value}
              </h2>
            </div>

            <div
              className={`h-14 w-14 rounded-full ${item.color}`}
            />
          </div>

          <div className="mt-4">
            <span className="rounded bg-green-100 px-2 py-1 text-sm text-green-700">
              {item.growth}
            </span>

            <span className="ml-2 text-gray-500">
              in last 7 Days
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}