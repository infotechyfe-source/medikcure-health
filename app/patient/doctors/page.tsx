"use client";

import * as React from "react";
import { useState } from "react";
import {
  Search,
  SlidersHorizontal,
  ChevronDown,
  Download,
  MoreVertical,
  CalendarCheck,
  Phone,
  User,
  MessageSquare,
  Eye
} from "lucide-react";

// Robust state architecture mirroring the data layout in image_45dcbe.png
interface Doctor {
  id: string;
  name: string;
  specialty: string;
  phone: string;
  lastVisit: string;
  avatar: string;
}

const INITIAL_DOCTORS: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Mick Thompson",
    specialty: "Cardiologist",
    phone: "+1 41245 54132",
    lastVisit: "30 Apr 2025",
    avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "doc-2",
    name: "Dr. Sarah Johnson Orthopedic Surgeon",
    specialty: "Orthopedic Surgeon",
    phone: "+1 54554 54789",
    lastVisit: "15 Apr 2025",
    avatar: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "doc-3",
    name: "Dr. Emily Carter",
    specialty: "Pediatrician",
    phone: "+1 43554 54985",
    lastVisit: "02 Apr 2025",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "doc-4",
    name: "Dr. David Lee",
    specialty: "Gyneologist",
    phone: "+1 41245 54124",
    lastVisit: "27 Mar 2025",
    avatar: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "doc-5",
    name: "Dr. Anna Kim",
    specialty: "Psychiatrist",
    phone: "+1 41245 23143",
    lastVisit: "12 Mar 2025",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "doc-6",
    name: "Dr. John Smith",
    specialty: "Neurosurgeon",
    phone: "+1 51247 56574",
    lastVisit: "05 Mar 2025",
    avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "doc-7",
    name: "Dr. Lisa White",
    specialty: "Oncologist",
    phone: "+1 23423 54132",
    lastVisit: "30 Apr 2025",
    avatar: "https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&w=120&q=80",
  },
  {
    id: "doc-8",
    name: "Dr. Patricia Brown",
    specialty: "Dermatologist",
    phone: "+1 34512 87634",
    lastVisit: "16 Feb 2025",
    avatar: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&w=120&q=80",
  }
];

export default function PatientDoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>(INITIAL_DOCTORS);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("Recent");

  // Filter input computation loop
  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full bg-background min-h-[calc(100vh-4rem)] p-6 antialiased select-none">
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* --- TITLE HEADER PANEL --- */}
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Doctors
          </h1>
          
          {/* Export Wrapper Dropdown */}
          <button className="h-10 px-3.5 rounded-xl border border-border bg-card text-foreground hover:bg-accent text-[13.5px] font-semibold flex items-center gap-2 transition-all">
            <Download className="h-4 w-4 text-muted-foreground" />
            <span>Export</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </div>

        {/* --- CONTROLS AND SEARCH UTILITIES SECTION --- */}
        <div className="bg-card border border-border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          
          {/* Main search text input layout matching image_45dcbe.png */}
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
            {/* Filters Interactive Action Trigger */}
            <button className="h-10 px-3.5 rounded-xl border border-border bg-background text-foreground text-[13.5px] font-semibold flex items-center gap-2 hover:bg-accent transition-all">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <span>Filters</span>
            </button>

            {/* Sort Toggle Parameters */}
            <div className="h-10 px-3.5 rounded-xl border border-border bg-background text-foreground text-[13.5px] font-medium flex items-center gap-1">
              <span className="text-muted-foreground mr-1">Sort By :</span>
              <span className="font-semibold">{sortBy}</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground ml-1" />
            </div>
          </div>
        </div>

        {/* --- DOCTORS DIRECTORY MAIN TABLE ARCHITECTURE --- */}
        {filteredDoctors.length === 0 ? (
          <div className="w-full bg-card border border-border rounded-2xl py-16 text-center text-muted-foreground text-sm font-semibold">
            No doctors found matching search queries.
          </div>
        ) : (
          <div className="bg-card border border-border rounded-2xl shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-muted-foreground text-[13px] font-bold tracking-wider">
                    <th className="py-4 px-6 font-bold w-[45%]">Doctor Name</th>
                    <th className="py-4 px-6 font-bold w-[25%]">Phone</th>
                    <th className="py-4 px-6 font-bold w-[20%]">Last Visit</th>
                    <th className="py-4 px-6 w-24"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-[14px]">
                  {filteredDoctors.map((doc) => (
                    <tr key={doc.id} className="hover:bg-muted/30 transition-all group">
                      
                      {/* Column 1: Profile Avatar and Professional Identifier Block */}
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3.5">
                          <div className="h-10 w-10 overflow-hidden rounded-full border border-border bg-muted shrink-0">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={doc.avatar} alt={doc.name} className="h-full w-full object-cover" />
                          </div>
                          <div className="flex flex-col min-w-0">
                            <span className="font-bold text-foreground leading-snug group-hover:text-indigo-600 transition-colors truncate">
                              {doc.name}
                            </span>
                            <span className="text-[12.5px] font-medium text-muted-foreground mt-0.5">
                              {doc.specialty}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Column 2: Phone details identifier */}
                      <td className="py-4 px-6 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {doc.phone}
                      </td>

                      {/* Column 3: Datetime string descriptor */}
                      <td className="py-4 px-6 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {doc.lastVisit}
                      </td>

                      {/* Column 4: Modular Calendar Booking and Options Actions panel stack */}
                      <td className="py-4 px-6 text-right">
                        <div className="flex items-center justify-end gap-1">
                          
                          {/* Calendar Quick Appointment Icon Button from Screenshot */}
                          <button 
                            className="h-8 w-8 rounded-lg flex items-center justify-center border border-border bg-background text-muted-foreground hover:text-indigo-600 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all focus:outline-none"
                            title="Schedule Appointment"
                          >
                            <CalendarCheck className="h-4 w-4" />
                          </button>

                          {/* Contextual Submenu Popover Button Wrapper */}
                          <div className="relative">
                            <button 
                              onClick={() => setActiveDropdown(activeDropdown === doc.id ? null : doc.id)}
                              className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all focus:outline-none"
                            >
                              <MoreVertical className="h-4 w-4" />
                            </button>

                            {activeDropdown === doc.id && (
                              <>
                                <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)} />
                                <div className="absolute right-0 mt-1 w-44 rounded-xl border border-border bg-card shadow-lg p-1.5 z-50 flex flex-col gap-0.5 animate-in fade-in slide-in-from-top-1 duration-100 text-left">
                                  <button className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all">
                                    <Eye className="h-4 w-4" />
                                    <span>View Profile</span>
                                  </button>
                                  <button className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all">
                                    <MessageSquare className="h-4 w-4" />
                                    <span>Send Message</span>
                                  </button>
                                </div>
                              </>
                            )}
                          </div>

                        </div>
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