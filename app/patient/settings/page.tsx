"use client";

import * as React from "react";
import { useState, useRef } from "react";
import { 
  User, 
  Lock, 
  Bell, 
  Camera, 
  ChevronDown, 
  Save 
} from "lucide-react";

type SettingsTab = "profile" | "password" | "notifications";

export default function PatientProfileSettings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("profile");
  
  // Form States mirroring image_44eca3.png
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    country: "",
    city:"",
    state: ""
  });

  const [profileImage, setProfileImage] = useState<string>(
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&h=256&q=80"
  );
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageClick = () => {
    fileInputRef.current?.click();
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileImage(imageUrl);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Profile settings updated successfully!");
  };

  return (
    <div className="w-full bg-background min-h-[calc(100vh-4rem)] antialiased select-none">
      <div className="max-w-350 mx-auto space-y-6">
        
        {/* --- PAGE HEADER TITLE --- */}
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Settings
          </h1>
        </div>

        {/* --- MASTER CONTROLLER SPLIT GRID LAYOUT --- */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* LEFT INTERACTIVE NAVIGATION TAB PANEL (4 Columns) */}
          <div className="lg:col-span-3 bg-card border border-border rounded-2xl p-3 space-y-1 shadow-2xs">
            <button
              onClick={() => setActiveTab("profile")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-semibold transition-all duration-150 ${
                activeTab === "profile"
                  ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
              }`}
            >
              <User size={18} />
              <span>Profile Settings</span>
            </button>
            
            <button
              onClick={() => setActiveTab("password")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-semibold transition-all duration-150 ${
                activeTab === "password"
                  ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
              }`}
            >
              <Lock size={18} />
              <span>Change Password</span>
            </button>

            <button
              onClick={() => setActiveTab("notifications")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[14px] font-semibold transition-all duration-150 ${
                activeTab === "notifications"
                  ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-950/40 dark:text-indigo-400"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground"
              }`}
            >
              <Bell size={18} />
              <span>Notifications</span>
            </button>
          </div>

          {/* RIGHT WORKSPACE CARD COMPONENT (9 Columns) */}
          <div className="lg:col-span-9 bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-2xs">
            {activeTab === "profile" && (
              <form onSubmit={handleSubmit} className="space-y-8">
                
                {/* === SECTION A: BASIC INFORMATION === */}
                <div className="space-y-6">
                  <h2 className="text-lg font-bold text-foreground border-b border-border pb-3">
                    Basic Information
                  </h2>

                  {/* Profile Avatar Upload Picker */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6 py-2">
                    <div className="w-24 h-24 text-[13px] text-muted-foreground font-semibold flex items-center shrink-0">
                      <span>Profile Image <span className="text-rose-500">*</span></span>
                    </div>

                    <div className="relative group cursor-pointer" onClick={handleImageClick}>
                      <input title="image"
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageChange} 
                        accept="image/*" 
                        className="hidden" 
                      />
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-border bg-muted relative shadow-inner">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={profileImage} 
                          alt="Patient Avatar Profile" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                          <Camera className="text-white h-5 w-5" />
                        </div>
                      </div>
                      {/* Floating camera shortcut button matching image_44eca3.png overlay badge */}
                      <div className="absolute bottom-0 right-0 h-6 w-6 bg-indigo-600 text-white rounded-full flex items-center justify-center border-2 border-card shadow-xs">
                        <Camera size={11} />
                      </div>
                    </div>
                  </div>

                  {/* Grid Layout Row: First Name & Last Name */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                      <label className="text-[14px] font-bold text-muted-foreground md:w-32 shrink-0">
                        First Name <span className="text-rose-500">*</span>
                      </label>
                      <input title="name"
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        required
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                      />
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                      <label className="text-[14px] font-bold text-muted-foreground md:w-32 shrink-0">
                        Last Name <span className="text-rose-500">*</span>
                      </label>
                      <input title="lastname"
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        required
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                      />
                    </div>
                  </div>

                  {/* Grid Layout Row: Email & Phone Number */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                      <label className="text-[14px] font-bold text-muted-foreground md:w-32 shrink-0">
                        Email <span className="text-rose-500">*</span>
                      </label>
                      <input title="email"
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                      />
                    </div>

                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                      <label className="text-[14px] font-bold text-muted-foreground md:w-32 shrink-0">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input title="phnnumber"
                        type="tel"
                        name="phoneNumber"
                        value={formData.phoneNumber}
                        onChange={handleInputChange}
                        required
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* === SECTION B: ADDRESS INFORMATION === */}
                <div className="space-y-6 pt-2">
                  <h2 className="text-lg font-bold text-foreground border-b border-border pb-3">
                    Address Information
                  </h2>

                  {/* Grid Layout Row: Address Line 1 & Address Line 2 */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4 pt-2">
                      <label className="text-[14px] font-bold text-muted-foreground md:w-32 shrink-0 md:pt-2.5">
                        Address Line 1
                      </label>
                      <input title="address"
                        type="text"
                        name="addressLine1"
                        value={formData.addressLine1}
                        onChange={handleInputChange}
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                      />
                    </div>

                    <div className="flex flex-col md:flex-row md:items-start gap-2 md:gap-4 pt-2">
                      <label className="text-[14px] font-bold text-muted-foreground md:w-32 shrink-0 md:pt-2.5">
                        Address Line 2
                      </label>
                      <input title="add2"
                        type="text"
                        name="addressLine2"
                        value={formData.addressLine2}
                        onChange={handleInputChange}
                        className="w-full h-11 px-4 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                      />
                    </div>
                  </div>

                  {/* Grid Layout Row: Country Select & State Select dropdown inputs */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                      <label className="text-[14px] font-bold text-muted-foreground md:w-32 shrink-0">
                        Country
                      </label>
                      <div className="relative w-full">
                        <select
                          name="country"
                          value={formData.country}
                          onChange={handleInputChange}
                          className="w-full h-11 pl-4 pr-10 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none appearance-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                        >
                          <option value="">Select</option>
                          <option value="US">United States</option>
                          <option value="UK">United Kingdom</option>
                          <option value="IN">India</option>
                          <option value="CA">Canada</option>
                        </select>
                        <ChevronDown className="absolute right-3.5 top-3.5 h-4 w-4 text-muted-foreground/70 pointer-events-none" />
                      </div>
                    </div>

                     <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                      <label className="text-[14px] font-bold text-muted-foreground md:w-32 shrink-0">
                        State
                      </label>
                      <div className="relative w-full">
                        <select title="state"
                          name="state"
                          value={formData.state}
                          onChange={handleInputChange}
                          className="w-full h-11 pl-4 pr-10 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none appearance-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                        >
                          <option value="">Select</option>
                          <option value="CA">California</option>
                          <option value="NY">New York</option>
                          <option value="TX">Texas</option>
                          <option value="DL">Delhi</option>
                        </select>
                        <ChevronDown className="absolute right-3.5 top-3.5 h-4 w-4 text-muted-foreground/70 pointer-events-none" />
                      </div>
                    </div>

                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4">
                      <label className="text-[14px] font-bold text-muted-foreground md:w-32 shrink-0">
                        City
                      </label>
                      <div className="relative w-full">
                        <select title="country"
                          name="country"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full h-11 pl-4 pr-10 rounded-xl border border-border bg-background text-foreground text-[14px] font-medium outline-none appearance-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 transition-all"
                        >
                          <option value="">Select</option>
                          <option value="US">Delhi</option>
                          <option value="UK">Mumbai</option>
                          <option value="IN">Kolkata</option>
                          <option value="CA">Bengaluru</option>
                        </select>
                        <ChevronDown className="absolute right-3.5 top-3.5 h-4 w-4 text-muted-foreground/70 pointer-events-none" />
                      </div>
                    </div>
                   
                  </div>
                </div>

                {/* --- SUBMIT ACTIONS TRIGGER FOOTER --- */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-border">
                  <button
                    type="button"
                    className="h-11 px-5 rounded-xl border border-border bg-background text-foreground hover:bg-accent text-[14px] font-bold transition-all"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="h-11 px-5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-[14px] font-bold flex items-center gap-2 shadow-xs transition-all"
                  >
                    <Save size={16} />
                    <span>Save Changes</span>
                  </button>
                </div>

              </form>
            )}

            {activeTab === "password" && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-foreground border-b border-border pb-3">
                  Change Password
                </h2>
                <div className="text-sm text-muted-foreground font-medium py-4">
                  Password security configuration modules can be integrated directly within this panel space.
                </div>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6">
                <h2 className="text-lg font-bold text-foreground border-b border-border pb-3">
                  Notifications
                </h2>
                <div className="text-sm text-muted-foreground font-medium py-4">
                  Communication alerts and email configuration controls can be structured directly within this workspace area.
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}