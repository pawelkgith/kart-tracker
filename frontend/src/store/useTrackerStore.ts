import type { Driver, PaginatedResponse, Session, Track } from "../types/api";
import { createInitialTableState, type TableQueryOverrides, type TableSliceState } from "./tableSlice";
import { apiClient, extractErrorMessage } from "../api/client";
import { create } from "zustand";
import type { SortOrder } from "../components/ui/DataTable";

export type TableResource = 'sessions' | 'drivers' | 'tracks';

const RESOURCE_ENDPOINTS: Record<TableResource, string> = {
  sessions: '/sessions',
  drivers: '/drivers',
  tracks: '/tracks'
};

interface TrackerState {
  sessions: TableSliceState<Session>;
  drivers: TableSliceState<Driver>;
  tracks: TableSliceState<Track>;

  loadResource: (resource: TableResource, overrides?: TableQueryOverrides) => Promise<void>;
  setResourcePage: (resource: TableResource, newOffset: number) => Promise<void>;
  setResourceLimit: (resource: TableResource, newLimit: number) => Promise<void>;
  toggleResourceSort: (resource: TableResource, columnKey: string) => Promise<void>;
  createResource: <TData, TBody>(
    resource: TableResource,
    payload: TBody
  ) => Promise<TData>;
  updateResource: <TData, TBody>(
    resource: TableResource,
    id: number,
    payload: TBody
  ) => Promise<TData>;
};

function normalizePaginated<T>(
  payload: PaginatedResponse<T> | T[],
  fallbackLimit: number,
  fallbackOffset: number,
): { items: T[]; total: number } {
  if(Array.isArray(payload)) {
    return {
      items: payload.slice(fallbackOffset, fallbackOffset + fallbackLimit),
      total: payload.length
    };
  }
  return {
    items: payload.data,
    total: Number(payload.total) || 0
  };
}

export const useTrackerStore = create<TrackerState>((set, get) => ({
  sessions: createInitialTableState<Session>('id', "ASC", 10),
  drivers: createInitialTableState<Driver>('id', "ASC", 10),
  tracks: createInitialTableState<Track>('id', "ASC", 10),

  loadResource: async (resource, overrides) => {
    const current = get()[resource];
    const nextLimit = overrides?.limit ?? current.limit;
    const nextOffset = overrides?.offset ?? current.offset;
    const nextSortBy = overrides?.sortBy ?? current.sortBy;
    const nextOrder = overrides?.order ?? current.order;

    set((state) => ({
      [resource]: {
        ...state[resource],
        isLoading: true,
        error: null,
        limit: nextLimit,
        offset: nextOffset,
        sortBy: nextSortBy,
        order: nextOrder
      },
    }));

    try {
      const endpoint = RESOURCE_ENDPOINTS[resource];

      if (resource === 'sessions') {
        const { data } = await apiClient.get<PaginatedResponse<Session> | Session[]>(
          endpoint,
          { params: { limit: nextLimit, offset: nextOffset, sortBy: nextSortBy, order: nextOrder } },
        );
        const normalized = normalizePaginated(data, nextLimit, nextOffset);
        set((state) => ({
          sessions: { ...state.sessions, items: normalized.items, total: normalized.total, isLoading: false },
        }));
      } else if (resource === 'drivers') {
        const { data } = await apiClient.get<PaginatedResponse<Driver> | Driver[]>(
          endpoint,
          { params: { limit: nextLimit, offset: nextOffset, sortBy: nextSortBy, order: nextOrder } },
        );
        const normalized = normalizePaginated(data, nextLimit, nextOffset);
        set((state) => ({
          drivers: { ...state.drivers, items: normalized.items, total: normalized.total, isLoading: false },
        }));
      } else {
        const { data } = await apiClient.get<PaginatedResponse<Track> | Track[]>(
          endpoint,
          { params: { limit: nextLimit, offset: nextOffset, sortBy: nextSortBy, order: nextOrder } },
        );
        const normalized = normalizePaginated(data, nextLimit, nextOffset);
        set((state) => ({
          tracks: { ...state.tracks, items: normalized.items, total: normalized.total, isLoading: false },
        }));
      }
    } catch(err) {
      set((state) => ({
        [resource]: {
          ...state[resource],
          isLoading: false,
          error: extractErrorMessage(err),
        }
      }));
    }
  },

  setResourcePage: async (resource, newOffset) => {
    await get().loadResource(resource, { offset: newOffset });
  },

  setResourceLimit: async (resource, newLimit) => {
    await get().loadResource(resource, { limit: newLimit, offset: 0 });
  },

  toggleResourceSort: async(resource, columnKey) => {
    const { sortBy, order } = get()[resource];
    const nextOrder: SortOrder =
      sortBy === columnKey && order === 'ASC' ? 'DESC' : 'ASC';
    await get().loadResource(resource, { sortBy: columnKey, order: nextOrder, offset: 0 })
  },

  createResource: async(resource, payload) => {
    const endpoint = RESOURCE_ENDPOINTS[resource];
    try {
      const { data } = await apiClient.post(endpoint, payload);
      await get().loadResource(resource, { offset: 0 });
      return data;
    } catch(err) {
      throw new Error(extractErrorMessage(err), { cause: err });
    }
  },

  updateResource: async(resource, id, payload) => {
    const endpoint = `${RESOURCE_ENDPOINTS[resource]}/${id}`;
    try {
      const { data } = await apiClient.patch(endpoint, payload);
      await get().loadResource(resource);
      return data;
    } catch(err) {
      throw new Error(extractErrorMessage(err), { cause: err });
    }
  }
}));