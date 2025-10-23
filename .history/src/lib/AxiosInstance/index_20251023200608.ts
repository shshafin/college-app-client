import axios from "axios";
import { envConfig } from "@/config/envConfig";

export const axiosInstance = axios.create({
  baseURL: envConfig.base_Api,
});

// ✅ Client-side interceptor
axiosInstance.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const accessToken = localStorage.getItem("accessToken");
      if (accessToken && config.headers) {
        config.headers.Authorization = `Bearer ${accessToken}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error(
      "Axios response error:",
      error.response?.data || error.message
    );
    return Promise.reject(error);
  }
);
