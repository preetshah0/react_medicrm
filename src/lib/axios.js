import axios from "axios";
import ENV from "../config/env";

// Create an Axios instance in local storage
const TOKEN_KEY = "medicrm_token";

// Create an Axios instance for making HTTP requests
export const axiosInstance = axios.create({
  baseURL: ENV.API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

// Attach Bearer token if present
axiosInstance.interceptors.request.use(
  (config) => {
    //To Fetch Token from local storage
    const token = localStorage.getItem(TOKEN_KEY);
    if (token && !config.bypassAuth) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Handle global 401 unauthorized responses
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem(TOKEN_KEY);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;

