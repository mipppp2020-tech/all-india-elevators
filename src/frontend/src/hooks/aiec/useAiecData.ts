import {
  type AdminAlert,
  type QcVerdict,
  type RiderSummary,
  type SalesDeskDeal,
  mockAdminAlerts,
  mockCustomerJourney,
  mockEvidenceRejection,
  mockHandover,
  mockMapPins,
  mockQcChecklist,
  mockRiderHeatZones,
  mockRiderLivePosition,
  mockRiderMapPins,
  mockRiderSummary,
  mockSalesDeskDeal,
  mockShaftReadiness,
  mockTechnicianStep,
} from "@/mocks/aiecData";
/**
 * React Query hooks wrapping AIEC mock data, in the same call shape
 * `lib/useCanister.ts` uses for real canister calls (queryKey, staleTime,
 * async queryFn) — swapping to a real backend later is a small diff here,
 * not a rewrite of every consuming page.
 */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const STALE = 30_000;

/** Simulated network latency so loading states are visibly exercised. */
function delay<T>(value: T, ms = 250): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export function useCustomerJourney() {
  return useQuery({
    queryKey: ["aiec", "customer", "journey"],
    queryFn: () => delay(mockCustomerJourney),
    staleTime: STALE,
  });
}

export function useShaftReadiness() {
  return useQuery({
    queryKey: ["aiec", "customer", "shaftReadiness"],
    queryFn: () => delay(mockShaftReadiness),
    staleTime: STALE,
  });
}

export function useHandover() {
  return useQuery({
    queryKey: ["aiec", "customer", "handover"],
    queryFn: () => delay(mockHandover),
    staleTime: STALE,
  });
}

export function useTechnicianStep() {
  return useQuery({
    queryKey: ["aiec", "technician", "currentStep"],
    queryFn: () => delay(mockTechnicianStep),
    staleTime: STALE,
  });
}

export function useEvidenceRejection(enabled: boolean) {
  return useQuery({
    queryKey: ["aiec", "technician", "evidenceRejection"],
    queryFn: () => delay(mockEvidenceRejection),
    enabled,
    staleTime: STALE,
  });
}

export function useAdminAlerts() {
  return useQuery({
    queryKey: ["aiec", "admin", "alerts"],
    queryFn: () => delay(mockAdminAlerts),
    staleTime: STALE,
  });
}

export function useAdminMapPins() {
  return useQuery({
    queryKey: ["aiec", "admin", "mapPins"],
    queryFn: () => delay(mockMapPins),
    staleTime: STALE,
  });
}

export function useRiderSummary() {
  return useQuery({
    queryKey: ["aiec", "rider", "summary"],
    queryFn: () => delay(mockRiderSummary),
    staleTime: STALE,
  });
}

export function useRiderMap() {
  return useQuery({
    queryKey: ["aiec", "rider", "map"],
    queryFn: () =>
      delay({
        pins: mockRiderMapPins,
        live: mockRiderLivePosition,
        heatZones: mockRiderHeatZones,
      }),
    staleTime: STALE,
  });
}

export function useCaptureLead() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => delay({ amount: "₹40" }, 500),
    onSuccess: () => {
      queryClient.setQueryData<RiderSummary>(
        ["aiec", "rider", "summary"],
        (prev) => {
          if (!prev) return prev;
          const perLead = Number.parseInt(
            prev.perLeadAmount.replace(/[^0-9]/g, ""),
            10,
          );
          const currentEarnings = Number.parseInt(
            prev.todayEarnings.replace(/[^0-9]/g, ""),
            10,
          );
          return {
            ...prev,
            leadsToday: prev.leadsToday + 1,
            todayEarnings: `₹${currentEarnings + perLead}`,
          };
        },
      );
    },
  });
}

export function useSalesDeskDeal() {
  return useQuery({
    queryKey: ["aiec", "salesDesk", "deal"],
    queryFn: () => delay(mockSalesDeskDeal),
    staleTime: STALE,
  });
}

let counterVersion = 4;

export function useSendCounter() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ offer }: { offer: number }) => delay({ offer }, 400),
    onSuccess: (_data, variables) => {
      counterVersion += 1;
      queryClient.setQueryData<SalesDeskDeal>(
        ["aiec", "salesDesk", "deal"],
        (prev) =>
          prev && {
            ...prev,
            currentOffer: variables.offer,
            quoteHistory: [
              ...prev.quoteHistory,
              {
                id: `QUOT-0447-${String(counterVersion).padStart(2, "0")}`,
                amount: variables.offer,
              },
            ],
          },
      );
    },
  });
}

export function useQcChecklist() {
  return useQuery({
    queryKey: ["aiec", "qc", "checklist"],
    queryFn: () => delay(mockQcChecklist),
    staleTime: STALE,
  });
}

export function useSignQcReport() {
  return useMutation({
    mutationFn: async (results: Record<string, QcVerdict>) =>
      delay(
        {
          allPass: Object.values(results).every((v) => v === "PASS"),
          count: Object.keys(results).length,
        },
        500,
      ),
  });
}

export function useResolveAlert() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id }: { id: string; decision: string }) =>
      delay({ id }, 200),
    onSuccess: (_data, variables) => {
      queryClient.setQueryData<AdminAlert[]>(
        ["aiec", "admin", "alerts"],
        (prev) => (prev ?? []).filter((a) => a.id !== variables.id),
      );
    },
  });
}
