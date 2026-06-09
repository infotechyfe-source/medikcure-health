"use client";

import * as React from "react";
import { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Download,
  MoreVertical,
  Eye,
  FileText,
  Printer
} from "lucide-react";

// Strict type schema explicitly structured around the data layout from image_45d142.png
interface Prescription {
  id: string;
  prescriptionId: string;
  doctor: {
    name: string;
    specialty: string;
    avatar: string;
  };
  prescribedOn: string;
}

const INITIAL_PRESCRIPTIONS: Prescription[] = [
  {
    id: "pre-1",
    prescriptionId: "#PRE0025",
    doctor: {
      name: "Dr. Mick Thompson",
      specialty: "Cardiologist",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80",
    },
    prescribedOn: "30 Apr 2025",
  },
  {
    id: "pre-2",
    prescriptionId: "#PRE0024",
    doctor: {
      name: "Dr. Sarah Johnson Orthopedic",
      specialty: "Surgeon",
      avatar: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&w=120&q=80",
    },
    prescribedOn: "15 Apr 2025",
  },
  {
    id: "pre-3",
    prescriptionId: "#PRE0023",
    doctor: {
      name: "Dr. Emily Carter",
      specialty: "Pediatrician",
      avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=120&q=80",
    },
    prescribedOn: "02 Apr 2025",
  },
  {
    id: "pre-4",
    prescriptionId: "#PRE0022",
    doctor: {
      name: "Dr. David Lee",
      specialty: "Gyneologist",
      avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=120&q=80",
    },
    prescribedOn: "27 Mar 2025",
  },
  {
    id: "pre-5",
    prescriptionId: "#PRE0021",
    doctor: {
      name: "Dr. Anna Kim",
      specialty: "Psychiatrist",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
    },
    prescribedOn: "12 Mar 2025",
  }
];

export default function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(INITIAL_PRESCRIPTIONS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("Recent");

  // Filter computations mapping against prescription numbers and doctor fields
  const filteredPrescriptions = prescriptions.filter((item) =>
    item.prescriptionId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full bg-background min-h-[calc(100vh-4rem)] p-6 antialiased select-none">
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* --- TITLE HEADER SECTION --- */}
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Prescription
          </h1>
          
          {/* Export Actions Trigger */}
          <button className="h-10 px-3.5 rounded-xl border border-border bg-card text-foreground hover:bg-accent text-[13.5px] font-semibold flex items-center gap-2 transition-all">
            <Download className="h-4 w-4 text-muted-foreground" />
            <span>Export</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </div>

        {/* --- CONTROLS UTILITY ROW --- */}
        <div className="bg-card border border-border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          
          {/* Primary dynamic text field tracker */}
          <div className="relative flex items-center w-full sm:max-w-xs">
            <Search className="absolute left-3.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
            {/* Filter Toggle Segment */}
            <button className="h-10 px-3.5 rounded-xl border border-border bg-background text-foreground text-[13.5px] font-semibold flex items-center gap-2 hover:bg-accent transition-all">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <span>Filters</span>
            </button>

            {/* Sorting Dropdown Selection Parameter */}
            <div className="h-10 px-3.5 rounded-xl border border-border bg-background text-foreground text-[13.5px] font-medium flex items-center gap-1">
              <span className="text-muted-foreground mr-1">Sort By :</span>
              <span className="font-semibold">{sortBy}</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground ml-1" />
            </div>
          </div>
        </div>

        {/* --- PRESCRIPTIONS DIRECTORY MAIN DATA PANEL --- */}
        {filteredPrescriptions.length === 0 ? (
          <div className="w-full bg-card border border-border rounded-2xl py-16 text-center text-muted-foreground text-sm font-semibold">
            No record entries match the prescription search queries.
          </div>
        ) : (
          <div className="bg-card border border-border rounded-2xl shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-muted-foreground text-[13px] font-bold tracking-wider">
                    <th className="py-4 px-6 font-bold w-[30%]">Prescription ID</th>
                    <th className="py-4 px-6 font-bold w-[45%]">Doctor Name</th>
                    <th className="py-4 px-6 font-bold w-[20%]">Prescribed On</th>
                    <th className="py-4 px-6 w-16"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-[14px]">
                  {filteredPrescriptions.map((item) => (
                    <tr key={item.id} className="hover:bg-muted/30 transition-all group">
                      
                      {/* Column 1: Token Hash String Element */}
                      <td className="py-4 px-6 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {item.prescriptionId}
                      </td>

                      {/* Column 2: Provider Avatar Meta Section Layout */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3.5">
                          <div className="h-10 w-10 overflow-hidden rounded-full border border-border bg-muted shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={item.doctor.avatar} alt={item.doctor.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-bold text-foreground leading-snug group-hover:text-indigo-600 transition-colors truncate">
                              {item.doctor.name}
                            </span>
                            <span className="text-[12.5px] font-medium text-muted-foreground mt-0.5">
                              {item.doctor.specialty}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Column 3: Calendar Datetime Allocation */}
                      <td className="py-4 px-6 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {item.prescribedOn}
                      </td>

                      {/* Column 4: Context Sub-Menu Actions Trigger */}
                      <td className="py-4 px-6 relative">
                        <button 
                          onClick={() => setActiveDropdown(activeDropdown === item.id ? null : item.id)}
                          className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all focus:outline-none"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>

                        {activeDropdown === item.id && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)} />
                            <div className="absolute right-6 mt-1 w-48 rounded-xl border border-border bg-card shadow-lg p-1.5 z-50 flex flex-col gap-0.5 animate-in fade-in slide-in-from-top-1 duration-100 text-left">
                              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all">
                                <Eye className="h-4 w-4" />
                                <span>View Prescription</span>
                              </button>
                              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all">
                                <Download className="h-4 w-4" />
                                <span>Download PDF</span>
                              </button>
                              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all border-t border-border mt-1 pt-1.5">
                                <Printer className="h-4 w-4" />
                                <span>Print Details</span>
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
        )}
        
      </div>
    </div>
  );
}