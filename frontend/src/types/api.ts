export interface Driver {
  id: number;
  nickname: string;
  email: string;
  phoneEncrypted?: string;
  createdAt: string;
}

export interface Track {
  id: number;
  name: string;
  city: string;
  lengthMeters?: number | null;
  createdAt?: string;
}

export interface Session {
  id: number;
  title?: string;
  notes?: string;
  bestLapMs: number;
  sessionDate?: string;
  driverId: number;
  trackId: number;
  driver?: Driver;
  track?: Track;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  count: number;
  offset: number;
  limit: number;
}

export interface ApiErrorResponse {
  statusCode: number;
  message: string | string[];
  timestamp?: string;
  path?: string;
}