"use client";

import { ReactNode } from "react";
import { redirect } from "next/navigation";

import Navbar from "@/components/layout/Navbar";
import SuperAdminSidebar from "@/components/super-admin/SuperAdminSidebar";

interface LayoutProps {
  children: ReactNode;
}

export default function SuperAdminLayout({
  children,
}: LayoutProps) {
  // Get logged in user
  const user =
    typeof window !== "undefined"
      ? JSON.parse(
          localStorage.getItem("user") ||
            sessionStorage.getItem("user") ||
            "null"
        )
      : null;

  // Protect Route
  if (!user) {
    redirect("/login");
  }

  if (user.role !== "SUPER_ADMIN") {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-background flex">

      {/* Sidebar */}
      <SuperAdminSidebar />

      {/* Right Section */}
      <div className="flex flex-col flex-1 overflow-hidden">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto bg-slate-50 dark:bg-slate-950 p-6">
          {children}
        </main>

      </div>
    </div>
  );
}