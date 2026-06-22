"use client";

import DoctorStats from "@/components/doctor/doctor-stats";
import UpcomingAppointments from "@/components/doctor/upcoming-appointments";
import AppointmentChart from "@/components/doctor/appointment-chart";
import RecentAppointments from "@/components/doctor/recent-appointments";
import MiniStats from "@/components/doctor/mini-stats";
import AvailabilityCard from "@/components/doctor/availability-card";
import AppointmentStatusChart from "@/components/doctor/appointment-status-chart";
import TopPatients from "@/components/doctor/top-patients";

export default function DoctorDashboardPage() {

 return (
    <div className=" w-full space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-2xl border bg-card p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        
        <div>
          <h1 className="text-4xl font-bold tracking-tight">
            Doctor Dashboard
          </h1>

        </div>

        <div className="flex flex-wrap gap-3">
          

          <button className="rounded-xl bg-primary px-5 py-3 text-primary-foreground">
            + New Appointment
          </button>

          <button className="rounded-xl border px-5 py-3">
            Schedule Availability
          </button>
        </div>
      </div>

      <DoctorStats />

      <div className="grid gap-6 xl:grid-cols-3">
        <UpcomingAppointments />

        <div className="xl:col-span-2">
          <AppointmentChart />
        </div>
      </div>

      <MiniStats />
      <RecentAppointments />
      <div className="grid gap-6 xl:grid-cols-3">
        <AvailabilityCard />
        <AppointmentStatusChart />
        <TopPatients />
      </div>
    </div>
  );
}