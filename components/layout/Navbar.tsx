"use client";

import * as React from "react";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Search, Calendar, Settings, Moon, Sun, BellRing, Command, User, CreditCard, LogOut, Bell, Clock, X, } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";

interface User {
  id: number;
  fullName: string;
  email: string;
  role: string;
}

const LATEST_NOTIFICATIONS = [
  {
    id: "n1",
    user: {
      name: "Dr. Smith",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80",
    },
    message: <>updated the <strong className="font-bold text-slate-800">surgery</strong> schedule.</>,
    time: "4 min ago",
    unread: false,
  },
  {
    id: "n2",
    user: {
      name: "Dr. Patel",
      avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=120&q=80",
    },
    message: <>completed a <strong className="font-bold text-slate-800">follow-up</strong> report for patient <strong className="font-bold text-slate-800">Emily</strong>.</>,
    time: "8 min ago",
    unread: true,
  },
  {
    id: "n3",
    user: {
      name: "Emily",
      avatar: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&w=120&q=80",
    },
    message: <>booked an appointment with <strong className="font-bold text-slate-800">Dr. Patel</strong> for April 15.</>,
    time: "15 min ago",
    unread: false,
  },
  {
    id: "n4",
    user: {
      name: "Amelia",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
    },
    message: <>completed the pre-visit health questionnaire.</>,
    time: "32 min ago",
    unread: false,
  },
  {
    id: "n5",
    user: {
      name: "Wick",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    },
    message: <>booked an appointment with <strong className="font-bold text-slate-800">Dr. Smith</strong> for April 12.</>,
    time: "1 hr ago",
    unread: false,
  },
];

export default function DashboardNavbar() {

  const { theme, setTheme } = useTheme();
  const [user, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);
  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const roleNames = {
    SUPER_ADMIN: "Super Admin",
    HOSPITAL_ADMIN: "Hospital Admin",
    DOCTOR: "Doctor",
    NURSE: "Nurse",
    PATIENT: "Patient",
  };
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotifyOpen, setIsNotifyOpen] = useState(false);
  const [isNotifyEnabled, setIsNotifyEnabled] = useState(false);
  const [notifications, setNotifications] = useState(LATEST_NOTIFICATIONS);
  const profileContainerRef = useRef<HTMLDivElement>(null);
  const notifyContainerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleOutsideInteraction(event: MouseEvent) {
      if (profileContainerRef.current && !profileContainerRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false);
      }
      if (notifyContainerRef.current && !notifyContainerRef.current.contains(event.target as Node)) {
        setIsNotifyOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideInteraction);
    return () => document.removeEventListener("mousedown", handleOutsideInteraction);
  }, []);

  useEffect(() => {
    const localUser = localStorage.getItem("user");
    const sessionUser = sessionStorage.getItem("user");

    const storedUser = localUser || sessionUser;

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    setLoadingUser(false);
  }, []);

  // Dismiss a specific notification line row item
  const dismissNotification = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications(prev => prev.filter(item => item.id !== id));
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleLogout = () => {
    localStorage.removeItem("user");
    sessionStorage.removeItem("user");

    document.cookie =
      "isLoggedIn=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";

    router.push("/login");
  };

  return (
    <header className="w-full bg-background border-b border-border flex items-center justify-between h-16 antialiased select-none z-30 relative">

      {/* LEFT BRANDING PANEL */}
      <div className="w-64 min-w-[256px] h-full border-r border-border px-5 flex items-center justify-between bg-card">
        <Link href="/dashboard" className="flex items-center gap-2.5 group">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 shadow-sm shadow-indigo-600/10">
            <div className="absolute w-4 h-1 bg-white rounded-full" />
            <div className="absolute h-4 w-1 bg-white rounded-full" />
          </div>
          <span className="text-xl font-bold tracking-tight text-foreground">
            MediKure<span className="text-indigo-600">Health</span>
          </span>
        </Link>
      </div>

      {/* RIGHT NAVIGATION ACTIONS PANEL */}
      <div className="flex-1 h-full px-6 flex items-center justify-between gap-4 bg-background">

        {/* Global Search Component */}
        <div className="w-full max-w-70">
          <div className="relative flex items-center group cursor-pointer">
            <Search className="absolute left-3 h-4 w-4 text-slate-400 group-hover:text-slate-500 transition-colors" />
            <input
              type="text"
              placeholder="Search"
              readOnly
              className="w-full rounded-lg border border-border bg-muted pl-9 pr-9 py-1.5 text-sm text-foreground placeholder:text-muted-foreground outline-none"
            />
            <div className="absolute right-2.5 px-1.5 py-0.5 rounded border border-slate-200 bg-white shadow-2xs flex items-center text-[10px] text-slate-400 font-sans font-medium gap-0.5">
              <Command className="h-2.5 w-2.5" />
              <span>K</span>
            </div>
          </div>
        </div>

        {/* Action Widgets Utilities Segment */}
        <div className="flex items-center gap-4">

          <button className="relative overflow-hidden rounded-lg bg-linear-to-r from-blue-700 via-indigo-600 to-teal-500 px-4 py-2 text-xs font-bold text-white shadow-sm hover:opacity-95 active:scale-98 transition-all tracking-wide uppercase">
            AI Assistance
          </button>

          <div className="h-4 w-px bg-slate-200/80 mx-1 hidden sm:block" />

          {/* Core Interactive Action Circle Icons */}
          <div className="flex items-center gap-2">
            <button title="calender" className="h-9 w-9 rounded-full border border-slate-100 bg-white flex items-center justify-center text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all focus:outline-none relative">
              <Calendar className="h-4 w-4" />
            </button>

            <Link
              href="/settings"
              className={`h-9 w-9 rounded-full border flex items-center justify-center transition-all focus:outline-none border-border bg-card text-foreground hover:bg-accent`}
              onClick={() => {
                setIsProfileOpen(false); // Cleanly collapse profile dropdown if open
                setIsNotifyOpen(false);  // Cleanly collapse notifications dropdown if open
              }}
              title="Account Settings"
            >
              <Settings className="h-4 w-4" />
            </Link>

            <button
              onClick={toggleTheme}
              className="h-9 w-9 rounded-full border border-border bg-card flex items-center justify-center text-foreground hover:bg-accent transition-all">
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            {/* --- SYSTEM NOTIFICATIONS DROPDOWN ANCHOR --- */}
            <div className="relative" ref={notifyContainerRef}>
              <button
                onClick={() => {
                  setIsNotifyOpen(!isNotifyOpen);
                  setIsProfileOpen(false); // Cleanly collapse profile if open
                }}
                className={`h-9 w-9 rounded-full border flex items-center justify-center transition-all focus:outline-none relative ${isNotifyOpen ? "bg-slate-50 text-indigo-600 border-indigo-100" : "border-border bg-card text-slate-600 hover:bg-slate-50"
                  }`}
              >
                <BellRing className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white animate-pulse" />
                )}
              </button>

              {/* NOTIFICATION OVERLAY CARD: Styled matching Screenshot (236).png */}
              {isNotifyOpen && (
                <div className="absolute right-0 mt-3.5 w-90 rounded-2xl border border-slate-200/70 bg-card shadow-[0_12px_45px_rgba(0,0,0,0.09)] overflow-hidden z-50 transform origin-top-right transition-all animate-in fade-in slide-in-from-top-2 duration-150 flex flex-col">

                  {/* Dropdown Header Section */}
                  <div className="px-5 py-4 border-b border-border bg-white flex items-center justify-between">
                    <h3 className="text-[17px] font-bold text-slate-800 tracking-tight">
                      Notifications
                    </h3>
                  </div>

                  {/* Scrollable Feed Container showing the 5 latest items */}
                  <div className="max-h-87.5 overflow-y-auto divide-y divide-slate-50 scrollbar-thin">
                    {notifications.length === 0 ? (
                      <div className="py-12 text-center text-slate-400 text-xs font-semibold">
                        No recent updates available.
                      </div>
                    ) : (
                      notifications.map((item) => (
                        <div
                          key={item.id}
                          className={`p-4 flex items-start gap-3.5 transition-all relative group cursor-pointer ${item.unread ? "bg-slate-50/60" : "bg-card hover:bg-slate-50/40"
                            }`}
                        >
                          <div className="h-11 w-11 overflow-hidden rounded-full border border-border bg-slate-50 shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.user.avatar} alt={item.user.name} className="h-full w-full object-cover" />
                          </div>

                          <div className="flex-1 min-w-0 space-y-1">
                            <p className="text-[13.5px] leading-relaxed text-slate-500 font-normal">
                              <span className="font-bold text-slate-800 tracking-tight mr-1">{item.user.name}</span>
                              {item.message}
                            </p>
                            <div className="flex items-center gap-1.5 text-slate-400 text-[11px] font-medium">
                              <Clock className="h-3 w-3 text-slate-300" />
                              <span>{item.time}</span>
                            </div>
                          </div>

                          <div className="flex items-center justify-end gap-2 self-center h-5">
                            {item.unread && <span className="h-2 w-2 rounded-full bg-red-500 shrink-0 block" />}
                            <button title="close"
                              onClick={(e) => dismissNotification(item.id, e)}
                              className="text-slate-300 hover:text-slate-600 rounded p-0.5 opacity-0 group-hover:opacity-100 transition-all duration-150"
                            >
                              <X className="h-3.5 w-3.5 stroke-[2.5]" />
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Action Link Footer directing out to /dashboard/notifications */}
                  <Link
                    href="/notifications"
                    onClick={() => setIsNotifyOpen(false)}
                    className="w-full bg-white border-t border-slate-100 text-center py-3.5 text-[13.5px] font-bold text-slate-600 hover:text-indigo-600 hover:bg-slate-50/50 transition-all block tracking-wide underline decoration-slate-300 decoration-1 underline-offset-4"
                  >
                    View All Notifications
                  </Link>
                </div>
              )}
            </div>
          </div>

          {loadingUser ? (
            <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse" />
          ) : user ? (
            <div className="relative pl-1" ref={profileContainerRef}>
              <button
                onClick={() => {
                  setIsProfileOpen(!isProfileOpen);
                  setIsNotifyOpen(false); // Cleanly collapse notifications if open
                }}
                className="h-9 w-9 overflow-hidden rounded-full border border-slate-200/80 bg-slate-100 shadow-sm flex items-center justify-center cursor-pointer hover:ring-4 hover:ring-indigo-50 active:scale-95 transition-all duration-200 focus:outline-none"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                    user?.fullName || "User"
                  )}&background=4f46e5&color=fff`}
                  alt={user?.fullName || "User"}
                  className="h-full w-full object-cover"
                />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-3.5 w-72.5 rounded-2xl border border-slate-200/70 bg-white shadow-[0_12px_40px_rgba(0,0,0,0.08)] p-4 flex flex-col gap-1 z-50 transform origin-top-right transition-all animate-in fade-in slide-in-from-top-2 duration-150">

                  <div className="w-full flex items-center gap-3.5 bg-slate-50/70 border border-slate-100/40 rounded-xl p-3.5 mb-2.5">
                    <div className="h-12 w-12 overflow-hidden rounded-full bg-slate-200 border border-slate-100 shadow-2xs shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                          user?.fullName || "User"
                        )}&background=4f46e5&color=fff`}
                        alt={user?.fullName || "User"}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <h4 className="text-[15px] font-bold text-slate-800 tracking-tight leading-snug truncate">
                        {user?.fullName}
                      </h4>
                      <span className="text-[13px] font-medium text-slate-400 mt-0.5 leading-none">
                        {user && roleNames[user.role as keyof typeof roleNames]}
                      </span>
                    </div>
                  </div>

                  <Link
                    href="/dashboard/profile"
                    onClick={() => setIsProfileOpen(false)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50/80 transition-all group"
                  >
                    <User className="h-4.5 w-4.5 text-slate-400 group-hover:text-slate-500 transition-colors" />
                    <span>Profile Settings</span>
                  </Link>

                  <Link
                    href="/dashboard/settings"
                    onClick={() => setIsProfileOpen(false)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50/80 bg-slate-50/40 border border-slate-100/30 transition-all group"
                  >
                    <Settings className="h-[18px] w-[18px] text-slate-400 group-hover:text-slate-500 transition-colors" />
                    <span>Account Settings</span>
                  </Link>

                  <div
                    onClick={() => setIsNotifyEnabled(!isNotifyEnabled)}
                    className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50/80 transition-all group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <Bell className="h-[18px] w-[18px] text-slate-400 group-hover:text-slate-500 transition-colors" />
                      <span>Notifications</span>
                    </div>
                    <div className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-200 cursor-pointer ${isNotifyEnabled ? "bg-indigo-600" : "bg-slate-200"}`}>
                      <div className={`bg-white w-4 h-4 rounded-full shadow-xs transform duration-200 ease-in-out ${isNotifyEnabled ? "translate-x-4" : "translate-x-0"}`} />
                    </div>
                  </div>

                  <Link
                    href="/dashboard/transactions"
                    onClick={() => setIsProfileOpen(false)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50/80 transition-all group"
                  >
                    <CreditCard className="h-[18px] w-[18px] text-slate-400 group-hover:text-slate-500 transition-colors" />
                    <span>Transactions</span>
                  </Link>

                  <div className="h-px bg-slate-100 my-2.5 w-full" />

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14px] font-bold text-rose-500 hover:bg-rose-50/60 transition-all focus:outline-none group text-left"
                  >
                    <LogOut className="h-[18px] w-[18px] text-rose-400 group-hover:text-rose-500 group-hover:translate-x-0.5 transition-all" />
                    <span>Log Out</span>
                  </button>

                </div>
              )}
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 transition"
            >
              Login
            </Link>
          )}

        </div>
      </div>
    </header>
  );
}