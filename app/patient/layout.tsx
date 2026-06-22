import PatientSidebar from "../../components/layout/patient-sidebar";

export default function Layout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      
      <PatientSidebar />
    
      <div className="pt-16 pl-64">
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}