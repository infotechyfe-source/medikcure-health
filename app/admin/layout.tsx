import AdminSidebar from "@/components/layout/admin-sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Sidebar */}
      <AdminSidebar />

      {/* Main Content */}
      <main className="ml-72 mt-16 min-h-[calc(100vh-4rem)] overflow-y-auto bg-slate-50">

        <div className="p-6 lg:p-8">
          {children}
        </div>

      </main>

    </div>
  );
}