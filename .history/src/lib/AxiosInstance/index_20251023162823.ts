"use server";

import { envConfig } from "@/config/envConfig";
import axios from "axios";
import { cookies } from "next/headers";

// Create axios instance
export const axiosInstance = axios.create({
  baseURL: envConfig.base_Api,
});

// Add request interceptor
axiosInstance.interceptors.request.use(
  async (config) => {
    try {
      const cookieStore = cookies(); // server-side cookie store

      // Next.js 13.5+ style
      let accessToken = cookieStore.get("accessToken")?.value;

      // If get() not supported, fallback to iterating cookies
      if (!accessToken) {
        const allCookies = cookieStore.getAll(); // getAll returns array of { name, value }
        const tokenCookie = allCookies.find((c) => c.name === "accessToken");
        accessToken = tokenCookie?.value;
      }

      if (accessToken && config.headers) {
        config.headers.Authorization = `Bearer ${accessToken}`; // commonly Bearer token
      }

      return config;
    } catch (err) {
      console.error("Axios request interceptor error:", err);
      return config;
    }
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error(
      "Axios response error:",
      error.response?.data || error.message
    );
    return Promise.reject(error);
  }
);
