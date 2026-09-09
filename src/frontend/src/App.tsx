import { DemoRibbon, RoleSwitcher } from "@/components/aiec";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import "@/i18n";
import { AiecThemeProvider } from "@/theme/ThemeProvider";
import { ALL_ROLES, type AiecRole, ROLE_THEME } from "@/theme/roles";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const RiderApp = lazy(() => import("@/pages/aiec/rider"));
const SalesDeskApp = lazy(() => import("@/pages/aiec/sales-desk"));
const CustomerApp = lazy(() => import("@/pages/aiec/customer"));
const QcApp = lazy(() => import("@/pages/aiec/qc"));
const TechnicianApp = lazy(() => import("@/pages/aiec/technician"));
const AdminApp = lazy(() => import("@/pages/aiec/admin"));

const ROLE_APP: Partial<
  Record<AiecRole, React.LazyExoticComponent<React.ComponentType>>
> = {
  rider: RiderApp,
  salesDesk: SalesDeskApp,
  customer: CustomerApp,
  qc: QcApp,
  technician: TechnicianApp,
  admin: AdminApp,
};

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});

function getRoleFromURL(): AiecRole {
  try {
    const role = new URLSearchParams(window.location.search).get("role");
    return ALL_ROLES.includes(role as AiecRole)
      ? (role as AiecRole)
      : "customer";
  } catch {
    return "customer";
  }
}

function setRoleInURL(role: AiecRole) {
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("role", role);
    window.history.pushState({}, "", url.toString());
  } catch {
    // URL API unavailable — role still works via React state
  }
}

function ComingSoon({ role }: { role: AiecRole }) {
  const config = ROLE_THEME[role];
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-aiec-8 p-aiec-24 text-center">
      <p className="text-title font-bold text-foreground">{config.label}</p>
      <p className="max-w-sm text-caption text-muted-foreground">
        This role's screens are built in the Claude Design canvas review and
        land as real code in a later round — see the design system for its
        current state.
      </p>
    </div>
  );
}

function PageLoader() {
  return (
    <div className="space-y-aiec-16 p-aiec-24">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-64 w-full rounded-aiec-card" />
    </div>
  );
}

function AiecApp() {
  const [role, setRoleState] = useState<AiecRole>(getRoleFromURL);

  const setRole = useCallback((r: AiecRole) => {
    setRoleState(r);
    setRoleInURL(r);
  }, []);

  useEffect(() => {
    const onPop = () => setRoleState(getRoleFromURL());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const RoleApp = ROLE_APP[role];

  return (
    <AiecThemeProvider role={role}>
      <DemoRibbon />
      <div className="border-b border-border bg-card px-aiec-16 py-aiec-8">
        <RoleSwitcher activeRole={role} onChange={setRole} />
      </div>
      <Suspense fallback={<PageLoader />}>
        {RoleApp ? <RoleApp /> : <ComingSoon role={role} />}
      </Suspense>
    </AiecThemeProvider>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AiecApp />
    </QueryClientProvider>
  );
}
