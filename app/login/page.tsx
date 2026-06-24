"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";


export default function LoginPage() {
  const router = useRouter();
  const [rememberMe, setRememberMe] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleLogin = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        "/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(
          data.message ||
          "Login failed"
        );
        return;
      }

      if (rememberMe) {
        localStorage.setItem("user", JSON.stringify(data.user));
      } else {
        sessionStorage.setItem("user", JSON.stringify(data.user));
      }
      document.cookie = `isLoggedIn=true; path=/; max-age=86400`;
      setSuccess("Login successful");

      setTimeout(() => {
        switch (data.user.role) {
          case "SUPER_ADMIN":
            router.push("/super-admin");
            break;

          case "HOSPITAL_ADMIN":
            router.push("/admin/dashboard");
            break;

          case "DOCTOR":
            router.push("/doctor/dashboard");
            break;

          case "NURSE":
            router.push("/nurse");
            break;

          case "PATIENT":
          default:
            router.push("/patient/dashboard");
            break;
        }
      }, 1000);
    } catch (err) {
      console.error(err);

      setError(
        "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const storedUser =
      localStorage.getItem("user") ||
      sessionStorage.getItem("user");

    if (storedUser) {
      const user = JSON.parse(storedUser);

      switch (user.role) {
        case "SUPER_ADMIN":
          router.push("/super-admin");
          break;

        case "HOSPITAL_ADMIN":
          router.push("/hospital-admin");
          break;

        case "DOCTOR":
          router.push("/doctor");
          break;

        case "NURSE":
          router.push("/nurse");
          break;

        case "PATIENT":
        default:
          router.push("/patient");
          break;
      }
    }
  }, [router]);
  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-slate-50 px-4 py-6 antialiased selection:bg-indigo-500/30">
      {/* Geometric Background Accent Pattern */}
      <div className="absolute inset-0 z-0 opacity-40 mix-blend-multiply bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)]" />

      <div className="relative z-10 w-full max-w-110 flex flex-col items-center">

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

        {/* Card Form Wrapper */}
        <div className="w-full rounded-2xl bg-white p-8 sm:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100">
          <div className="text-center mb-4">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900">
              Sign In
            </h1>
            <p className="mt-2 text-[14px] text-slate-500 font-normal leading-relaxed max-w-65 mx-auto">
              Please enter below details to access the dashboard
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleLogin}>

            {/* Email Field Group */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-slate-800 tracking-wide block">
                Email Address
              </label>
              <div className="relative group">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                  <Mail className="h-4 w-4 text-slate-400 transition-colors group-focus-within:text-indigo-500" />
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="Enter Email Address"
                  className="w-full rounded-lg border border-slate-200 bg-transparent pl-10 pr-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10"
                />
              </div>
            </div>

            {/* Password Field Group */}
            <div className="space-y-2">
              <label className="text-[13px] font-semibold text-slate-800 tracking-wide block">
                Password
              </label>
              <div className="relative group">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
                  <Lock className="h-4 w-4 text-slate-400 transition-colors group-focus-within:text-indigo-500" />
                </div>
                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  required
                  value={password}
                  onChange={(e) =>
                    setPassword(
                      e.target.value
                    )
                  }
                  placeholder="***************"
                  className="w-full rounded-lg border border-slate-200 bg-transparent pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10"
                />
                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(
                      !showPassword
                    )
                  }
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? (
                    <Eye className="h-4 w-4" />
                  ) : (
                    <EyeOff className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password Anchor Row */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer select-none group">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) =>
                    setRememberMe(e.target.checked)
                  }
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600"
                />
                <span className="text-sm font-medium text-slate-500 group-hover:text-slate-700 transition-colors">
                  Remember Me
                </span>
              </label>

              <Link
                href="/forgot-password"
                className="text-sm font-medium text-rose-500 hover:text-rose-600 transition-colors"
              >
                Forgot Password?
              </Link>
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {success && (
              <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-600">
                {success}
              </div>
            )}

            {/* Form Submit Primary Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/10 hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-600/20 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? "Signing In..."
                : "Login"}
            </button>
          </form>

          {/* Clean Segmented Text Divider */}
          <div className="relative my-4 flex items-center justify-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-100" />
            </div>
            <span className="relative bg-white px-3 text-[11px] font-bold tracking-widest text-slate-400 uppercase">
              Or
            </span>
          </div>

          {/* Social Auth Providers Grid Matrix */}
          <div className="grid grid-cols-3 gap-3">
            {/* Facebook Action */}
            <button className="flex items-center justify-center rounded-lg border border-slate-100 bg-white py-2 text-slate-500 hover:bg-slate-50 hover:border-slate-200 transition-all">
              <svg className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </button>
            {/* Google Action */}
            <button className="flex items-center justify-center rounded-lg border border-slate-100 bg-white py-2 text-slate-500 hover:bg-slate-50 hover:border-slate-200 transition-all">
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" fill="#FBBC05" />
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
              </svg>
            </button>
            {/* Apple Action */}
            <button className="flex items-center justify-center rounded-lg border border-slate-100 bg-white py-2 text-slate-500 hover:bg-slate-50 hover:border-slate-200 transition-all">
              <svg className="h-5 w-5 text-black" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.21.67-2.93 1.49-.62.69-1.16 1.84-1.01 2.96 1.12.09 2.27-.58 2.95-1.39z" />
              </svg>
            </button>
          </div>

          {/* Portal Switch Anchor */}
          <p className="mt-7 text-center text-sm text-slate-500 font-medium">
            Don&apos;t have an account yet?{" "}
            <Link
              href="/register"
              className="font-semibold text-indigo-600 hover:text-indigo-700 hover:underline transition-colors"
            >
              Register
            </Link>
          </p>
        </div>

        {/* System Copyright Disclaimer */}
        <p className="mt-10 text-xs text-slate-400 font-medium tracking-wide">
          Copyright © 2026 - MediKureHealth
        </p>
      </div>
    </div>
  );
}