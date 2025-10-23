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

export const searchColleges = async (query: string) => {
  try {
    const { data } = await axiosInstance.get(
      `/colleges/search?query=${encodeURIComponent(query)}`
    );

    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
