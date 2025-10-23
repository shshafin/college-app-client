"use server";

import { axiosInstance } from "@/lib/AxiosInstance";
import { cookies } from "next/headers";

// Create Admission
export const createAdmission = async (formData: FormData) => {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    if (!token) {
      throw new Error("Authentication token not found. Please login again.");
    }

    const { data } = await axiosInstance.post("/admissions/create", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
        Authorization: `Bearer ${token}`,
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
    console.log(data);
    return data;
  } catch (error: any) {
    console.error(
      "Create admission error:",
      error.response?.data || error.message
    );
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
