"use client";

import Link from "next/link";
import Navbar from "../components/layout/Navbar"
import {
  Building2,
  Users,
  UserCheck,
  CalendarDays,
  ShieldCheck,
  LayoutDashboard,
  Activity,
  Layers,
  CreditCard,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

export default function HomePage() {
  return (
    <div className="min-h-screen w-full bg-slate-50/50 text-slate-900 font-sans antialiased selection:bg-indigo-500/30">

      {/* Dynamic Structural Grid Background Mask */}
      <div className="absolute inset-0 z-0 opacity-25 mix-blend-multiply bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <Navbar />

      {/* --- HERO / ENTRY MATRIX SECTION --- */}
      <main className="relative z-10 mx-auto max-w-7xl px-6 sm:px-8 pt-16 pb-24">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-8">

          {/* Left Hero Call-to-Action Scope */}
          <div className="space-y-6 lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-3.5 py-1 text-xs font-semibold text-indigo-700 tracking-wide">
              <ShieldCheck className="h-3.5 w-3.5" /> Complete Multi-Tenant Hospital SaaS Engine
            </span>

            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
              Modern Healthcare Management <br className="hidden sm:inline" />
              <span className="bg-clip-text text-transparent bg-linear-to-r from-indigo-600 to-blue-600">
                Engineered for Scale.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-500 font-normal leading-relaxed max-w-2xl">
              Coordinate hospitals, clinical workflows, patient portals, secure billing models, and smart pharmaceutical track inventories from a single isolated tenant matrix network.
            </p>

            {/* Quick Access Portal Grid System */}
            <div className="pt-4 space-y-4">
              <h3 className="text-xs font-bold text-slate-400 tracking-widest uppercase">
                Instant System Sandbox Portals
              </h3>

              <div className="grid gap-4 sm:grid-cols-3">

                {/* Admin Block Card */}
                <Link
                  href="/admin/dashboard"
                  className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-indigo-200"
                >
                  <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-200">
                    <LayoutDashboard className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    Admin Portal
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-400 font-medium leading-normal">
                    Govern workflows, operational analytics, medical pools, and automated billing ledgers.
                  </p>
                </Link>

                {/* Doctor Block Card */}
                <Link
                  href="/doctor/dashboard"
                  className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-indigo-200"
                >
                  <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-200">
                    <Activity className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                    Doctor Deck
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-400 font-medium leading-normal">
                    Track daily appointment slots, generate diagnostics charts, and view digital patient profiles.
                  </p>
                </Link>

                {/* Patient Block Card */}
                <Link
                  href="/patient/dashboard"
                  className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.01)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-indigo-200"
                >
                  <div className="mb-3.5 flex h-10 w-10 items-center justify-center rounded-lg bg-sky-50 text-sky-600 group-hover:bg-sky-600 group-hover:text-white transition-colors duration-200">
                    <UserCheck className="h-5 w-5" />
                  </div>
                  <h4 className="font-bold text-slate-900 group-hover:text-sky-600 transition-colors">
                    Patient Hub
                  </h4>
                  <p className="mt-1.5 text-xs text-slate-400 font-medium leading-normal">
                    Schedule online consultations, track prescription histories, and process global transaction invoices.
                  </p>
                </Link>

              </div>
            </div>
          </div>

          {/* Right Metrics Analytical Panel Data */}
          <div className="lg:col-span-5 lg:pt-14">
            <div className="rounded-2xl border border-slate-200/70 bg-white p-6 sm:p-7 shadow-[0_10px_40px_rgba(0,0,0,0.02)] space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live System Fleet Footprint</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4.5 group hover:bg-white hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-2 text-indigo-600 mb-1">
                    <Building2 className="h-4 w-4" />
                    <span className="text-xs font-semibold text-slate-400">Hospitals</span>
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 tracking-tight">120+</p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4.5 group hover:bg-white hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-2 text-emerald-600 mb-1">
                    <Users className="h-4 w-4" />
                    <span className="text-xs font-semibold text-slate-400">Active Medics</span>
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 tracking-tight">500+</p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4.5 group hover:bg-white hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-2 text-purple-600 mb-1">
                    <UserCheck className="h-4 w-4" />
                    <span className="text-xs font-semibold text-slate-400">Total Patients</span>
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 tracking-tight">50K+</p>
                </div>

                <div className="rounded-xl border border-slate-100 bg-slate-50/50 p-4.5 group hover:bg-white hover:border-slate-200 transition-all">
                  <div className="flex items-center gap-2 text-sky-600 mb-1">
                    <CalendarDays className="h-4 w-4" />
                    <span className="text-xs font-semibold text-slate-400">Booked Slots</span>
                  </div>
                  <p className="text-2xl font-extrabold text-slate-900 tracking-tight">250K+</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>

      {/* --- FUNCTIONAL MODULES FEATURE GRID --- */}
      <section className="bg-white border-y border-slate-200/60 py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything Your Hospital Fleet Needs
            </h2>
            <p className="mt-3 text-slate-500 text-sm sm:text-base font-normal leading-relaxed">
              Eliminate disjointed clinical software legacy systems with a completely unified platform framework.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              "Patient Fleet Metrics",
              "Dynamic Appointment Scheduling",
              "Isolated Doctor Work Desks",
              "Automated Invoicing & Taxes",
              "Smart Pharmacy Inventories",
              "Laboratory Diagnostics Tracking",
              "IPD & OPD Ward Allocations",
              "Real-time Bed Space Logs",
              "Tenancy Financial Reporting",
            ].map((feature) => (
              <div
                key={feature}
                className="group rounded-xl border border-slate-100 bg-slate-50/30 p-6 shadow-2xs transition-all hover:bg-white hover:border-slate-200 hover:shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-indigo-600 flex-shrink-0" />
                  <h3 className="text-base font-bold text-slate-900 tracking-tight">
                    {feature}
                  </h3>
                </div>
                <p className="mt-2 text-xs sm:text-sm text-slate-500 font-normal leading-relaxed pl-8">
                  Provides granular logging tracking metrics engineered explicitly to ensure smooth handling within isolated system tenant layers.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SUBSCRIPTION PRICING PACKS --- */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Predictable, Scale-Ready Pricing
            </h2>
            <p className="mt-3 text-slate-500 text-sm font-normal">
              Select the operations tier that satisfies your network infrastructure.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto items-stretch">

            {/* Starter Box */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-8 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center gap-2 text-slate-400 mb-2">
                  <Layers className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Starter Pack</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Clinic Fleet</h3>
                <p className="mt-4 text-4xl font-extrabold text-slate-900 tracking-tight">₹2,999</p>
                <p className="text-xs font-semibold text-slate-400 mt-1">Per Month / Billed Monthly</p>
              </div>
              <div className="mt-8 border-t border-slate-100 pt-6">
                <Link href="/register" className="w-full inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors">
                  Deploy Cluster
                </Link>
              </div>
            </div>

            {/* Professional Box - Standard Accent Highlight */}
            <div className="rounded-2xl border-2 border-indigo-600 bg-white p-8 flex flex-col justify-between shadow-sm relative">
              <span className="absolute top-0 right-6 -translate-y-1/2 bg-indigo-600 text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                Most Popular
              </span>
              <div>
                <div className="flex items-center gap-2 text-indigo-600 mb-2">
                  <Activity className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Professional Pack</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Regional Center</h3>
                <p className="mt-4 text-4xl font-extrabold text-slate-900 tracking-tight">₹9,999</p>
                <p className="text-xs font-semibold text-slate-400 mt-1">Per Month / Billed Monthly</p>
              </div>
              <div className="mt-8 border-t border-slate-100 pt-6">
                <Link href="/register" className="w-full inline-flex items-center justify-center rounded-lg bg-indigo-600 py-2 text-sm font-semibold text-white shadow-xs hover:bg-indigo-700 transition-all">
                  Deploy Cluster
                </Link>
              </div>
            </div>

            {/* Enterprise Box */}
            <div className="rounded-2xl border border-slate-200/80 bg-white p-8 flex flex-col justify-between shadow-2xs">
              <div>
                <div className="flex items-center gap-2 text-slate-400 mb-2">
                  <CreditCard className="h-4 w-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Enterprise Tier</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">Medical Network</h3>
                <p className="mt-4 text-4xl font-extrabold text-slate-900 tracking-tight">Custom</p>
                <p className="text-xs font-semibold text-slate-400 mt-1">Tailored SLA / High Availability</p>
              </div>
              <div className="mt-8 border-t border-slate-100 pt-6">
                <Link href="/contact" className="w-full inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors">
                  Contact Architects
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- MARKETING BOTTOM HERO CTA PANEL --- */}
      <section className="bg-slate-900 py-20 text-white relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-4xl text-center px-6">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to Digitize Your Medical Infrastructure?
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-400 font-normal max-w-xl mx-auto leading-relaxed">
            Join modern healthcare facilities running on the secure multi-tenant architecture framework of MediKureHealth.
          </p>
          <div className="pt-2">
            <Link
              href="/register"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-bold text-slate-900 shadow-xs hover:bg-slate-100 transition-all duration-150 group"
            >
              Start 14-Day Free Trial <ArrowRight className="h-4 w-4 text-slate-500 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* --- MASTER SITE SYSTEM FOOTER --- */}
      <footer className="border-t border-slate-200/80 bg-white py-6">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-400 tracking-wide">
          <div>
            © 2026 MediKureHealth Inc. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="#" className="hover:text-indigo-600 transition-colors">Privacy Charter</Link>
            <Link href="#" className="hover:text-indigo-600 transition-colors">SLA Infrastructure Terms</Link>
          </div>
        </div>
      </footer>

    </div>
  );
}