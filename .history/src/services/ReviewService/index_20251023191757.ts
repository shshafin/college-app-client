"use server";

import { axiosInstance } from "@/lib/AxiosInstance";

export const getReviews = async (collegeId: any) => {
  try {
    const { data } = await axiosInstance.get(
      `my-colleges/reviews/${collegeId}`
    );

    return data;
  } catch (error: any) {
    throw new Error(error.message);
  }
};

