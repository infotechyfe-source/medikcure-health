"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import HospitalAdminForm from "@/components/super-admin/HospitalAdminForm";

interface Hospital {
  id: number;
  name: string;
}

export interface HospitalAdminFormData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
  hospitalId: string;
  isActive: boolean;
}

const initialState: HospitalAdminFormData = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  hospitalId: "",
  isActive: true,
};

export default function CreateHospitalAdminPage() {
  const router = useRouter();

  const [formData, setFormData] =
    useState<HospitalAdminFormData>(initialState);

  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  const [loading, setLoading] = useState(false);

  const [fetchingHospitals, setFetchingHospitals] =
    useState(true);

  const [error, setError] = useState("");

  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchHospitals();
  }, []);

  async function fetchHospitals() {
    try {
      const res = await fetch("/api/super-admin/hospitals");

      const data = await res.json();

      if (res.ok) {
        setHospitals(data.hospitals);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFetchingHospitals(false);
    }
  }

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleStatus(active: boolean) {
    setFormData((prev) => ({
      ...prev,
      isActive: active,
    }));
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      setError(
        "Password and Confirm Password do not match."
      );
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(
        "/api/super-admin/hospital-admins",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            fullName: formData.fullName,
            email: formData.email,
            phone: formData.phone,
            password: formData.password,
            hospitalId: Number(
              formData.hospitalId
            ),
            isActive: formData.isActive,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message ||
            "Unable to create Hospital Admin."
        );
      }

      setSuccess(
        "Hospital Admin created successfully."
      );

      setTimeout(() => {
        router.push(
          "/super-admin/hospital-admins"
        );
      }, 1500);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <HospitalAdminForm
      formData={formData}
      hospitals={hospitals}
      loading={loading}
      fetchingHospitals={
        fetchingHospitals
      }
      error={error}
      success={success}
      onChange={handleChange}
      onStatusChange={handleStatus}
      onSubmit={handleSubmit}
    />
  );
}