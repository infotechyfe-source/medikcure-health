"use client";

import Link from "next/link";
import { Mail } from "lucide-react";

export default function ForgotPasswordPage() {
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 px-4 py-12 antialiased selection:bg-indigo-500/30">
      {/* Geometric Background Accent Pattern 
        Mimics the perspective/grid backdrop from the layout reference image
      */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]" />

      <div className="relative z-10 w-full max-w-[460px] flex flex-col items-center">
        
        {/* Core Branding Header */}
        <div className="flex items-center justify-center gap-2.5 mb-8">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 shadow-md shadow-indigo-600/20">
            {/* Custom Cross Graphic Node */}
            <div className="absolute w-5 h-1.5 bg-white rounded-full" />
            <div className="absolute h-5 w-1.5 bg-white rounded-full" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-slate-900">
            MediKure<span className="text-indigo-600">Health</span>
          </span>
        </div>

        {/* Form Container Card */}
        <div className="w-full rounded-2xl bg-white p-8 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          <div className="text-center mb-7">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Forgot Password
            </h1>
            <p className="mt-2 text-[14px] text-slate-500 font-normal leading-relaxed">
              No worries, we&apos;ll send you reset instructions
            </p>
          </div>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-slate-700 tracking-wide block">
                Email Address
              </label>
              
              <div className="relative group">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                  <Mail className="h-4 w-4 text-slate-400 transition-colors group-focus-within:text-indigo-500" />
                </div>
                
                <input
                  type="email"
                  required
                  placeholder="Enter Email Address"
                  className="w-full rounded-lg border border-slate-200 bg-transparent pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/10 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-600/20 transition-all duration-150"
            >
              Reset Password
            </button>
          </form>

          {/* Navigation Action Links */}
          <div className="mt-6 text-center">
            <Link
              href="/login"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700 hover:underline transition-colors"
            >
              Return to <span className="font-semibold">Login</span>
            </Link>
          </div>
        </div>

        {/* Global Structural System Footer */}
        <p className="mt-10 text-xs text-slate-400 font-medium tracking-wide">
          Copyright © 2026 - MediKureHealth
        </p>
      </div>
    </div>
  );
}