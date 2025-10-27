// axiosClient.ts
// Centralized Axios instance for the client app.
// - Sets a baseURL (from NEXT_PUBLIC_API_URL or defaults to localhost)
// - Injects Authorization header from localStorage if present
// - Exports the typed axios instance for reuse across api/* wrappers

import axios from "axios";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const axiosClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor: attach token (if any)
axiosClient.interceptors.request.use((config) => {
  try {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  } catch (e) {
    // ignore localStorage errors
  }
  return config;
});

export default axiosClient;
