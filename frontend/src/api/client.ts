import axios from "axios";
import { clearAuthSession, getTenantSlug, getToken } from "../storage/authStorage";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000",
});

apiClient.interceptors.request.use((config) => {
  const token = getToken();
  const tenantSlug = getTenantSlug();

  config.headers = config.headers || {};

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  if (tenantSlug) {
    config.headers["x-tenant-slug"] = tenantSlug;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      clearAuthSession();
    }
    return Promise.reject(error);
  }
);