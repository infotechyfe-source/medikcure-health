"use client";

import DoctorSidebar from "@/components/layout/doctor-sidebar";
import {
  SidebarProvider,
  useSidebar,
} from "@/components/doctor/sidebar-context";

function DoctorLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const { collapsed } = useSidebar();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-background antialiased">
      <DoctorSidebar />

      <div
        className={`
          pt-16
          min-h-screen
          transition-all
          duration-300
          ease-in-out
          ${collapsed ? "pl-[80px]" : "pl-64"}
        `}
      >
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <DoctorLayoutContent>
        {children}
      </DoctorLayoutContent>
    </SidebarProvider>
  );
}