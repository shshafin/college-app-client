"use server";

import { axiosInstance } from "@/lib/AxiosInstance/axiosInstance";

// Create Admission
export const createAdmission = async (formData: FormData) => {
  try {
    const { data } = await axiosInstance.post("/admissions/create", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    console.log(data);

    return data;
  } catch (error: any) {
    throw new Error(error.message);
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
