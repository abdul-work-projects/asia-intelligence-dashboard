import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  User,
  Entity,
  Alert,
  Country,
  FieldNote,
  EntityFilters,
  AlertFilters,
} from "@/types";
import {
  entities as initialEntities,
  alerts as initialAlerts,
  countries as initialCountries,
  fieldNotes as initialFieldNotes,
  users,
  mockCredentials,
} from "@/data";

// Auth Store
interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (name: string, email: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: (email: string, password: string) => {
        const cred = mockCredentials.find(
          (c) => c.email === email && c.password === password
        );
        if (cred) {
          const user = users.find((u) => u.id === cred.userId);
          if (user) {
            set({ user, isAuthenticated: true });
            return true;
          }
        }
        return false;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
      updateProfile: (name: string, email: string) => {
        const currentUser = get().user;
        if (currentUser) {
          set({ user: { ...currentUser, name, email } });
        }
      },
    }),
    { name: "auth-storage" }
  )
);

// Watchlist Store
interface WatchlistState {
  watchedEntities: string[];
  watchedAlerts: string[];
  toggleEntityWatch: (entityId: string) => void;
  toggleAlertWatch: (alertId: string) => void;
  isEntityWatched: (entityId: string) => boolean;
  isAlertWatched: (alertId: string) => boolean;
}

export const useWatchlistStore = create<WatchlistState>()(
  persist(
    (set, get) => ({
      watchedEntities: [],
      watchedAlerts: [],
      toggleEntityWatch: (entityId: string) => {
        const current = get().watchedEntities;
        if (current.includes(entityId)) {
          set({ watchedEntities: current.filter((id) => id !== entityId) });
        } else {
          set({ watchedEntities: [...current, entityId] });
        }
      },
      toggleAlertWatch: (alertId: string) => {
        const current = get().watchedAlerts;
        if (current.includes(alertId)) {
          set({ watchedAlerts: current.filter((id) => id !== alertId) });
        } else {
          set({ watchedAlerts: [...current, alertId] });
        }
      },
      isEntityWatched: (entityId: string) => {
        return get().watchedEntities.includes(entityId);
      },
      isAlertWatched: (alertId: string) => {
        return get().watchedAlerts.includes(alertId);
      },
    }),
    { name: "watchlist-storage" }
  )
);

// Data Store (for CRUD operations in admin)
interface DataState {
  entities: Entity[];
  alerts: Alert[];
  countries: Country[];
  fieldNotes: FieldNote[];
  // Entity operations
  addEntity: (entity: Entity) => void;
  updateEntity: (id: string, entity: Partial<Entity>) => void;
  deleteEntity: (id: string) => void;
  getEntity: (id: string) => Entity | undefined;
  // Alert operations
  addAlert: (alert: Alert) => void;
  updateAlert: (id: string, alert: Partial<Alert>) => void;
  deleteAlert: (id: string) => void;
  getAlert: (id: string) => Alert | undefined;
  // Field note operations
  addFieldNote: (note: FieldNote) => void;
  updateFieldNote: (id: string, note: Partial<FieldNote>) => void;
  deleteFieldNote: (id: string) => void;
  getFieldNote: (id: string) => FieldNote | undefined;
  // Country operations
  getCountry: (code: string) => Country | undefined;
  // Filter helpers
  getFilteredEntities: (filters: EntityFilters) => Entity[];
  getFilteredAlerts: (filters: AlertFilters) => Alert[];
}

export const useDataStore = create<DataState>()(
  persist(
    (set, get) => ({
      entities: initialEntities,
      alerts: initialAlerts,
      countries: initialCountries,
      fieldNotes: initialFieldNotes,

      // Entity operations
      addEntity: (entity: Entity) => {
        set({ entities: [...get().entities, entity] });
      },
      updateEntity: (id: string, entityUpdate: Partial<Entity>) => {
        set({
          entities: get().entities.map((e) =>
            e.id === id ? { ...e, ...entityUpdate } : e
          ),
        });
      },
      deleteEntity: (id: string) => {
        set({ entities: get().entities.filter((e) => e.id !== id) });
      },
      getEntity: (id: string) => {
        return get().entities.find((e) => e.id === id);
      },

      // Alert operations
      addAlert: (alert: Alert) => {
        set({ alerts: [...get().alerts, alert] });
      },
      updateAlert: (id: string, alertUpdate: Partial<Alert>) => {
        set({
          alerts: get().alerts.map((a) =>
            a.id === id ? { ...a, ...alertUpdate } : a
          ),
        });
      },
      deleteAlert: (id: string) => {
        set({ alerts: get().alerts.filter((a) => a.id !== id) });
      },
      getAlert: (id: string) => {
        return get().alerts.find((a) => a.id === id);
      },

      // Field note operations
      addFieldNote: (note: FieldNote) => {
        set({ fieldNotes: [...get().fieldNotes, note] });
      },
      updateFieldNote: (id: string, noteUpdate: Partial<FieldNote>) => {
        set({
          fieldNotes: get().fieldNotes.map((n) =>
            n.id === id ? { ...n, ...noteUpdate } : n
          ),
        });
      },
      deleteFieldNote: (id: string) => {
        set({ fieldNotes: get().fieldNotes.filter((n) => n.id !== id) });
      },
      getFieldNote: (id: string) => {
        return get().fieldNotes.find((n) => n.id === id);
      },

      // Country operations
      getCountry: (code: string) => {
        return get().countries.find((c) => c.code === code);
      },

      // Filter helpers
      getFilteredEntities: (filters: EntityFilters) => {
        let result = get().entities;
        if (filters.country) {
          result = result.filter((e) => e.country === filters.country);
        }
        if (filters.type) {
          result = result.filter((e) => e.type === filters.type);
        }
        if (filters.scoreMin !== undefined) {
          result = result.filter((e) => e.score >= filters.scoreMin!);
        }
        if (filters.scoreMax !== undefined) {
          result = result.filter((e) => e.score <= filters.scoreMax!);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          result = result.filter(
            (e) =>
              e.name.toLowerCase().includes(searchLower) ||
              e.narrative.toLowerCase().includes(searchLower)
          );
        }
        return result;
      },
      getFilteredAlerts: (filters: AlertFilters) => {
        let result = get().alerts;
        if (filters.severity) {
          result = result.filter((a) => a.severity === filters.severity);
        }
        if (filters.country) {
          result = result.filter((a) => a.country === filters.country);
        }
        if (filters.search) {
          const searchLower = filters.search.toLowerCase();
          result = result.filter(
            (a) =>
              a.title.toLowerCase().includes(searchLower) ||
              a.summary.toLowerCase().includes(searchLower)
          );
        }
        return result;
      },
    }),
    { name: "data-storage" }
  )
);

// UI State Store (for drawers, modals, etc.)
interface UIState {
  selectedEntityId: string | null;
  selectedAlertId: string | null;
  selectedCountryCode: string | null;
  isEntityDrawerOpen: boolean;
  isAlertDrawerOpen: boolean;
  isCountryDrawerOpen: boolean;
  isMobileSidebarOpen: boolean;
  openEntityDrawer: (id: string) => void;
  closeEntityDrawer: () => void;
  openAlertDrawer: (id: string) => void;
  closeAlertDrawer: () => void;
  openCountryDrawer: (code: string) => void;
  closeCountryDrawer: () => void;
  openMobileSidebar: () => void;
  closeMobileSidebar: () => void;
  toggleMobileSidebar: () => void;
}

export const useUIStore = create<UIState>((set, get) => ({
  selectedEntityId: null,
  selectedAlertId: null,
  selectedCountryCode: null,
  isEntityDrawerOpen: false,
  isAlertDrawerOpen: false,
  isCountryDrawerOpen: false,
  isMobileSidebarOpen: false,
  openEntityDrawer: (id: string) => {
    set({
      selectedEntityId: id,
      isEntityDrawerOpen: true,
      isAlertDrawerOpen: false,
      isCountryDrawerOpen: false,
      isMobileSidebarOpen: false,
    });
  },
  closeEntityDrawer: () => {
    set({ selectedEntityId: null, isEntityDrawerOpen: false });
  },
  openAlertDrawer: (id: string) => {
    set({
      selectedAlertId: id,
      isAlertDrawerOpen: true,
      isEntityDrawerOpen: false,
      isCountryDrawerOpen: false,
      isMobileSidebarOpen: false,
    });
  },
  closeAlertDrawer: () => {
    set({ selectedAlertId: null, isAlertDrawerOpen: false });
  },
  openCountryDrawer: (code: string) => {
    set({
      selectedCountryCode: code,
      isCountryDrawerOpen: true,
      isEntityDrawerOpen: false,
      isAlertDrawerOpen: false,
      isMobileSidebarOpen: false,
    });
  },
  closeCountryDrawer: () => {
    set({ selectedCountryCode: null, isCountryDrawerOpen: false });
  },
  openMobileSidebar: () => {
    set({ isMobileSidebarOpen: true });
  },
  closeMobileSidebar: () => {
    set({ isMobileSidebarOpen: false });
  },
  toggleMobileSidebar: () => {
    set({ isMobileSidebarOpen: !get().isMobileSidebarOpen });
  },
}));
