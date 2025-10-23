"use server";

import { axiosInstance } from "@/lib/AxiosInstance";

export const getReviews = async () => {
  try {
    const { data } = await axiosInstance.get("my-colleges/reviews/");

    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};


