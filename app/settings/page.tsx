"use client";

import * as React from "react";
import { useState, useRef } from "react";
import { 
  User, 
  Shield, 
  Bell, 
  Cpu, 
  Globe, 
  Briefcase, 
  Smartphone, 
  Sliders, 
  ChevronRight, 
  ChevronDown,
  Camera,
  Check
} from "lucide-react";

// Types for form state management
interface ProfileFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
  avatarUrl: string;
}

export default function ProfileSettingsPage() {
  // Navigation / Menu selection states matching layout from image_4fd529.png
  const [activeSubTab, setActiveSubTab] = useState<"Profile" | "Security" | "Notifications" | "Integrations">("Profile");
  const [isAccountSettingsOpen, setIsAccountSettingsOpen] = useState(true);
  
  // Interactive mock save states
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Form State initialized matching user data context
  const [formData, setFormData] = useState<ProfileFormData>({
    firstName: "Jimmy",
    lastName: "Anderson",
    email: "jimmy.anderson@medikure.com",
    phone: "+1 (555) 234-5678",
    addressLine1: "",
    addressLine2: "",
    country: "",
    state: "",
    city: "",
    pincode: "",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80",
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const objectUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, avatarUrl: objectUrl }));
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    
    // Simulate API persistence framework behavior
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 90000); // UI feelback delay
  };

  return (
    <div className="w-full bg-slate-50/50 min-h-[calc(100vh-4rem)] p-6 antialiased font-sans">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* --- LEFT NAVIGATION SIDEBAR TAB CONFIGURATION --- */}
        <div className="lg:col-span-1 bg-white border border-slate-200/60 rounded-2xl p-4 flex flex-col gap-1.5 shadow-xs">
          
          {/* Account Settings Dropdown Header Wrapper */}
          <div>
            <button 
              onClick={() => setIsAccountSettingsOpen(!isAccountSettingsOpen)}
              className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-[14.5px] font-bold tracking-tight transition-all text-left group border ${
                isAccountSettingsOpen 
                  ? "bg-slate-50/80 text-indigo-600 border-indigo-100/50" 
                  : "text-slate-700 border-transparent hover:bg-slate-50"
              }`}
            >
              <div className="flex items-center gap-3">
                <User className="h-[18px] w-[18px]" />
                <span>Account Settings</span>
              </div>
              {isAccountSettingsOpen ? (
                <ChevronDown className="h-4 w-4 text-indigo-500" />
              ) : (
                <ChevronRight className="h-4 w-4 text-slate-400 group-hover:text-slate-600" />
              )}
            </button>

            {/* Sub-navigation Items matching layout schema from image_4fd529.png */}
            {isAccountSettingsOpen && (
              <div className="mt-1 ml-4 pl-3 border-l border-slate-100 flex flex-col gap-1 py-1">
                {(["Profile", "Security", "Notifications", "Integrations"] as const).map((subTab) => (
                  <button
                    key={subTab}
                    onClick={() => setActiveSubTab(subTab)}
                    className={`w-full text-left px-3 py-2 rounded-lg text-[13.5px] font-semibold transition-all relative ${
                      activeSubTab === subTab
                        ? "text-indigo-600 bg-indigo-50/40 font-bold"
                        : "text-slate-500 hover:text-slate-800 hover:bg-slate-50/60"
                    }`}
                  >
                    {activeSubTab === subTab && (
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-indigo-600 rounded-full" />
                    )}
                    <span className={activeSubTab === subTab ? "pl-1.5" : ""}>{subTab}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Dummy Navigation Placeholders mirroring Preclinic Ecosystem */}
          {[
            { label: "Website Settings", icon: Globe },
            { label: "Clinic Settings", icon: Briefcase },
            { label: "App Settings", icon: Smartphone },
            { label: "System Settings", icon: Sliders },
            { label: "Finance & Accounts", icon: Sliders },
            { label: "Other Settings", icon: Sliders },
          ].map((item, idx) => (
            <button
              key={idx}
              className="w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-[14.5px] font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-50 transition-all text-left"
            >
              <div className="flex items-center gap-3">
                <item.icon className="h-[18px] w-[18px] text-slate-400" />
                <span>{item.label}</span>
              </div>
              <ChevronRight className="h-4 w-4 text-slate-400" />
            </button>
          ))}
        </div>

        {/* --- RIGHT CONFIGURATION WORKSPACE PANEL --- */}
        <div className="lg:col-span-3 bg-white border border-slate-200/60 rounded-2xl shadow-xs overflow-hidden">
          <form onSubmit={handleSaveChanges}>
            
            {/* Context Header Check mapping */}
            {activeSubTab === "Profile" ? (
              <div className="p-6 md:p-8 space-y-8">
                
                {/* 1. BASIC INFORMATION SECTION */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 tracking-tight">Basic Information</h3>
                    <div className="h-px bg-slate-100 w-full mt-3" />
                  </div>

                  {/* Profile Upload Element */}
                  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                    <label className="text-[13.5px] font-bold text-slate-600 w-32 shrink-0">
                      Profile Image <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative group cursor-pointer" onClick={triggerFileSelect}>
                      <div className="h-20 w-20 rounded-full overflow-hidden border-2 border-slate-200 shadow-inner bg-slate-50 relative">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={formData.avatarUrl} 
                          alt="Profile Avatar Target Preview" 
                          className="h-full w-full object-cover transition-transform group-hover:scale-105 duration-200"
                        />
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Camera className="h-5 w-5 text-white" />
                        </div>
                      </div>
                      <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleAvatarChange} 
                        className="hidden" 
                        accept="image/*"
                      />
                    </div>
                  </div>

                  {/* Identity Rows */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">
                        First Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-[14px] font-medium placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">
                        Last Name <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-[14px] font-medium placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">
                        Email <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-[14px] font-medium placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">
                        Phone Number <span className="text-rose-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-[14px] font-medium placeholder:text-slate-400 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. ADDRESS INFORMATION SECTION */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-800 tracking-tight">Address Information</h3>
                    <div className="h-px bg-slate-100 w-full mt-3" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">Address Line 1</label>
                      <input
                        type="text"
                        name="addressLine1"
                        value={formData.addressLine1}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">Address Line 2</label>
                      <input
                        type="text"
                        name="addressLine2"
                        value={formData.addressLine2}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">Country</label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all appearance-none cursor-pointer"
                      >
                        <option value="">Select</option>
                        <option value="US">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="IN">India</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">State</label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all appearance-none cursor-pointer"
                      >
                        <option value="">Select</option>
                        <option value="CA">California</option>
                        <option value="TX">Texas</option>
                        <option value="DL">Delhi</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">City</label>
                      <select
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all appearance-none cursor-pointer"
                      >
                        <option value="">Select</option>
                        <option value="LA">Los Angeles</option>
                        <option value="HOU">Houston</option>
                        <option value="ND">New Delhi</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[13.5px] font-bold text-slate-600">Pincode</label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-800 text-[14px] font-medium outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-50 transition-all"
                      />
                    </div>
                  </div>
                </div>

                {/* --- FOOTER ACTION SUBMIT MODULE CONTAINER --- */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3.5">
                  {saveSuccess && (
                    <span className="text-emerald-600 text-sm font-semibold flex items-center gap-1.5 animate-fade-in">
                      <Check className="h-4 w-4 stroke-[3]" /> Changes saved successfully!
                    </span>
                  )}
                  <button
                    type="button"
                    className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-[14px] font-bold hover:bg-slate-50 active:scale-98 transition-all focus:outline-none"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="px-5 py-2.5 rounded-xl bg-[#1e3a8a] text-white text-[14px] font-bold shadow-xs hover:bg-opacity-95 active:scale-98 transition-all disabled:opacity-50 focus:outline-none"
                  >
                    {isSaving ? "Saving..." : "Save Changes"}
                  </button>
                </div>

              </div>
            ) : (
              /* Alternate Tab Mock States */
              <div className="p-12 text-center text-slate-400 text-sm font-medium">
                {activeSubTab} parameters workspace panel view configured here.
              </div>
            )}

          </form>
        </div>
        
      </div>
    </div>
  );
}