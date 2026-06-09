import PatientSidebar from "@/components/layout/patient-sidebar";

export default function Layout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* 
        Renders the full-width top Navbar banner 
        and pinned left side-navigation menus smoothly 
      */}
      <PatientSidebar />
      
      {/* 
        CRITICAL FIX FOR THE GAP ISSUE:
        Pushes content down exactly 4rem (pt-16) to clear the top navbar,
        and pushes content right exactly 16rem (pl-64) to sit flush against the sidebar.
      */}
      <div className="pt-16 pl-64">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}