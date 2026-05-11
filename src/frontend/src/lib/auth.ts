import { createBackendActor } from "@/lib/backend";
import { useAuthStore } from "@/store/authStore";
import type { AuthRole } from "@/store/authStore";
/**
 * auth.ts
 * Internet Identity auth hook — wraps useInternetIdentity from
 * @caffeineai/core-infrastructure and syncs role to authStore.
 * Demo mode bypasses Internet Identity entirely.
 */
import { useActor, useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useEffect, useRef } from "react";
import { Role } from "../backend";

export function useAuth() {
  const {
    identity,
    login,
    clear,
    isAuthenticated: iiAuthenticated,
    isInitializing,
  } = useInternetIdentity();
  const { actor, isFetching } = useActor(createBackendActor);

  const setPrincipal = useAuthStore((s) => s.setPrincipal);
  const setRole = useAuthStore((s) => s.setRole);
  const setIsAuthenticated = useAuthStore((s) => s.setIsAuthenticated);
  const storeLogout = useAuthStore((s) => s.logout);
  const principal = useAuthStore((s) => s.principal);
  const role = useAuthStore((s) => s.role);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const isDemoMode = useAuthStore((s) => s.isDemoMode);

  const roleFetched = useRef(false);

  // Sync isAuthenticated into store — but only when NOT in demo mode
  useEffect(() => {
    if (isDemoMode) return; // demo mode owns the auth state
    setIsAuthenticated(iiAuthenticated);
    if (!iiAuthenticated) {
      setPrincipal(null);
      setRole(null);
      roleFetched.current = false;
    }
  }, [iiAuthenticated, isDemoMode, setIsAuthenticated, setPrincipal, setRole]);

  // Fetch and store role when actor + identity are ready (skip in demo mode)
  useEffect(() => {
    if (isDemoMode) return;
    if (!actor || !identity || isFetching || roleFetched.current) return;

    const p = identity.getPrincipal();
    setPrincipal(p.toText());

    (async () => {
      try {
        const backendRole = await actor.getRole(p);
        const mapped: AuthRole =
          backendRole === Role.admin
            ? "admin"
            : backendRole === Role.client
              ? "client"
              : backendRole === Role.technician
                ? "technician"
                : null;
        setRole(mapped);
        roleFetched.current = true;
      } catch {
        // Role fetch failed — keep null
      }
    })();
  }, [actor, identity, isFetching, isDemoMode, setPrincipal, setRole]);

  const handleLogin = () => {
    roleFetched.current = false;
    login();
  };

  const handleLogout = () => {
    clear();
    storeLogout();
    roleFetched.current = false;
  };

  return {
    isAuthenticated,
    isInitializing: isInitializing && !isDemoMode,
    principal,
    role,
    identity,
    actor,
    login: handleLogin,
    logout: handleLogout,
  };
}
