import type { UserRole } from "@/components/Layout";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type AuthRole = "admin" | "client" | "technician" | null;

export const DEMO_PRINCIPAL = "demo-admin-principal";

export const REFRESH_RATE_OPTIONS = [1000, 3000, 5000, 10000, 30000] as const;
export type RefreshRate = (typeof REFRESH_RATE_OPTIONS)[number];

interface AuthState {
  principal: string | null;
  role: AuthRole;
  isAuthenticated: boolean;
  isDemoMode: boolean;
  sidebarCollapsed: boolean;
  refreshRate: RefreshRate;
  setPrincipal: (principal: string | null) => void;
  setRole: (role: AuthRole) => void;
  setIsAuthenticated: (val: boolean) => void;
  enterDemoMode: () => void;
  exitDemoMode: () => void;
  logout: () => void;
  setSidebarCollapsed: (val: boolean) => void;
  toggleSidebar: () => void;
  setRefreshRate: (rate: RefreshRate) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      principal: null,
      role: null,
      isAuthenticated: false,
      isDemoMode: false,
      sidebarCollapsed: false,
      refreshRate: 3000 as RefreshRate,
      setPrincipal: (principal) => set({ principal }),
      setRole: (role) => set({ role }),
      setIsAuthenticated: (isAuthenticated) => set({ isAuthenticated }),
      enterDemoMode: () =>
        set({
          isDemoMode: true,
          isAuthenticated: true,
          role: "admin",
          principal: DEMO_PRINCIPAL,
        }),
      exitDemoMode: () =>
        set({
          isDemoMode: false,
          isAuthenticated: false,
          role: null,
          principal: null,
        }),
      logout: () =>
        set({
          principal: null,
          role: null,
          isAuthenticated: false,
          isDemoMode: false,
        }),
      setSidebarCollapsed: (sidebarCollapsed) => set({ sidebarCollapsed }),
      toggleSidebar: () =>
        set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setRefreshRate: (refreshRate) => set({ refreshRate }),
    }),
    {
      name: "aiec-auth",
      partialize: (state) => ({
        principal: state.principal,
        role: state.role,
        isAuthenticated: state.isAuthenticated,
        isDemoMode: state.isDemoMode,
        sidebarCollapsed: state.sidebarCollapsed,
        refreshRate: state.refreshRate,
      }),
    },
  ),
);

/** Map backend Role enum string to UserRole for Layout compatibility */
export function backendRoleToUserRole(role: AuthRole): UserRole {
  switch (role) {
    case "admin":
      return "admin";
    case "client":
      return "client";
    case "technician":
      return "technician";
    default:
      return "client";
  }
}
