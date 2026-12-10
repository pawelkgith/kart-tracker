import axios, { AxiosError } from "axios";
import type { ApiErrorResponse } from "../types/api";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export function extractErrorMessage(err: unknown): string {
  if(err instanceof AxiosError) {
    const data = err.response?.data as ApiErrorResponse | undefined;
    if(data?.message) {
      return Array.isArray(data.message) ? data.message.join(", ") : data.message; 
    }
    return err.message || 'Server communication error';
  }
  if(err instanceof Error) {
    return err.message;
  }
  return "Unexpected error";
}