"use server";

import axios from "axios";
import { cookies } from "next/headers";
import { envConfig } from "@/config/envConfig";

export const serverAxios = axios.create({
  baseURL: envConfig.base_Api,
});

serverAxios.interceptors.request.use(async (config) => {
  const cookieStore = cookies();
  const cookie = cookieStore.get("accessToken");
  const accessToken = cookie?.value;

  if (accessToken && config.headers) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});
