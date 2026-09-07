import { type Language, Layout, type UserRole } from "@/components/Layout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/lib/auth";
import { useSeedDemoData } from "@/lib/useCanister";
import { useAuthStore } from "@/store/authStore";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Suspense,
  lazy,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// ─── Lazy page imports ────────────────────────────────────────────────────────
const LandingPage = lazy(() => import("@/pages/LandingPage"));
const AdminPage = lazy(() => import("@/pages/AdminPage"));
const ClientPage = lazy(() => import("@/pages/ClientPage"));
const TechnicianPage = lazy(() => import("@/pages/TechnicianPage"));
const CompliancePage = lazy(() => import("@/pages/CompliancePage"));
const OEMPage = lazy(() => import("@/pages/OEMPage"));
const TechnicianDirectory = lazy(() => import("@/pages/TechnicianDirectory"));
// Spec 01's own verification surface (design tokens/themes), not a product screen.
const TokenSheet = lazy(() => import("@/pages/dev/TokenSheet"));

// ─── Tab definitions ──────────────────────────────────────────────────────────
export type TabId =
  | "landing"
  | "admin"
  | "client"
  | "technician"
  | "compliance"
  | "oem"
  | "directory"
  | "tokens";

export const TABS: {
  id: TabId;
  component: React.LazyExoticComponent<React.ComponentType>;
}[] = [
  { id: "landing", component: LandingPage },
  { id: "admin", component: AdminPage },
  { id: "client", component: ClientPage },
  { id: "technician", component: TechnicianPage },
  { id: "compliance", component: CompliancePage },
  { id: "oem", component: OEMPage },
  { id: "directory", component: TechnicianDirectory },
  { id: "tokens", component: TokenSheet },
];

// ─── URL helpers ──────────────────────────────────────────────────────────────
function getTabFromURL(): TabId {
  try {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    const valid: TabId[] = [
      "landing",
      "admin",
      "client",
      "technician",
      "compliance",
      "oem",
      "directory",
      "tokens",
    ];
    return valid.includes(tab as TabId) ? (tab as TabId) : "landing";
  } catch {
    return "landing";
  }
}

function setTabInURL(tab: TabId) {
  try {
    const url = new URL(window.location.href);
    if (tab === "landing") {
      url.searchParams.delete("tab");
    } else {
      url.searchParams.set("tab", tab);
    }
    window.history.pushState({}, "", url.toString());
  } catch {}
}

// ─── Query client ─────────────────────────────────────────────────────────────
const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60_000, retry: 1 } },
});

const SKELETON_ITEMS = ["kpi-1", "kpi-2", "kpi-3", "kpi-4"];

function PageLoader() {
  return (
    <div className="p-6 space-y-4">
      <Skeleton className="h-8 w-64" />
      <div className="grid grid-cols-4 gap-4">
        {SKELETON_ITEMS.map((id) => (
          <Skeleton key={id} className="h-28 rounded-lg" />
        ))}
      </div>
      <Skeleton className="h-64 rounded-lg" />
    </div>
  );
}

// ─── Protected page wrappers ──────────────────────────────────────────────────
function AdminPageProtected() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <Suspense fallback={<PageLoader />}>
        <AdminPage />
      </Suspense>
    </ProtectedRoute>
  );
}

function ClientPageProtected() {
  return (
    <ProtectedRoute allowedRoles={["admin", "client"]}>
      <Suspense fallback={<PageLoader />}>
        <ClientPage />
      </Suspense>
    </ProtectedRoute>
  );
}

function TechnicianPageProtected() {
  return (
    <ProtectedRoute allowedRoles={["admin", "technician"]}>
      <Suspense fallback={<PageLoader />}>
        <TechnicianPage />
      </Suspense>
    </ProtectedRoute>
  );
}

function DirectoryPageProtected() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <Suspense fallback={<PageLoader />}>
        <TechnicianDirectory />
      </Suspense>
    </ProtectedRoute>
  );
}

// ─── Mounted tab cache — keeps rendered tabs in DOM after first mount ─────────
function TabContent({ activeTab }: { activeTab: TabId }) {
  const [mounted, setMounted] = useState<Set<TabId>>(
    () => new Set([activeTab]),
  );

  useEffect(() => {
    setMounted((prev) => {
      if (prev.has(activeTab)) return prev;
      const next = new Set(prev);
      next.add(activeTab);
      return next;
    });
  }, [activeTab]);

  const TAB_COMPONENTS: Record<TabId, React.ReactNode> = {
    landing: (
      <Suspense fallback={<PageLoader />}>
        <LandingPage />
      </Suspense>
    ),
    admin: <AdminPageProtected />,
    client: <ClientPageProtected />,
    technician: <TechnicianPageProtected />,
    compliance: (
      <Suspense fallback={<PageLoader />}>
        <CompliancePage />
      </Suspense>
    ),
    oem: (
      <Suspense fallback={<PageLoader />}>
        <OEMPage />
      </Suspense>
    ),
    directory: <DirectoryPageProtected />,
    tokens: (
      <Suspense fallback={<PageLoader />}>
        <TokenSheet />
      </Suspense>
    ),
  };

  return (
    <>
      {TABS.map(({ id }) => {
        if (!mounted.has(id)) return null;
        return (
          <div
            key={id}
            className="flex-1 overflow-auto bg-background"
            style={{ display: id === activeTab ? "block" : "none" }}
            data-ocid={`tab.${id}.content`}
          >
            {TAB_COMPONENTS[id]}
          </div>
        );
      })}
    </>
  );
}

// ─── Demo seed effect — runs once on first admin login ────────────────────────
function DemoSeeder() {
  const { isAuthenticated, role } = useAuth();
  const { mutate: seedDemoData } = useSeedDemoData();
  const seeded = useRef(false);

  useEffect(() => {
    if (!isAuthenticated || role !== "admin" || seeded.current) return;
    const key = "aiec_demo_seeded";
    if (localStorage.getItem(key)) {
      seeded.current = true;
      return;
    }
    seeded.current = true;
    seedDemoData(undefined, {
      onSuccess: () => localStorage.setItem(key, "1"),
      onError: () => {
        seeded.current = false;
      },
    });
  }, [isAuthenticated, role, seedDemoData]);

  return null;
}

// ─── Root app with state ──────────────────────────────────────────────────────
function AppRoot() {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      const stored = localStorage.getItem("aiec_lang");
      return (stored === "hi" ? "hi" : "en") as Language;
    } catch {
      return "en";
    }
  });

  const [role, setRole] = useState<UserRole>("admin");
  const [orgId, setOrgId] = useState("all");
  const [activeTab, setActiveTabState] = useState<TabId>(getTabFromURL);

  const { isAuthenticated, role: authRole } = useAuth();
  const isDemoMode = useAuthStore((s) => s.isDemoMode);

  const setLang = (l: Language) => {
    setLangState(l);
    try {
      localStorage.setItem("aiec_lang", l);
    } catch {}
  };

  const setActiveTab = useCallback((tab: TabId) => {
    setActiveTabState(tab);
    setTabInURL(tab);
  }, []);

  // Sync URL tab on browser back/forward
  useEffect(() => {
    const handlePop = () => setActiveTabState(getTabFromURL());
    window.addEventListener("popstate", handlePop);
    return () => window.removeEventListener("popstate", handlePop);
  }, []);

  // Sync role from auth when authenticated (includes demo mode)
  useEffect(() => {
    if (isDemoMode) {
      setRole("admin");
      return;
    }
    if (isAuthenticated && authRole) {
      if (
        authRole === "admin" ||
        authRole === "client" ||
        authRole === "technician"
      ) {
        setRole(authRole);
      }
    }
  }, [isAuthenticated, authRole, isDemoMode]);

  // Sync orgId when role changes
  useEffect(() => {
    if (role === "admin") setOrgId("all");
    else if (role === "client") setOrgId("dlf");
    else if (role === "technician") setOrgId("dlf");
    else if (role === "oem") setOrgId("all");
  }, [role]);

  return (
    <>
      <DemoSeeder />
      <Layout
        lang={lang}
        setLang={setLang}
        role={role}
        setRole={setRole}
        orgId={orgId}
        setOrgId={setOrgId}
        activeTab={activeTab}
        setActiveTab={(tab) => setActiveTab(tab as TabId)}
      >
        <TabContent activeTab={activeTab} />
      </Layout>
    </>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRoot />
    </QueryClientProvider>
  );
}
