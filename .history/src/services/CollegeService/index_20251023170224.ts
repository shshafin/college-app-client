"use server";

import { axiosInstance } from "@/lib/AxiosInstance";


export const getColleges = async () => {
  try {
    const { data } = await axiosInstance.get("/item-categories");

    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};
