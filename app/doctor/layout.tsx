// src/app/doctor/layout.tsx

import DoctorSidebar from "@/components/layout/doctor-sidebar";

export default function DoctorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 antialiased selection:bg-indigo-500/10">
      {/* Renders your master full-width top Navbar layout 
        and the fixed left side navigation panel together 
      */}
      <DoctorSidebar />

      {/* CRITICAL OFFSETS WRAPPER:
        - pt-16: Pushes all child pages down 4rem to clear the fixed top navbar header.
        - pl-64: Pushes child pages right 16rem to perfectly sit flush with the side menu.
      */}
      <div className="pt-16 pl-64 min-h-[calc(100vh-4rem)] flex flex-col">
        <main className="flex-1 p-6 md:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}