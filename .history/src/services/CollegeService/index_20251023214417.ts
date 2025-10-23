"use server";

import { axiosInstance } from "@/lib/AxiosInstance";

export const getColleges = async () => {
  try {
    const { data } = await axiosInstance.get("/colleges/all");

    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const getCollegeById = async (id: string) => {
  try {
    const { data } = await axiosInstance.get(`/colleges/${id}`);

    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

export const searchCollegesByName = async (name: string) => {
  try {
    const { data } = await axiosInstance.get(`/colleges/search`, {
      params: { name }, // send the search term as query param
    });

    return data; // will contain { statusCode, success, message, data: colleges }
  } catch (error: any) {
    throw new Error(error.message || "Failed to search colleges");
  }
};
