/**
 * backend.ts
 * Singleton wrapper around the generated Backend class.
 * Import `getBackend()` (async) or `useBackendActor()` (sync React hook via useActor).
 */
import { createActorWithConfig } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";
import type { backendInterface } from "../backend.d.ts";

export type { backendInterface };

/**
 * Creates the backend actor with platform config.
 * Used by useActor() in React Query hooks.
 */
export const createBackendActor = createActor;

/**
 * One-shot async getter — use outside of React hooks.
 */
export async function getBackend(): Promise<backendInterface> {
  return createActorWithConfig(createActor);
}
