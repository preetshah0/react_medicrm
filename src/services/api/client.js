import axios from "axios";
import { axiosInstance } from "../../lib/axios";

export class ApiError extends Error {
  constructor(message, statusCode = 500, details = null) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.details = details;
  }
}

export async function apiRequest(endpoint, options = {}) {
  const { method = "GET", body, params, headers = {}, signal, bypassAuth = false } = options;

  const requestHeaders = { ...headers };
  if (typeof FormData !== "undefined" && body instanceof FormData) {
    delete requestHeaders["Content-Type"];
  }

  try {
    const response = await axiosInstance.request({
      url: endpoint,
      method,
      data: body,
      params,
      headers: requestHeaders,
      signal,
      bypassAuth,
    });

    if (response.status === 204 || response.data == null) {
      return null;
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status || 500;
      const data = error.response?.data || {};
      const message =
        data.detail ||
        data.message ||
        error.message ||
        "Something went wrong. Please try again.";
      throw new ApiError(message, status, data.errors || data);
    }
    throw new ApiError(error?.message || "Unexpected error", 500);
  }
}

