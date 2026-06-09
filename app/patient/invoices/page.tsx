"use client";

import * as React from "react";
import { useState } from "react";
import {
  Search,
  ChevronDown,
  Download,
  MoreVertical,
  Eye,
  FileDown,
  Printer
} from "lucide-react";

// Invoice schema mapping precisely to the data fields visible in image_455d3a.png
interface Invoice {
  id: string;
  invoiceId: string;
  description: string;
  createdDate: string;
  dueDate: string;
  amount: string;
  status: "Paid" | "Partially Paid" | "UnPaid";
}

const INITIAL_INVOICES: Invoice[] = [
  {
    id: "inv-1",
    invoiceId: "#INV0025",
    description: "General Consultation",
    createdDate: "30 Apr 2025",
    dueDate: "30 Apr 2025",
    amount: "$800",
    status: "Paid",
  },
  {
    id: "inv-2",
    invoiceId: "#INV0024",
    description: "Dental Cleaning",
    createdDate: "15 Apr 2025",
    dueDate: "15 Apr 2025", // Cleaned up code typo layout glitch "/td>" from reference image
    amount: "$930",
    status: "Partially Paid",
  },
  {
    id: "inv-3",
    invoiceId: "#INV0023",
    description: "Eye Checkup",
    createdDate: "02 Apr 2025",
    dueDate: "02 Apr 2025",
    amount: "$850",
    status: "Paid",
  },
  {
    id: "inv-4",
    invoiceId: "#INV0022",
    description: "X-Ray",
    createdDate: "27 Mar 2025",
    dueDate: "27 Mar 2025",
    amount: "$700",
    status: "Paid",
  },
  {
    id: "inv-5",
    invoiceId: "#INV0021",
    description: "Physiotherapy Session",
    createdDate: "12 Mar 2025",
    dueDate: "12 Mar 2025",
    amount: "$650",
    status: "Partially Paid",
  },
  {
    id: "inv-6",
    invoiceId: "#INV0020",
    description: "Cardiac Screening",
    createdDate: "05 Mar 2025",
    dueDate: "05 Mar 2025",
    amount: "$430",
    status: "UnPaid",
  },
  {
    id: "inv-7",
    invoiceId: "#INV0019",
    description: "Skin Allergy Test",
    createdDate: "24 Feb 2025",
    dueDate: "24 Feb 2025", // Cleaned up code typo layout glitch "324" from reference image
    amount: "$300",
    status: "Paid",
  },
  {
    id: "inv-8",
    invoiceId: "#INV0018",
    description: "Blood Test",
    createdDate: "16 Feb 2025",
    dueDate: "16 Feb 2025",
    amount: "$450",
    status: "Partially Paid",
  }
];

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState<Invoice[]>(INITIAL_INVOICES);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("Recent");

  // Dynamic filter loop running against transaction indices and diagnostic descriptions
  const filteredInvoices = invoices.filter((inv) =>
    inv.invoiceId.toLowerCase().includes(searchQuery.toLowerCase()) ||
    inv.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Status pills badge styles explicitly calibrated to mirror image_455d3a.png
  const getStatusStyles = (status: Invoice["status"]) => {
    switch (status) {
      case "Paid":
        return "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400";
      case "Partially Paid":
        return "bg-amber-50 text-amber-500 dark:bg-amber-950/30 dark:text-amber-400";
      case "UnPaid":
        return "bg-rose-50 text-rose-500 dark:bg-rose-950/30 dark:text-rose-400";
      default:
        return "bg-slate-50 text-slate-600";
    }
  };

  return (
    <div className="w-full bg-background min-h-[calc(100vh-4rem)] p-6 antialiased select-none">
      <div className="max-w-[1600px] mx-auto space-y-6">
        
        {/* --- TITLE HEADER SECTION WITH TOTAL BADGE --- */}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              Invoices
            </h1>
            {/* Total count badge indicator precisely mirroring the screenshot design */}
            <span className="inline-flex items-center justify-center px-2.5 py-0.5 text-[12px] font-bold text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/40 rounded-md border border-indigo-100/30">
              Total Invoices : 582
            </span>
          </div>
          
          {/* Export Panel Trigger */}
          <button className="h-10 px-3.5 rounded-xl border border-border bg-card text-foreground hover:bg-accent text-[13.5px] font-semibold flex items-center gap-2 transition-all">
            <Download className="h-4 w-4 text-muted-foreground" />
            <span>Export</span>
            <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
          </button>
        </div>

        {/* --- FILTERS & INTERACTIVE SEARCH ROW --- */}
        <div className="bg-card border border-border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-2xs">
          
          {/* Main search text filter bar */}
          <div className="relative flex items-center w-full sm:max-w-xs">
            <Search className="absolute left-3.5 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all placeholder:text-muted-foreground/70"
            />
          </div>

          {/* Sort Menu Controller */}
          <div className="flex items-center gap-3 shrink-0 self-end sm:self-auto">
            <div className="h-10 px-3.5 rounded-xl border border-border bg-background text-foreground text-[13.5px] font-medium flex items-center gap-1">
              <span className="text-muted-foreground mr-1">Sort By :</span>
              <span className="font-semibold">{sortBy}</span>
              <ChevronDown className="h-3.5 w-3.5 text-muted-foreground ml-1" />
            </div>
          </div>
        </div>

        {/* --- INVOICES DATA CLUSTER LIST DIRECTORY --- */}
        {filteredInvoices.length === 0 ? (
          <div className="w-full bg-card border border-border rounded-2xl py-16 text-center text-muted-foreground text-sm font-semibold">
            No record inputs match the specified invoice details.
          </div>
        ) : (
          <div className="bg-card border border-border rounded-2xl shadow-2xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border bg-muted/40 text-muted-foreground text-[13px] font-bold tracking-wider">
                    <th className="py-4 px-6 font-bold">Invoice ID</th>
                    <th className="py-4 px-6 font-bold">Description</th>
                    <th className="py-4 px-6 font-bold">Created Date</th>
                    <th className="py-4 px-6 font-bold">Due Date</th>
                    <th className="py-4 px-6 font-bold">Amount</th>
                    <th className="py-4 px-6 font-bold">Status</th>
                    <th className="py-4 px-6 w-16"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border text-[14px]">
                  {filteredInvoices.map((inv) => (
                    <tr key={inv.id} className="hover:bg-muted/30 transition-all group">
                      
                      {/* Column 1: Token Hash Serial identifier */}
                      <td className="py-4 px-6 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {inv.invoiceId}
                      </td>

                      {/* Column 2: Diagnostic Treatment Descriptor */}
                      <td className="py-4 px-6 font-bold text-foreground/90 group-hover:text-indigo-600 transition-colors">
                        {inv.description}
                      </td>

                      {/* Column 3: Billing Timestamp */}
                      <td className="py-4 px-6 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {inv.createdDate}
                      </td>

                      {/* Column 4: Expiration/Settlement Deadline */}
                      <td className="py-4 px-6 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                        {inv.dueDate}
                      </td>

                      {/* Column 5: Price Field */}
                      <td className="py-4 px-6 font-bold text-foreground">
                        {inv.amount}
                      </td>

                      {/* Column 6: Status Pill Badge */}
                      <td className="py-4 px-6">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[11px] font-bold tracking-wide uppercase ${getStatusStyles(inv.status)}`}>
                          {inv.status}
                        </span>
                      </td>

                      {/* Column 7: Popover Sub-Actions Menu */}
                      <td className="py-4 px-6 relative">
                        <button 
                          onClick={() => setActiveDropdown(activeDropdown === inv.id ? null : inv.id)}
                          className="h-8 w-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-all focus:outline-none"
                        >
                          <MoreVertical className="h-4 w-4" />
                        </button>

                        {activeDropdown === inv.id && (
                          <>
                            <div className="fixed inset-0 z-40" onClick={() => setActiveDropdown(null)} />
                            <div className="absolute right-6 mt-1 w-44 rounded-xl border border-border bg-card shadow-lg p-1.5 z-50 flex flex-col gap-0.5 animate-in fade-in slide-in-from-top-1 duration-100 text-left">
                              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all">
                                <Eye className="h-4 w-4" />
                                <span>View Details</span>
                              </button>
                              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all">
                                <FileDown className="h-4 w-4" />
                                <span>Download PDF</span>
                              </button>
                              <button className="w-full flex items-center gap-2.5 px-3 py-2 text-[13px] font-semibold text-muted-foreground hover:text-foreground hover:bg-muted rounded-lg transition-all border-t border-border mt-1 pt-1.5">
                                <Printer className="h-4 w-4" />
                                <span>Print Receipt</span>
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