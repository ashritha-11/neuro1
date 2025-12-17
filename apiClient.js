// simple axios client — optional if you call backend. If you don't have a backend, components fall back to localStorage.
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

apiClient.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("nfx_token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default apiClient;
