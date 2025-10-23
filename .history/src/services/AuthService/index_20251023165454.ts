"use server";
import { axiosInstance } from "@/lib/AxiosInstance";
import { jwtDecode } from "jwt-decode";
import { cookies } from "next/headers";
import { FieldValues } from "react-hook-form";

// ! Register User
export const registerUser = async (userData: FieldValues) => {
  try {
    const { data } = await axiosInstance.post("/users/register", userData);
    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};

// ! Login User
export const loginUser = async (userData: FieldValues) => {
  try {
    const { data } = await axiosInstance.post("/auth/login", userData);
    if (data?.success) {
      (await cookies()).set("access_token", data?.data?.accessToken);
    }
    return data;
  } catch (error: any) {
    throw new Error(error);
  }
};

// ! Logout User
export const logoutUser = async () => {
  (await cookies()).delete("access_token");
};

// get user by decoding the access token
export const getCurrentUser = async () => {
  // Get token from cookies
  const accessToken = (await cookies()).get("access_token")?.value;

  if (!accessToken) return null;

  try {
    // Backend route `/users/me` already auth() middleware use kore
    const { data } = await axiosInstance.get("/users/me", {
      headers: {
        Authorization: `Bearer ${accessToken}`, // add token header
      },
    });

    return data; // backend e user object return korche
  } catch (err) {
    console.error("Failed to fetch current user:", err);
    return null;
  }
};
