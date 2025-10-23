"use server";

import { axiosInstance } from "@/lib/AxiosInstance";

// Create Admission
The error occurs because localStorage is not available during server-side rendering (SSR) in Next.js. You're trying to access it in a Server Component or during SSR.
Solution: Use Cookies for Server-Side Authentication
Here's how to fix it:
Option 1: Use Cookies (Recommended for Next.js App Router)
typescriptimport { cookies } from 'next/headers';

export const createAdmission = async (formData: FormData) => {
  try {
    // Get token from cookies (server-side safe)
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    
    if (!token) {
      throw new Error('Authentication token not found. Please login again.');
    }

    const { data } = await axiosInstance.post("/admissions/create", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        "Authorization": `Bearer ${token}`,
      },
    });

    console.log("Admission created successfully:", data);
    return data;
  } catch (error: any) {
    console.error(
      "Create admission error:",
      error.response?.data || error.message
    );

    throw new Error(
      error.response?.data?.message ||
        "Failed to create admission. Please try again."
    );
  }
};
// Get My Admissions
export const getMyAdmissions = async () => {
  try {
    const { data } = await axiosInstance.get("/admissions/my");
    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

// Get Admission by ID
export const getAdmissionById = async (id: string) => {
  try {
    const { data } = await axiosInstance.get(`/admissions/${id}`);
    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
