import { apiClient, extractErrorMessage } from "./client";
import type { Driver, PaginatedResponse, Session, Track } from "../types/api";
import type { SortOrder } from "../components/ui/DataTable";

export interface SessionsQueryParams {
  limit: number;
  offset: number;
  sortBy?: string;
  order?: SortOrder
}

export async function fetchSessions(
  params: SessionsQueryParams,
): Promise<PaginatedResponse<Session>> {
  try {
    const { data } = await apiClient.get<PaginatedResponse<Session>>('/sessions', {
      params
    });
    return data;
  } catch(err) {
    throw new Error(extractErrorMessage(err), { cause: err });
  }
} 

export async function fetchSessionById(id: number): Promise<Session> {
  try {
    const { data } = await apiClient.get<Session>(`/sessions/${id}`);
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err), { cause: err });
  }
}

export async function fetchDrivers(): Promise<Driver[]> {
  try {
    const { data } = await apiClient.get<Driver[]>('/drivers');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err), { cause: err });
  }
}

export async function fetchTracks(): Promise<Track[]> {
  try {
    const { data } = await apiClient.get<Track[]>('/tracks');
    return data;
  } catch (err) {
    throw new Error(extractErrorMessage(err), { cause: err });
  }
}