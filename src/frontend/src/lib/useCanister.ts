import { createBackendActor } from "@/lib/backend";
import { useAuthStore } from "@/store/authStore";
import { useActor } from "@caffeineai/core-infrastructure";
/**
 * useCanister.ts
 * React Query hooks that wire frontend to backend actor methods.
 * All hooks use staleTime:0 and refetchInterval from the global refresh rate store.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AMCContract,
  AuditLog,
  Building,
  BuildingId,
  CreateJobInput,
  Elevator,
  ElevatorId,
  Job,
  JobId,
  JobState,
  KPIData,
  OrgId,
  PayoutSummary,
  TechId,
  Technician,
} from "../backend";

export const STALE = 0;

function useBackend() {
  return useActor(createBackendActor);
}

// ─── Jobs ─────────────────────────────────────────────────────────────────────

export function useJobs(orgId?: OrgId | null, techId?: TechId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<Job[]>({
    queryKey: ["jobs", String(orgId ?? "all"), String(techId ?? "all")],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listJobs(orgId ?? null, techId ?? null);
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE,
    refetchInterval,
  });
}

export function useJob(id: JobId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<Job | null>({
    queryKey: ["job", String(id)],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const result = await actor.getJob(id);
      if (result.__kind__ === "ok") return result.ok;
      return null;
    },
    enabled: !!actor && !isFetching && id !== null,
    staleTime: STALE,
    refetchInterval,
  });
}

export function useCreateJob() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (input: CreateJobInput) => {
      if (!actor) throw new Error("Actor not ready");
      const result = await actor.createJob(input);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["jobs"] }),
  });
}

export function useUpdateJobState() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      jobId,
      newState,
    }: {
      jobId: JobId;
      newState: JobState;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const result = await actor.updateJobState(jobId, newState);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["jobs"] });
      qc.invalidateQueries({ queryKey: ["job"] });
    },
  });
}

export function useAdminOverride() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      jobId,
      targetState,
      reason,
    }: {
      jobId: JobId;
      targetState: JobState;
      reason: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const result = await actor.adminOverride(jobId, targetState, reason);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["jobs"] });
      qc.invalidateQueries({ queryKey: ["job"] });
      qc.invalidateQueries({ queryKey: ["audit"] });
    },
  });
}

// ─── Buildings ────────────────────────────────────────────────────────────────

export function useBuildings(orgId?: OrgId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<Building[]>({
    queryKey: ["buildings", String(orgId ?? "all")],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBuildings(orgId ?? null);
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE,
    refetchInterval,
  });
}

export function useBuilding(id: BuildingId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<Building | null>({
    queryKey: ["building", String(id)],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const result = await actor.getBuilding(id);
      if (result.__kind__ === "ok") return result.ok;
      return null;
    },
    enabled: !!actor && !isFetching && id !== null,
    staleTime: STALE,
    refetchInterval,
  });
}

// ─── Elevators ────────────────────────────────────────────────────────────────

export function useElevators(buildingId: BuildingId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<Elevator[]>({
    queryKey: ["elevators", String(buildingId)],
    queryFn: async () => {
      if (!actor || buildingId === null) return [];
      return actor.listElevators(buildingId);
    },
    enabled: !!actor && !isFetching && buildingId !== null,
    staleTime: STALE,
    refetchInterval,
  });
}

/** Fetch elevators across all buildings — aggregates per-building queries. */
export function useAllElevators() {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  const { data: buildings = [] } = useQuery({
    queryKey: ["buildings", "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBuildings(null);
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE,
    refetchInterval,
  });

  return useQuery<Elevator[]>({
    queryKey: [
      "elevators",
      "all",
      buildings.map((b) => String(b.id)).join(","),
    ],
    queryFn: async () => {
      if (!actor || buildings.length === 0) return [];
      const results = await Promise.all(
        buildings.map((b) => actor.listElevators(b.id)),
      );
      return results.flat();
    },
    enabled: !!actor && !isFetching && buildings.length > 0,
    staleTime: STALE,
    refetchInterval,
  });
}

export function useComplianceStatus(elevatorId: ElevatorId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery({
    queryKey: ["compliance", String(elevatorId)],
    queryFn: async () => {
      if (!actor || elevatorId === null) return null;
      const result = await actor.getComplianceStatus(elevatorId);
      if (result.__kind__ === "ok") return result.ok;
      return null;
    },
    enabled: !!actor && !isFetching && elevatorId !== null,
    staleTime: STALE,
    refetchInterval,
  });
}

// ─── Technicians ──────────────────────────────────────────────────────────────

export function useTechnicians(orgId?: OrgId | null, city?: string | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<Technician[]>({
    queryKey: ["technicians", String(orgId ?? "all"), city ?? "all"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listTechnicians(orgId ?? null, city ?? null);
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE,
    refetchInterval,
  });
}

export function useTechnician(id: TechId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<Technician | null>({
    queryKey: ["technician", String(id)],
    queryFn: async () => {
      if (!actor || id === null) return null;
      const result = await actor.getTechnician(id);
      if (result.__kind__ === "ok") return result.ok;
      return null;
    },
    enabled: !!actor && !isFetching && id !== null,
    staleTime: STALE,
    refetchInterval,
  });
}

// ─── KPIs ─────────────────────────────────────────────────────────────────────

export function useKPIs() {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<KPIData>({
    queryKey: ["kpis"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getKPIs();
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE,
    refetchInterval,
  });
}

// ─── Audit Log ────────────────────────────────────────────────────────────────

export function useAuditLog(entityId: string | null, limit = 50n, offset = 0n) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<AuditLog[]>({
    queryKey: ["audit", entityId, String(limit), String(offset)],
    queryFn: async () => {
      if (!actor || !entityId) return [];
      return actor.getAuditLog(entityId, limit, offset);
    },
    enabled: !!actor && !isFetching && !!entityId,
    staleTime: STALE,
    refetchInterval,
  });
}

// ─── Payout ───────────────────────────────────────────────────────────────────

export function usePayoutSummary(techId: TechId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<PayoutSummary | null>({
    queryKey: ["payout", String(techId)],
    queryFn: async () => {
      if (!actor || techId === null) return null;
      const result = await actor.getPayoutSummary(techId);
      if (result.__kind__ === "ok") return result.ok;
      return null;
    },
    enabled: !!actor && !isFetching && techId !== null,
    staleTime: STALE,
    refetchInterval,
  });
}

export function usePaymentRecords(jobId: JobId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery({
    queryKey: ["payments", String(jobId)],
    queryFn: async () => {
      if (!actor || jobId === null) return [];
      return actor.listPaymentRecords(jobId);
    },
    enabled: !!actor && !isFetching && jobId !== null,
    staleTime: STALE,
    refetchInterval,
  });
}

export function useCreatePaymentIntent() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      jobId,
      amountInPaise,
    }: {
      jobId: JobId;
      amountInPaise: bigint;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      const result = await actor.createPaymentIntent(jobId, amountInPaise);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok; // returns clientSecret string
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["payments"] }),
  });
}

export function useConfirmPayment() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (stripePaymentId: string) => {
      if (!actor) throw new Error("Actor not ready");
      const result = await actor.confirmPayment(stripePaymentId);
      if (result.__kind__ === "err") throw new Error(result.err);
      return result.ok;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["payments"] });
      qc.invalidateQueries({ queryKey: ["jobs"] });
    },
  });
}

// ─── All Audit Logs (for compliance page - no entityId filter) ────────────────

export function useAllAuditLogs(limit = 100n, offset = 0n) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<AuditLog[]>({
    queryKey: ["audit", "all", String(limit), String(offset)],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAuditLog("", limit, offset);
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE,
    refetchInterval,
  });
}

// ─── AMC Contracts ────────────────────────────────────────────────────────────

export function useAMCContracts(orgId?: OrgId | null) {
  const { actor, isFetching } = useBackend();
  const refetchInterval = useAuthStore((s) => s.refreshRate);
  return useQuery<AMCContract[]>({
    queryKey: ["amc", String(orgId ?? "all")],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listAMCContracts(orgId ?? null);
    },
    enabled: !!actor && !isFetching,
    staleTime: STALE,
    refetchInterval,
  });
}

// ─── Seed Demo Data ───────────────────────────────────────────────────────────

export function useSeedDemoData() {
  const { actor } = useBackend();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.seedDemoData();
    },
    onSuccess: () => {
      qc.invalidateQueries();
    },
  });
}

export { useBackend };
