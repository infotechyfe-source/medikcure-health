"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  Users,
  UserCog,
  Settings,
  FileBarChart2,
  ChevronDown,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useState, useEffect } from "react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/super-admin",
  },
  {
    title: "Hospitals",
    icon: Building2,
    children: [
      {
        title: "All Hospitals",
        href: "/super-admin/hospitals",
      },
      {
        title: "Create Hospital",
        href: "/super-admin/hospitals/create",
      },
    ],
  },
  {
    title: "Hospital Admins",
    icon: UserCog,
    href: "/super-admin/hospital-admins",
  },
  {
    title: "Users",
    icon: Users,
    href: "/super-admin/users",
  },
  {
    title: "Reports",
    icon: FileBarChart2,
    href: "/super-admin/reports",
  },
  {
    title: "Settings",
    icon: Settings,
    href: "/super-admin/settings",
  },
];

export default function SuperAdminSidebar() {
  const pathname = usePathname();

  const [openMenu, setOpenMenu] = useState("Hospitals");

  useEffect(() => {
    if (pathname.startsWith("/super-admin/hospitals")) {
      setOpenMenu("Hospitals");
    }
  }, [pathname]);

  return (
    <aside className="w-72 h-screen sticky top-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col">

      {/* Logo */}
      <div className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center px-6">
        <Link
          href="/super-admin"
          className="flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-lg">
            M
          </div>

          <div>
            <h2 className="font-bold text-lg text-slate-900 dark:text-white">
              MediKure
            </h2>

            <p className="text-xs text-slate-500">
              Super Admin
            </p>
          </div>
        </Link>
      </div>

      {/* Menu */}
      <div className="flex-1 overflow-y-auto py-5 px-4">

        <p className="text-xs uppercase text-slate-400 font-semibold tracking-widest mb-3 px-2">
          MAIN MENU
        </p>

        <div className="space-y-2">

          {menuItems.map((item) => {

            if (item.children) {
              const opened = openMenu === item.title;

              return (
                <div key={item.title}>

                  <button
                    onClick={() =>
                      setOpenMenu(
                        opened ? "" : item.title
                      )
                    }
                    className="w-full flex items-center justify-between px-3 py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                  >
                    <div className="flex items-center gap-3">

                      <item.icon
                        className="w-5 h-5 text-slate-500"
                      />

                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        {item.title}
                      </span>
                    </div>

                    {opened ? (
                      <ChevronDown size={18} />
                    ) : (
                      <ChevronRight size={18} />
                    )}
                  </button>

                  {opened && (
                    <div className="ml-11 mt-2 space-y-1">

                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className={`block rounded-lg px-3 py-2 text-sm transition ${
                            pathname === child.href
                              ? "bg-indigo-600 text-white"
                              : "text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 dark:text-slate-300"
                          }`}
                        >
                          {child.title}
                        </Link>
                      ))}

                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition ${
                  pathname === item.href
                    ? "bg-indigo-600 text-white"
                    : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300"
                }`}
              >
                <item.icon className="w-5 h-5" />

                <span className="font-medium">
                  {item.title}
                </span>
              </Link>
            );
          })}

        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-200 dark:border-slate-800 p-4">

        <button
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-600 py-3 transition"
        >
          <LogOut size={18} />

          Logout
        </button>

      </div>
    </aside>
  );
}