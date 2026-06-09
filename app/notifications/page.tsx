"use client";

import * as React from "react";
import { useState } from "react";
import { 
  Check, 
  Trash2, 
  Calendar, 
  Clock, 
  BellOff, 
  ChevronRight 
} from "lucide-react";

// Initial mock state matching the exact string values from Screenshot (237).png
const INITIAL_NOTIFICATIONS = [
  {
    id: "1",
    user: {
      name: "Dr. Smith",
      avatar: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=120&q=80",
    },
    message: "updated the surgery schedule.",
    time: "2 mins ago",
    hasActions: true, // Triggers the Accept/Decline action buttons segment
    isUnread: true,
  },
  {
    id: "2",
    user: {
      name: "Dr. Patel",
      avatar: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=120&q=80",
    },
    message: "completed a follow-up report for patient Emily.",
    time: "2 mins ago",
    hasActions: false,
    isUnread: true,
  },
  {
    id: "3",
    user: {
      name: "Emily",
      avatar: "https://images.unsplash.com/photo-1594824813573-246434e33963?auto=format&fit=crop&w=120&q=80",
    },
    message: "booked an appointment with Dr. Patel for April 15",
    time: "2 mins ago",
    hasActions: false,
    isUnread: false,
  },
  {
    id: "4",
    user: {
      name: "Amelia",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80",
    },
    message: "completed the pre-visit health questionnaire.",
    time: "2 mins ago",
    hasActions: false,
    isUnread: false,
  },
  {
    id: "5",
    user: {
      name: "Wick",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80",
    },
    message: "booked an appointment with Dr. smith for April 12",
    time: "2 mins ago",
    hasActions: false,
    isUnread: false,
  },
];

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  // Mark all notifications as read
  const handleMarkAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isUnread: false })));
  };

  // Completely wipe state list
  const handleDeleteAll = () => {
    setNotifications([]);
  };

  // Specific row dismissal / action handling
  const handleAction = (id: string, actionType: "accept" | "decline") => {
    console.log(`Notification ${id} handled with action: ${actionType}`);
    // Optional: Remove item or change text state following interaction
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] p-6 md:p-8 antialiased select-none">
      <div className="max-w-[1400px] mx-auto space-y-6">
        
        {/* --- MAIN HEADER TILES --- */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <h1 className="text-[22px] font-bold text-[#0f172a] tracking-tight">
            Notification
          </h1>
          
          {/* Action Row Functional Control Layout Block */}
          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            <button
              onClick={handleMarkAllAsRead}
              disabled={notifications.length === 0}
              className="flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-200 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 active:scale-[0.98] transition-all focus:outline-none shadow-xs disabled:opacity-50 disabled:pointer-events-none"
            >
              <Check className="h-3.5 w-3.5 text-slate-500 stroke-[2.5]" />
              <span>Mark all as read</span>
            </button>

            <button
              onClick={handleDeleteAll}
              disabled={notifications.length === 0}
              className="flex items-center gap-1.5 px-4 py-2 bg-white border border-rose-100 rounded-lg text-xs font-semibold text-rose-500 hover:bg-rose-50 hover:border-rose-200 active:scale-[0.98] transition-all focus:outline-none shadow-2xs disabled:opacity-50 disabled:pointer-events-none"
            >
              <Trash2 className="h-3.5 w-3.5 stroke-[2]" />
              <span>Delete all</span>
            </button>
          </div>
        </div>

        {/* --- FILTERS & META BOUNDARY PANEL --- */}
        <div className="flex items-center">
          {/* Simulated Date Picker Badge View Segment */}
          <div className="flex items-center gap-2 bg-white border border-slate-200/80 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-600 shadow-3xs">
            <Calendar className="h-3.5 w-3.5 text-slate-400" />
            <span>2026/06/02 - 2026/06/08</span>
          </div>
        </div>

        {/* --- MAIN NOTIFICATIONS FEED TRACK LIST --- */}
        <div className="space-y-3.5 mt-2">
          {notifications.length === 0 ? (
            <div className="w-full bg-white border border-slate-100 rounded-2xl p-16 text-center flex flex-col items-center justify-center gap-3 shadow-xs">
              <div className="h-14 w-14 rounded-full bg-slate-50 flex items-center justify-center text-slate-400">
                <BellOff className="h-6 w-6 stroke-[1.5]" />
              </div>
              <h3 className="text-base font-bold text-slate-700 mt-1">All caught up!</h3>
              <p className="text-sm text-slate-400 max-w-xs">
                You don't have any system notifications or pending requests in this date range.
              </p>
            </div>
          ) : (
            notifications.map((item) => (
              <div
                key={item.id}
                className={`w-full bg-white border rounded-xl p-4 md:p-5 flex items-center justify-between gap-4 transition-all hover:shadow-[0_4px_16px_rgba(0,0,0,0.02)] ${
                  item.isUnread ? "border-slate-200/90 shadow-2xs" : "border-slate-100 shadow-3xs"
                }`}
              >
                {/* Left Structural Column: Profile Avatar + Message Copy */}
                <div className="flex items-center gap-4 min-w-0 flex-1">
                  {/* Portrait Avatar Wrapper Frame */}
                  <div className="h-12 w-12 rounded-full overflow-hidden border border-slate-100 bg-slate-50 flex-shrink-0 shadow-3xs relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.user.avatar}
                      alt={`${item.user.name} Avatar Context Link`}
                      className="h-full w-full object-cover"
                    />
                    {item.isUnread && (
                      <span className="absolute top-0 right-0 h-2.5 w-2.5 bg-indigo-600 rounded-full ring-2 ring-white" />
                    )}
                  </div>

                  {/* Operational Activity Context Texts */}
                  <div className="min-w-0 flex-1 space-y-0.5">
                    <h2 className="text-sm font-bold text-slate-800 tracking-tight">
                      {item.user.name}
                    </h2>
                    <p className="text-[13.5px] text-slate-500 font-medium leading-relaxed truncate md:whitespace-normal">
                      {item.message}
                    </p>
                  </div>
                </div>

                {/* Right Structural Column: Conditional Decision Triggers + Timing String */}
                <div className="flex items-center gap-6 flex-shrink-0">
                  {/* Context Sensitive Button Cluster (Visible only if marked true) */}
                  {item.hasActions && (
                    <div className="flex items-center gap-3 hidden sm:flex">
                      <button
                        onClick={() => handleAction(item.id, "decline")}
                        className="text-xs font-bold text-slate-600 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-50 transition-all focus:outline-none"
                      >
                        Decline
                      </button>
                      <button
                        onClick={() => handleAction(item.id, "accept")}
                        className="text-xs font-bold text-white bg-[#2e3baf] hover:bg-[#252f91] px-5 py-2 rounded-lg transition-all focus:outline-none shadow-xs shadow-indigo-900/10 active:scale-[0.97]"
                      >
                        Accept
                      </button>
                    </div>
                  )}

                  {/* Temporal Chrono Metadata Label */}
                  <span className="text-xs font-medium text-slate-400 whitespace-nowrap tabular-nums">
                    {item.time}
                  </span>
                </div>

              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
}