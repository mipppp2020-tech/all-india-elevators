import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { jobs } from "@/data/mockData";
import type { Job } from "@/types";
import {
  Activity,
  BarChart3,
  Brain,
  CreditCard,
  Database,
  Download,
  LineChart,
  Link,
  MapPin,
  RefreshCw,
  Settings,
  Shield,
  Wifi,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useState } from "react";
import AnalyticsTab from "./admin/AnalyticsTab";
import DispatchTab from "./admin/DispatchTab";
import JobsTab from "./admin/JobsTab";
import OEMTab from "./admin/OEMTab";
import OverviewTab from "./admin/OverviewTab";
import PayoutsTab from "./admin/PayoutsTab";
import PredictiveTab from "./admin/PredictiveTab";

type MainTab =
  | "overview"
  | "dispatch"
  | "jobs"
  | "predictive"
  | "analytics"
  | "oem"
  | "payouts";

const TABS: {
  id: MainTab;
  label: string;
  icon: React.ElementType;
  count?: number;
}[] = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "dispatch", label: "Dispatch Board", icon: MapPin },
  { id: "jobs", label: "All Jobs", icon: Activity, count: jobs.length },
  { id: "predictive", label: "Predictive ML", icon: Brain, count: 10 },
  { id: "analytics", label: "Analytics", icon: LineChart },
  { id: "oem", label: "OEM Integration", icon: Link, count: 4 },
  { id: "payouts", label: "Payouts", icon: CreditCard },
];

export default function AdminPage() {
  const [mainTab, setMainTab] = useState<MainTab>("overview");
  const [lastRefresh] = useState("2 min ago");
  const [now] = useState(new Date());

  // Jobs tab needs a view job handler (just opens job detail within JobsTab)
  // ⚡ Bolt: Memoize handler to preserve reference equality for memoized children components
  const handleViewJob = useCallback((_j: Job) => {
    // handled within JobsTab itself
  }, []);

  return (
    <div className="relative min-h-full bg-background">
      <div className="p-4 lg:p-6 space-y-5">
        {/* ── PAGE HEADER ──────────────────────────────────────────────────── */}
        <div
          className="flex flex-col sm:flex-row sm:items-start justify-between gap-3"
          data-ocid="admin.header"
        >
          <div>
            <div className="flex items-center gap-3 flex-wrap mb-1">
              <h1 className="text-2xl font-display font-black text-foreground tracking-tight">
                ALL INDIA ELEVATORS COMPANY — Admin Dashboard
              </h1>
              <Badge
                variant="outline"
                className="border-emerald-500/40 text-emerald-400 bg-emerald-500/10 text-[10px] font-mono px-2 py-0.5 flex items-center gap-1.5"
                data-ocid="admin.live_badge"
              >
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                </span>
                LIVE
              </Badge>
              <Badge
                variant="outline"
                className="border-primary/40 text-primary bg-primary/10 text-[9px] font-mono px-1.5 py-0.5"
                data-ocid="admin.multitenant_badge"
              >
                <Database className="h-2.5 w-2.5 mr-1" />
                MULTI-TENANT
              </Badge>
              <Badge
                variant="outline"
                className="border-purple-500/40 text-purple-400 bg-purple-500/10 text-[9px] font-mono px-1.5 py-0.5"
                data-ocid="admin.rbac_badge"
              >
                <Shield className="h-2.5 w-2.5 mr-1" />
                RBAC
              </Badge>
            </div>
            <p className="text-[11px] text-muted-foreground font-mono">
              Next.js 14 · Zustand · React Query · Firestore Real-time ·
              Recharts ·{" "}
              {now.toLocaleDateString("en-IN", {
                weekday: "long",
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <div className="hidden md:flex items-center gap-2 mr-2">
              <Wifi className="h-3 w-3 text-emerald-400" />
              <span className="text-[9px] font-mono text-muted-foreground">
                Firestore Real-time
              </span>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="text-[10px] font-mono h-8 px-3 border-border"
              data-ocid="admin.export_button"
            >
              <Download className="h-3.5 w-3.5 mr-1.5" />
              Export Report
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-[10px] font-mono h-8 px-3 border-border"
              data-ocid="admin.refresh_button"
            >
              <RefreshCw className="h-3.5 w-3.5 mr-1.5" />
              Refresh
              <span className="ml-1.5 text-[9px] text-muted-foreground/60">
                {lastRefresh}
              </span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="text-[10px] font-mono h-8 px-3 border-border"
              data-ocid="admin.settings_button"
            >
              <Settings className="h-3.5 w-3.5 mr-1.5" />
              Settings
            </Button>
          </div>
        </div>

        {/* ── MAIN TABS ────────────────────────────────────────────────────── */}
        <div data-ocid="admin.main_tabs">
          <div className="flex gap-0 border-b border-border overflow-x-auto">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMainTab(tab.id)}
                  className={`px-4 py-2.5 text-[10px] font-mono font-bold uppercase tracking-widest border-b-2 transition-smooth flex items-center gap-1.5 whitespace-nowrap ${
                    mainTab === tab.id
                      ? "border-primary text-primary"
                      : "border-transparent text-muted-foreground hover:text-foreground"
                  }`}
                  data-ocid={`admin.main.${tab.id}_tab`}
                >
                  <Icon className="h-3 w-3" />
                  {tab.label}
                  {tab.count !== undefined && (
                    <Badge
                      variant="outline"
                      className="text-[8px] font-mono border-border px-1.5 py-0 ml-0.5"
                    >
                      {tab.count}
                    </Badge>
                  )}
                </button>
              );
            })}
          </div>

          <div className="pt-4">
            <motion.div
              key={mainTab}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
            >
              {mainTab === "overview" && <OverviewTab />}
              {mainTab === "dispatch" && (
                <DispatchTab onViewJob={handleViewJob} />
              )}
              {mainTab === "jobs" && <JobsTab onViewJob={handleViewJob} />}
              {mainTab === "predictive" && <PredictiveTab />}
              {mainTab === "analytics" && <AnalyticsTab />}
              {mainTab === "oem" && <OEMTab />}
              {mainTab === "payouts" && <PayoutsTab />}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
