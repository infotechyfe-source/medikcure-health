"use client";

import * as React from "react";
import { useState } from "react";
import {
  Calendar,
  Search,
  SlidersHorizontal,
  ChevronDown,
  Download,
  LayoutGrid,
  List,
  Plus,
  MoreVertical,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";

// Types for robustness & state safety
interface Appointment {
  id: string;
  dateTime: string;
  doctor: {
    name: string;
    specialty: string;
    avatar: string;
  };
  mode: "In-person" | "Online";
  status: "Checked Out" | "Checked In" | "Cancelled" | "Schedule" | "Confirmed";
}

const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: "apt-1",
    dateTime: "30 Apr 2025 - 09:30 AM",
    doctor: {
      name: "Dr.Alberto Ripley",
      specialty: "Cardiologist",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80",
    },
    mode: "In-person",
    status: "Checked Out",
  },
  {
    id: "apt-2",
    dateTime: "15 Apr 2025 - 11:20 AM",
    doctor: {
      name: "Dr.Susan Babin",
      specialty: "Orthopedic Surgeon",
      avatar: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&w=120&q=80",
    },
    mode: "Online",
    status: "Checked In",
  },
  {
    id: "apt-3",
    dateTime: "02 Apr 2025 - 08:15 AM",
    doctor: {
      name: "Dr.Carol Lam",
      specialty: "Pediatrician",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=120&q=80",
    },
    mode: "In-person",
    status: "Cancelled",
  },
  {
    id: "apt-4",
    dateTime: "27 Mar 2025 - 02:00 PM",
    doctor: {
      name: "Dr.Marsha Noland",
      specialty: "Gyneologist",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
    },
    mode: "In-person", // Screenshot shows an additional date string here, fallback to mode pattern
    status: "Schedule",
  },
  {
    id: "apt-5",
    dateTime: "12 Mar 2025 - 05:40 PM",
    doctor: {
      name: "Dr.Irma Armstrong",
      specialty: "Psychiatrist",
      avatar: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&w=120&q=80",
    },
    mode: "Online",
    status: "Confirmed",
  },
  {
    id: "apt-6",
    dateTime: "24 Feb 2025 - 09:20 AM",
    doctor: {
      name: "Dr.Ezra Belcher",
      specialty: "Neurosurgeon",
      avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=120&q=80",
    },
    mode: "In-person",
    status: "Cancelled",
  },
  {
    id: "apt-7",
    dateTime: "16 Feb 2025 - 11:40 AM",
    doctor: {
      name: "Dr.Glen Lentz",
      specialty: "Oncologist",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80",
    },
    mode: "Online",
    status: "Confirmed",
  }
];

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [sortBy, setSortBy] = useState("Recent");
  const ITEMS_PER_PAGE = 5;

  const [currentPage, setCurrentPage] = useState(1);

  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const stats = {
    total: appointments.length,
    confirmed: appointments.filter(
      (a) => a.status === "Confirmed"
    ).length,
    cancelled: appointments.filter(
      (a) => a.status === "Cancelled"
    ).length,
    upcoming: appointments.filter(
      (a) =>
        a.status === "Schedule" ||
        a.status === "Checked In"
    ).length,
  };

  const filteredAppointments = appointments
    .filter(
      (apt) =>
        apt.doctor.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase()) ||
        apt.doctor.specialty
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === "A-Z") {
        return a.doctor.name.localeCompare(
          b.doctor.name
        );
      }

      if (sortBy === "Status") {
        return a.status.localeCompare(
          b.status
        );
      }

      return 0;
    });

  const totalPages = Math.ceil(
    filteredAppointments.length /
    ITEMS_PER_PAGE
  );

  const paginatedAppointments =
    filteredAppointments.slice(
      (currentPage - 1) *
      ITEMS_PER_PAGE,
      currentPage * ITEMS_PER_PAGE
    );

  const updateStatus = (
    id: string,
    status: Appointment["status"]
  ) => {
    setAppointments((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status }
          : item
      )
    );

    setActiveDropdown(null);
  };

  const getStatusStyles = (status: Appointment["status"]) => {
    switch (status) {
      case "Checked Out":
        return "bg-purple-50 text-purple-600 dark:bg-purple-950/40 dark:text-purple-400";
      case "Checked In":
        return "bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-400";
      case "Cancelled":
        return "bg-rose-50 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400";
      case "Schedule":
        return "bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-400";
      case "Confirmed":
        return "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400";
      default:
        return "bg-slate-50 text-slate-600";
    }
  };

  return (
    <div className="w-full bg-background min-h-[calc(100vh-4rem)] p-6 antialiased select-none">
      <div className="max-w-[1600px] mx-auto space-y-6">

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">
              Total Appointments
            </p>
            <h3 className="mt-2 text-3xl font-bold">
              {stats.total}
            </h3>
          </div>

          <div className="rounded-2xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">
              Confirmed
            </p>
            <h3 className="mt-2 text-3xl font-bold text-emerald-600">
              {stats.confirmed}
            </h3>
          </div>

          <div className="rounded-2xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">
              Upcoming
            </p>
            <h3 className="mt-2 text-3xl font-bold text-blue-600">
              {stats.upcoming}
            </h3>
          </div>

          <div className="rounded-2xl border bg-card p-5">
            <p className="text-sm text-muted-foreground">
              Cancelled
            </p>
            <h3 className="mt-2 text-3xl font-bold text-rose-600">
              {stats.cancelled}
            </h3>
          </div>
        </div>

        {/* --- HEADER CONTROL ROW --- */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Appointment
          </h1>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            {/* Export Dropdown */}
            <button className="h-10 px-3.5 rounded-xl border border-border bg-card text-foreground hover:bg-accent text-[13.5px] font-semibold flex items-center gap-2 transition-all">
              <Download className="h-4 w-4 text-muted-foreground" />
              <span>Export</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
            </button>

            {/* Layout Toggle Segment Controls */}
            <div className="border border-border rounded-xl p-0.5 flex bg-muted shrink-0">
              <button
                onClick={() => setViewMode("list")}
                className={`p-1.5 rounded-lg transition-all ${viewMode === "list" ? "bg-card shadow-xs text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`p-1.5 rounded-lg transition-all ${viewMode === "grid" ? "bg-card shadow-xs text-foreground" : "text-muted-foreground hover:text-foreground"}`}
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
            </div>

            {/* New Appointment Primary Button Callout */}
            <button className="h-10 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[13.5px] font-bold flex items-center gap-1.5 shadow-sm shadow-indigo-600/10 transition-all active:scale-98">
              <Plus className="h-4 w-4 stroke-[2.5]" />
              <span>New Appointment</span>
            </button>
          </div>
        </div>

        {/* --- FILTER CONTROL UTILITIES ROW --- */}
        <div className="bg-card border border-border rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-2xs">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full md:max-w-2xl">

            {/* Pure Input Search bar */}
            <div className="relative flex items-center flex-1">
              <Search className="absolute left-3.5 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-10 pl-10 pr-4 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-muted-foreground"
              />
            </div>

            {/* Simulated Date Picker block from image */}
            <div className="h-10 px-3.5 rounded-xl border border-border bg-background text-foreground text-[13.5px] font-medium flex items-center gap-2.5 cursor-pointer hover:bg-accent/50 transition-all shrink-0">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">2026/06/03 - 2026/06/09</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 self-end md:self-auto">
            {/* Filters Button */}
            <button className="h-10 px-3.5 rounded-xl border border-border bg-background text-foreground text-[13.5px] font-semibold flex items-center gap-2 hover:bg-accent transition-all">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <span>Filters</span>
            </button>

            {/* Sort Dropdown Segment */}
            <div className="h-10 px-3.5 rounded-xl border border-border bg-background text-foreground text-[13.5px] font-medium flex items-center gap-1">
              <span className="text-muted-foreground mr-1">Sort By :</span>
              <span className="font-semibold">{sortBy}</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground ml-1" />
            </div>
          </div>
        </div>

        {/* --- APPOINTMENTS DATA WRAPPER PANEL --- */}
        {filteredAppointments.length === 0 ? (
          <div className="w-full bg-card border border-border rounded-2xl py-16 text-center text-muted-foreground text-sm font-semibold">
            No dynamic appointments found matching criteria fields.
          </div>
        ) : viewMode === "list" ? (
          /* TABLE STRUCTURAL LIST MODE VIEW */
          <div className="bg-card border border-border rounded-2xl shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-muted-foreground text-[13px] font-bold tracking-wider">
                    <th className="py-4 px-6 font-bold">Date & Time</th>
                    <th className="py-4 px-6 font-bold">Doctor Name</th>
                    <th className="py-4 px-6 font-bold">Mode</th>
                    <th className="py-4 px-6 font-bold">Status</th>
                    <th className="py-4 px-6 w-16"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-[14px]">
                  {paginatedAppointments.map((apt) => (
                    <tr key={apt.id} className="hover:bg-muted/30 transition-all group">
                      {/* Date details */}
                      <td className="py-4 px-6 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {apt.dateTime}
                      </td>

                      {/* Doctor user object elements */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="h-10 w-10 overflow-hidden rounded-full border border-border bg-muted shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={apt.doctor.avatar} alt={apt.doctor.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex flex-col">
                            <span className="font-bold text-foreground leading-snug">{apt.doctor.name}</span>
                            <span className="text-[12px] font-medium text-muted-foreground mt-0.5">{apt.doctor.specialty}</span>
                          </div>
                        </div>
                      </td>

                      {/* Mode designation */}
                      <td className="py-4 px-6 text-muted-foreground font-medium">
                        {apt.mode}
                      </td>

                      {/* Pill status container indicators */}
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-3 py-1 rounded-lg text-[12px] font-bold tracking-wide ${getStatusStyles(apt.status)}`}>
                          {apt.status}
                        </span>
                      </td>

                      {/* Inline context control popover menu action trigger toggle */}
                      <td className="py-4 px-6 relative">
                        <button
                          onClick={() => setActiveDropdown(activeDropdown === apt.id ? null : apt.id)}
                          className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all focus:outline-none"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>

                        {activeDropdown === apt.id && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)} />
                            <div className="absolute right-6 mt-1 w-44 rounded-xl border border-border bg-card shadow-lg p-1.5 z-50 flex flex-col gap-0.5 animate-in fade-in slide-in-from-top-1 duration-100">
                              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all text-left">
                                <Eye className="h-4 w-4" />
                                <span>View Details</span>
                              </button>
                              <button
                                onClick={() =>
                                  updateStatus(
                                    apt.id,
                                    "Confirmed"
                                  )
                                }
                                className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 rounded-lg transition-all text-left"
                              >
                                <CheckCircle className="h-4 w-4" />
                                <span>Confirm Visit</span>
                              </button>
                              <button
                                onClick={() =>
                                  updateStatus(
                                    apt.id,
                                    "Cancelled"
                                  )
                                }
                                className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-lg transition-all text-left"
                              >
                                <XCircle className="h-4 w-4" />
                                <span>Cancel Appointment</span>
                              </button>
                            </div>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          /* CARD GRID ALT MODE PANEL VIEW */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {paginatedAppointments.map((apt) => (
              <div key={apt.id} className="bg-card border border-border rounded-2xl p-4 flex flex-col justify-between gap-5 shadow-2xs hover:border-indigo-500/40 transition-all group">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="h-11 w-11 overflow-hidden rounded-full border border-border bg-muted">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={apt.doctor.avatar} alt={apt.doctor.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-bold text-foreground leading-snug group-hover:text-indigo-600 transition-colors">{apt.doctor.name}</span>
                      <span className="text-[12px] font-medium text-muted-foreground mt-0.5">{apt.doctor.specialty}</span>
                    </div>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold ${getStatusStyles(apt.status)}`}>
                    {apt.status}
                  </span>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between text-muted-foreground text-[12.5px] font-medium">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-muted-foreground/70" />
                    <span>{apt.dateTime.split(" - ")[1]}</span>
                  </div>
                  <span className="text-foreground/80 bg-muted px-2 py-0.5 rounded text-[11px] font-bold">{apt.mode}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between rounded-2xl border bg-card px-6 py-4">
  <p className="text-sm text-muted-foreground">
    Showing{" "}
    {(currentPage - 1) *
      ITEMS_PER_PAGE +
      1}
    -
    {Math.min(
      currentPage *
        ITEMS_PER_PAGE,
      filteredAppointments.length
    )}{" "}
    of{" "}
    {filteredAppointments.length}{" "}
    appointments
  </p>

  <div className="flex items-center gap-2">
    <button
      disabled={currentPage === 1}
      onClick={() =>
        setCurrentPage(
          currentPage - 1
        )
      }
      className="rounded-lg border px-3 py-2 disabled:opacity-50"
    >
      Previous
    </button>

    {Array.from(
      { length: totalPages },
      (_, i) => i + 1
    ).map((page) => (
      <button
        key={page}
        onClick={() =>
          setCurrentPage(page)
        }
        className={`h-10 w-10 rounded-lg text-sm font-semibold ${
          currentPage === page
            ? "bg-indigo-600 text-white"
            : "border hover:bg-muted"
        }`}
      >
        {page}
      </button>
    ))}

    <button
      disabled={
        currentPage === totalPages
      }
      onClick={() =>
        setCurrentPage(
          currentPage + 1
        )
      }
      className="rounded-lg border px-3 py-2 disabled:opacity-50"
    >
      Next
    </button>
  </div>
</div>

      </div>
    </div>
  );
}