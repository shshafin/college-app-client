"use server";

import { axiosInstance } from "@/lib/AxiosInstance";

// Create Admission
export const createAdmission = async (formData: FormData) => {
  try {
    // Get the token from localStorage, cookies, or your auth state
    const token = localStorage.getItem("access_token"); // or however you store your auth token

    if (!token) {
      throw new Error("Authentication token not found. Please login again.");
    }

    const { data } = await axiosInstance.post("/admissions/create", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`, // Add the Authorization header
      },
    });

    console.log("Admission created successfully:", data);
    return data;
  } catch (error: any) {
    console.error(
      "Create admission error:",
      error.response?.data || error.message
    );

    // Throw a descriptive error for UI-level handling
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
