import { LoginModal } from "@/components/LoginModal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/authStore";
import type { RefreshRate } from "@/store/authStore";
import { REFRESH_RATE_OPTIONS } from "@/store/authStore";
// Navigation uses URLSearchParams (?tab=) — no router dependency needed
import {
  AlertCircle,
  AlertTriangle,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Globe,
  Home,
  LayoutDashboard,
  LogOut,
  Maximize2,
  Menu,
  Minimize2,
  Server,
  Settings,
  Shield,
  ShieldCheck,
  Smartphone,
  Target,
  User,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState } from "react";

// ─── Language Context ─────────────────────────────────────────────────────────
export type Language = "en" | "hi";
const TRANSLATIONS: Record<string, Record<Language, string>> = {
  Dashboard: { en: "Dashboard", hi: "डैशबोर्ड" },
  "Book a Job": { en: "Book a Job", hi: "नौकरी बुक करें" },
  "Live Tracking": { en: "Live Tracking", hi: "लाइव ट्रैकिंग" },
  Compliance: { en: "Compliance", hi: "अनुपालन" },
  Earnings: { en: "Earnings", hi: "आय" },
  Emergency: { en: "Emergency", hi: "आपातकाल" },
  Overview: { en: "Overview", hi: "अवलोकन" },
  Admin: { en: "Admin", hi: "व्यवस्थापक" },
  "Client Portal": { en: "Client Portal", hi: "ग्राहक पोर्टल" },
  Technician: { en: "Technician", hi: "तकनीशियन" },
  "OEM Portal": { en: "OEM Portal", hi: "ओईएम पोर्टल" },
  "Technician Directory": {
    en: "Technician Directory",
    hi: "तकनीशियन निर्देशिका",
  },
};

export const t = (key: string, lang: Language) =>
  TRANSLATIONS[key]?.[lang] ?? key;

export const LangContext = createContext<{
  lang: Language;
  setLang: (l: Language) => void;
}>({ lang: "en", setLang: () => {} });

export function useLang() {
  return useContext(LangContext);
}

// ─── Org / RBAC data ──────────────────────────────────────────────────────────
export type UserRole = "admin" | "client" | "technician" | "oem";

const ORGS = [
  {
    id: "all",
    label: "Admin View (All Orgs)",
    info: "All organizations visible",
  },
  {
    id: "dlf",
    label: "DLF Group — Mumbai / Gurgaon",
    info: "12 buildings, 68 elevators",
  },
  {
    id: "prestige",
    label: "Prestige Group — Bengaluru",
    info: "9 buildings, 51 elevators",
  },
  {
    id: "godrej",
    label: "Godrej Properties — Pune",
    info: "7 buildings, 43 elevators",
  },
];

const ROLE_META: Record<
  UserRole,
  { label: string; color: string; textColor: string; permissions: string }
> = {
  admin: {
    label: "Platform Admin",
    color: "bg-blue-500/20 border-blue-500/40",
    textColor: "text-blue-400",
    permissions:
      "Admin: Full access to all tabs, override, financials, payout.",
  },
  client: {
    label: "Client",
    color: "bg-emerald-500/20 border-emerald-500/40",
    textColor: "text-emerald-400",
    permissions: "Client: Booking, tracking, assets, compliance.",
  },
  technician: {
    label: "Technician",
    color: "bg-purple-500/20 border-purple-500/40",
    textColor: "text-purple-400",
    permissions: "Technician: Assigned jobs only, earnings.",
  },
  oem: {
    label: "OEM Partner",
    color: "bg-amber-500/20 border-amber-500/40",
    textColor: "text-amber-400",
    permissions: "OEM Partner: API status, warranty jobs, parts sync.",
  },
};

// ─── Role / Org Context ───────────────────────────────────────────────────────
export const RoleContext = createContext<{
  role: UserRole;
  setRole: (r: UserRole) => void;
  orgId: string;
  setOrgId: (id: string) => void;
}>({ role: "admin", setRole: () => {}, orgId: "all", setOrgId: () => {} });

export function useRole() {
  return useContext(RoleContext);
}

// ─── Nav items ────────────────────────────────────────────────────────────────
interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
  description: string;
  shortcut: string;
  allowedRoles: UserRole[];
}

const NAV_ITEMS: NavItem[] = [
  {
    label: "Admin",
    href: "/admin",
    icon: LayoutDashboard,
    description: "Dashboard & KPIs",
    shortcut: "G+A",
    allowedRoles: ["admin"],
  },
  {
    label: "Client Portal",
    href: "/client",
    icon: Building2,
    description: "Bookings & Tracking",
    shortcut: "G+C",
    allowedRoles: ["admin", "client"],
  },
  {
    label: "Technician",
    href: "/technician",
    icon: Wrench,
    description: "Field View",
    shortcut: "G+T",
    allowedRoles: ["admin", "technician"],
  },
  {
    label: "Compliance",
    href: "/compliance",
    icon: ShieldCheck,
    description: "IS 17900 & Finance",
    shortcut: "G+F",
    allowedRoles: ["admin", "client"],
  },
  {
    label: "OEM Portal",
    href: "/oem",
    icon: Server,
    description: "API & Warranty Jobs",
    shortcut: "G+O",
    allowedRoles: ["admin", "oem"],
  },
  {
    label: "Technician Directory",
    href: "/technicians",
    icon: Users,
    description: "Cert Tracking & Earnings",
    shortcut: "G+D",
    allowedRoles: ["admin"],
  },
];

const TICKER_METRICS = [
  { label: "Active Jobs", value: "23", color: "text-emerald-400" },
  { label: "Revenue MTD", value: "₹4.2L", color: "text-primary" },
  { label: "Techs Online", value: "15", color: "text-sky-400" },
  { label: "Compliance", value: "94.2%", color: "text-amber-400" },
];

// ─── Enhanced Notification Data ───────────────────────────────────────────────
type NotifTab = "all" | "jobs" | "compliance" | "payments";

const NOTIFICATIONS = [
  {
    id: "n1",
    tab: "jobs" as NotifTab,
    type: "critical" as const,
    icon: AlertTriangle,
    title: "EMERGENCY: Job Raised",
    body: "Job #JOB-2024-0851 — Oberoi Nariman Point · person reported stuck",
    time: "5 min ago",
    channels: ["FCM", "SMS"],
  },
  {
    id: "n2",
    tab: "jobs" as NotifTab,
    type: "info" as const,
    icon: CheckCircle2,
    title: "Job #JOB-2024-0847 Assigned",
    body: "Rajesh Sharma EN_ROUTE — ETA 12 min · Prestige Palladium",
    time: "2 min ago",
    channels: ["FCM"],
  },
  {
    id: "n3",
    tab: "compliance" as NotifTab,
    type: "warning" as const,
    icon: AlertCircle,
    title: "BIS Certification Expiring",
    body: "KONE-B12-E1 — expires in 14 days · Building: DLF Galleria",
    time: "1 hr ago",
    channels: ["Email"],
  },
  {
    id: "n4",
    tab: "compliance" as NotifTab,
    type: "critical" as const,
    icon: AlertTriangle,
    title: "IS 17900 Inspection Overdue",
    body: "GOD-H-E3 overdue by 8 days — Godrej Horizon, Pune",
    time: "3 hr ago",
    channels: ["FCM", "Email"],
  },
  {
    id: "n5",
    tab: "payments" as NotifTab,
    type: "info" as const,
    icon: CheckCircle2,
    title: "Payout ₹22,170 Released",
    body: "Rajesh Sharma — rpay_N8K7M6P · Today 10:03 AM",
    time: "Today 10:03 AM",
    channels: ["SMS", "Email"],
  },
  {
    id: "n6",
    tab: "payments" as NotifTab,
    type: "warning" as const,
    icon: AlertCircle,
    title: "Payout Failed — Amit Patel",
    body: "Bank account verification pending — ₹18,540 on hold",
    time: "Yesterday",
    channels: ["SMS"],
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
function LiveTicker() {
  const [idx, setIdx] = useState(0);
  const [animating, setAnimating] = useState<"in" | "out" | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setAnimating("out");
      setTimeout(() => {
        setIdx((i) => (i + 1) % TICKER_METRICS.length);
        setAnimating("in");
        setTimeout(() => setAnimating(null), 350);
      }, 260);
    }, 3000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const metric = TICKER_METRICS[idx];
  return (
    <div
      className="px-5 py-3 border-t border-sidebar-border"
      aria-live="polite"
    >
      <div className="flex items-center justify-between overflow-hidden">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-live shrink-0" />
          <span
            className={cn(
              "text-[11px] text-muted-foreground font-mono transition-all duration-200",
              animating === "out" && "opacity-0 -translate-y-1",
              animating === "in" && "animate-ticker-in",
            )}
          >
            {metric.label}
          </span>
        </div>
        <span
          className={cn(
            "text-xs font-bold font-mono",
            metric.color,
            "transition-all duration-200",
            animating === "out" && "opacity-0 translate-y-1",
            animating === "in" && "animate-ticker-in",
          )}
        >
          {metric.value}
        </span>
      </div>
    </div>
  );
}

function OrgSelector() {
  const { role, orgId, setOrgId } = useRole();
  const [open, setOpen] = useState(false);
  const currentOrg = ORGS.find((o) => o.id === orgId) ?? ORGS[0];
  const isFiltered = orgId !== "all";

  if (role !== "admin" && role !== "client") return null;

  return (
    <div className="relative px-3 py-2 border-b border-sidebar-border">
      <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono mb-1.5 px-2">
        Organization
      </p>
      <button
        type="button"
        className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md bg-muted/30 border border-border hover:bg-muted/60 transition-colors text-left"
        data-ocid="org.selector.button"
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) =>
          (e.key === "Enter" || e.key === " ") && setOpen((v) => !v)
        }
      >
        <Building2 className="h-3 w-3 text-primary shrink-0" />
        <span className="flex-1 text-[11px] font-mono text-foreground truncate">
          {currentOrg.label}
        </span>
        <ChevronDown className="h-3 w-3 text-muted-foreground shrink-0" />
      </button>
      {isFiltered && (
        <p className="text-[10px] text-emerald-400 font-mono px-2 mt-1">
          Showing {currentOrg.info}
        </p>
      )}
      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-30"
            onClick={() => setOpen(false)}
            aria-label="Close org selector"
          />
          <div className="absolute left-3 right-3 top-full mt-1 z-40 bg-card border border-border rounded-lg shadow-xl overflow-hidden">
            {ORGS.map((org) => (
              <button
                key={org.id}
                type="button"
                className={cn(
                  "w-full flex items-center gap-2 px-3 py-2.5 text-left hover:bg-muted/50 transition-colors",
                  orgId === org.id && "bg-primary/10",
                )}
                data-ocid={`org.selector.${org.id}`}
                onClick={() => {
                  setOrgId(org.id);
                  setOpen(false);
                }}
              >
                <Building2
                  className={cn(
                    "h-3 w-3 shrink-0",
                    orgId === org.id ? "text-primary" : "text-muted-foreground",
                  )}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] font-mono text-foreground truncate">
                    {org.label}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-mono">
                    {org.info}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function RoleSwitcher() {
  const { role, setRole } = useRole();
  const [open, setOpen] = useState(false);
  const meta = ROLE_META[role];

  return (
    <div className="relative px-3 py-2 border-b border-sidebar-border">
      <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono mb-1.5 px-2">
        Demo Role
      </p>
      <button
        type="button"
        className="w-full flex items-center gap-2 px-2 py-1.5 rounded-md bg-muted/30 border border-border hover:bg-muted/60 transition-colors text-left"
        data-ocid="role.switcher.button"
        onClick={() => setOpen((v) => !v)}
      >
        <Shield className="h-3 w-3 text-primary shrink-0" />
        <span
          className={cn(
            "flex-1 text-[11px] font-mono truncate",
            meta.textColor,
          )}
        >
          {meta.label}
        </span>
        <ChevronDown className="h-3 w-3 text-muted-foreground shrink-0" />
      </button>
      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-30"
            onClick={() => setOpen(false)}
            aria-label="Close role switcher"
          />
          <div className="absolute left-3 right-3 top-full mt-1 z-40 bg-card border border-border rounded-lg shadow-xl overflow-hidden">
            {(
              Object.entries(ROLE_META) as [
                UserRole,
                (typeof ROLE_META)[UserRole],
              ][]
            ).map(([r, m]) => (
              <button
                key={r}
                type="button"
                className={cn(
                  "w-full flex items-start gap-2 px-3 py-2.5 text-left hover:bg-muted/50 transition-colors",
                  role === r && "bg-primary/10",
                )}
                data-ocid={`role.switcher.${r}`}
                onClick={() => {
                  setRole(r);
                  setOpen(false);
                }}
              >
                <div className="flex-1 min-w-0">
                  <p
                    className={cn(
                      "text-[11px] font-mono font-semibold",
                      m.textColor,
                    )}
                  >
                    {m.label}
                  </p>
                  <p className="text-[10px] text-muted-foreground font-mono mt-0.5 line-clamp-2">
                    {m.permissions}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function EnhancedNotificationBell() {
  const [open, setOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<NotifTab>("all");
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  const filtered =
    activeTab === "all"
      ? NOTIFICATIONS
      : NOTIFICATIONS.filter((n) => n.tab === activeTab);
  const unreadCount = NOTIFICATIONS.filter((n) => !readIds.has(n.id)).length;

  const iconColor = (type: string) =>
    type === "critical"
      ? "text-red-400"
      : type === "warning"
        ? "text-amber-400"
        : "text-emerald-400";

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="icon"
        className="relative h-8 w-8"
        data-ocid="header.notifications.button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Open notifications (${unreadCount} unread)`}
      >
        <Bell className="h-4 w-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-red-500 text-[9px] font-bold text-white flex items-center justify-center leading-none">
            {unreadCount}
          </span>
        )}
      </Button>
      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-30"
            onClick={() => setOpen(false)}
            aria-label="Close notifications"
          />
          <div
            className="absolute right-0 top-10 z-40 w-96 bg-card border border-border rounded-lg shadow-xl overflow-hidden animate-slide-up"
            data-ocid="header.notifications.popover"
          >
            {/* Header */}
            <div className="px-4 py-3 border-b border-border flex items-center justify-between">
              <span className="text-sm font-display font-semibold text-foreground">
                Notifications
              </span>
              <Badge
                variant="outline"
                className="text-[10px] font-mono bg-red-500/10 text-red-400 border-red-500/25"
              >
                {unreadCount} unread
              </Badge>
            </div>
            {/* Tabs */}
            <div className="flex border-b border-border">
              {(["all", "jobs", "compliance", "payments"] as NotifTab[]).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    className={cn(
                      "flex-1 py-2 text-[10px] font-mono font-bold uppercase tracking-wide transition-colors",
                      activeTab === tab
                        ? "text-primary border-b-2 border-primary"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                    data-ocid={`notifications.${tab}_tab`}
                    onClick={() => setActiveTab(tab)}
                  >
                    {tab}
                  </button>
                ),
              )}
            </div>
            {/* Items */}
            <div className="divide-y divide-border max-h-72 overflow-y-auto">
              {filtered.map((n) => {
                const Icon = n.icon;
                const isRead = readIds.has(n.id);
                return (
                  <button
                    key={n.id}
                    type="button"
                    className={cn(
                      "w-full text-left px-4 py-3 hover:bg-muted/50 transition-colors",
                      !isRead && "bg-muted/20",
                    )}
                    data-ocid={`notification.${n.id}.item`}
                    onClick={() => setReadIds((s) => new Set([...s, n.id]))}
                  >
                    <div className="flex items-start gap-3">
                      <Icon
                        className={cn(
                          "h-4 w-4 mt-0.5 shrink-0",
                          iconColor(n.type),
                        )}
                      />
                      <div className="flex-1 min-w-0">
                        <p
                          className={cn(
                            "text-xs font-semibold truncate",
                            isRead
                              ? "text-muted-foreground"
                              : "text-foreground",
                          )}
                        >
                          {n.title}
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5 line-clamp-2">
                          {n.body}
                        </p>
                        <div className="flex items-center gap-2 mt-1 flex-wrap">
                          <p className="text-[10px] text-muted-foreground/60 font-mono">
                            {n.time}
                          </p>
                          {n.channels.map((ch) => (
                            <span
                              key={ch}
                              className="text-[9px] font-mono px-1 py-0.5 rounded bg-muted border border-border text-muted-foreground"
                            >
                              {ch}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
            {/* Footer */}
            <div className="px-4 py-2.5 border-t border-border flex items-center justify-between">
              <button
                type="button"
                className="text-[11px] text-primary hover:text-primary/80 font-mono transition-colors"
                data-ocid="notifications.mark_all_read.button"
                onClick={() =>
                  setReadIds(new Set(NOTIFICATIONS.map((n) => n.id)))
                }
              >
                Mark all as read
              </button>
              <button
                type="button"
                className="text-[11px] text-muted-foreground/60 hover:text-muted-foreground font-mono transition-colors"
                data-ocid="notifications.preferences.button"
              >
                Preferences
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function LanguageToggle({ header = false }: { header?: boolean }) {
  const { lang, setLang } = useLang();
  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-md border border-border overflow-hidden",
        header ? "h-7" : "h-6",
      )}
    >
      {(["en", "hi"] as Language[]).map((l) => (
        <button
          key={l}
          type="button"
          className={cn(
            "flex items-center gap-1 px-2 text-[10px] font-mono font-bold h-full transition-colors",
            lang === l
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
          )}
          data-ocid={`lang.${l}.toggle`}
          onClick={() => setLang(l)}
        >
          {l === "en" ? "EN" : "हिं"}
        </button>
      ))}
    </div>
  );
}

function RoleBadge() {
  const { role } = useRole();
  const { isAuthenticated, role: authRole } = useAuth();
  // Use auth role when authenticated, otherwise fall back to demo role switcher
  const displayRole = isAuthenticated && authRole ? authRole : role;
  const meta = ROLE_META[displayRole] ?? ROLE_META.client;
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-[10px] font-mono px-2 py-0.5 hidden sm:flex items-center gap-1",
        meta.color,
        meta.textColor,
      )}
      data-ocid="header.role_badge"
    >
      <Shield className="h-2.5 w-2.5" />
      {meta.label}
      {isAuthenticated && (
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block ml-0.5" />
      )}
    </Badge>
  );
}

function OrgViewIndicator() {
  const { role, orgId } = useRole();
  const org = ORGS.find((o) => o.id === orgId) ?? ORGS[0];
  const isAdmin = role === "admin";
  return (
    <div
      className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-muted/50 border border-border max-w-xs"
      data-ocid="header.org_indicator"
    >
      <Building2 className="h-3 w-3 text-muted-foreground shrink-0" />
      <span className="text-[10px] font-mono text-muted-foreground truncate">
        {isAdmin && orgId === "all" ? "All organizations visible" : org.label}
      </span>
    </div>
  );
}

function UserMenu() {
  const { role } = useRole();
  const { isAuthenticated, principal } = useAuth();
  const [open, setOpen] = useState(false);
  const meta = ROLE_META[role];

  // Delegate to LoginModal when authenticated; show demo user menu when not
  if (isAuthenticated) {
    return <LoginModal />;
  }

  return (
    <div className="relative">
      <button
        type="button"
        className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted/50 transition-colors"
        data-ocid="header.user_menu.button"
        onClick={() => setOpen((v) => !v)}
        aria-label="User menu"
      >
        <div
          className={cn(
            "h-7 w-7 rounded-full border flex items-center justify-center shrink-0",
            meta.color,
          )}
        >
          <span
            className={cn("text-[11px] font-bold font-mono", meta.textColor)}
          >
            {role === "admin"
              ? "AD"
              : role === "client"
                ? "CL"
                : role === "technician"
                  ? "TC"
                  : "OE"}
          </span>
        </div>
        <span className="hidden sm:block text-xs font-medium text-foreground">
          {role === "admin"
            ? "Demo Admin"
            : role === "client"
              ? "Demo Client"
              : role === "technician"
                ? "Demo Tech"
                : "Demo OEM"}
        </span>
        <ChevronDown className="h-3 w-3 text-muted-foreground hidden sm:block" />
      </button>
      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-30"
            onClick={() => setOpen(false)}
            aria-label="Close user menu"
          />
          <div
            className="absolute right-0 top-10 z-40 w-56 bg-card border border-border rounded-lg shadow-xl overflow-hidden animate-slide-up"
            data-ocid="header.user_menu.dropdown"
          >
            <div className="px-3 py-3 border-b border-border">
              <p className="text-xs font-semibold text-foreground">
                {role === "admin"
                  ? "Priti Doshi"
                  : role === "client"
                    ? "Rajan Mehta"
                    : role === "technician"
                      ? "Rajesh Sharma"
                      : "KONE Systems"}
              </p>
              <p className="text-[11px] text-muted-foreground font-mono">
                {principal ??
                  (role === "admin"
                    ? "admin@aiec.in"
                    : role === "client"
                      ? "rajan@dlfgroup.in"
                      : role === "technician"
                        ? "rajesh@aiec.in"
                        : "api@kone.com")}
              </p>
              <Badge
                variant="outline"
                className={cn(
                  "mt-1 text-[9px] font-mono px-1.5 py-0.5",
                  meta.color,
                  meta.textColor,
                )}
              >
                {meta.label}
              </Badge>
            </div>
            {[
              { icon: User, label: "Profile", ocid: "user_menu.profile" },
              { icon: Settings, label: "Settings", ocid: "user_menu.settings" },
              { icon: LogOut, label: "Sign Out", ocid: "user_menu.signout" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  className="flex items-center gap-3 w-full px-3 py-2.5 text-sm text-foreground hover:bg-muted/50 transition-colors"
                  data-ocid={item.ocid}
                  onClick={() => setOpen(false)}
                >
                  <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

// ─── Demo Mode Banner ─────────────────────────────────────────────────────────
function DemoModeBanner() {
  const isDemoMode = useAuthStore((s) => s.isDemoMode);
  const exitDemoMode = useAuthStore((s) => s.exitDemoMode);
  const [dismissed, setDismissed] = useState(false);

  if (!isDemoMode || dismissed) return null;

  return (
    <div
      className="demo-mode-banner bg-amber-400 text-black px-4 py-2 flex items-center gap-3 shrink-0"
      data-ocid="demo.banner"
      aria-live="polite"
    >
      <Target className="h-4 w-4 shrink-0 animate-pulse" />
      <p className="flex-1 text-[11px] font-mono font-bold tracking-wide text-center">
        🎯 DEMO MODE — Full Admin Access Active (No Login Required) · All
        features unlocked
      </p>
      <button
        type="button"
        className="text-[10px] font-mono font-bold border border-black/30 rounded px-2 py-0.5 hover:bg-black/10 transition-colors shrink-0"
        data-ocid="demo.exit_button"
        onClick={() => {
          exitDemoMode();
          // Navigate to landing after exit
          const url = new URL(window.location.href);
          url.searchParams.delete("tab");
          window.history.pushState({}, "", url.toString());
          window.dispatchEvent(new PopStateEvent("popstate"));
        }}
      >
        Exit Demo
      </button>
      <button
        type="button"
        className="text-black/60 hover:text-black transition-colors"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss demo banner"
        data-ocid="demo.banner_dismiss"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

// ─── Demo Mode Button (header) ────────────────────────────────────────────────
function DemoModeButton() {
  const isDemoMode = useAuthStore((s) => s.isDemoMode);
  const enterDemoMode = useAuthStore((s) => s.enterDemoMode);
  const exitDemoMode = useAuthStore((s) => s.exitDemoMode);
  const { isAuthenticated } = useAuth();

  // Don't show demo button if already logged in via Internet Identity
  if (isAuthenticated && !isDemoMode) return null;

  if (isDemoMode) {
    return (
      <button
        type="button"
        className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-400/20 border border-amber-400/50 text-amber-400 hover:bg-amber-400/30 transition-colors text-[10px] font-mono font-bold"
        data-ocid="demo.active_badge"
        onClick={() => {
          exitDemoMode();
          const url = new URL(window.location.href);
          url.searchParams.delete("tab");
          window.history.pushState({}, "", url.toString());
          window.dispatchEvent(new PopStateEvent("popstate"));
        }}
        title="Exit Demo Mode"
      >
        <Target className="h-3 w-3 animate-pulse" />
        <span className="hidden sm:block">Exit Demo</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-amber-400 text-black hover:bg-amber-300 transition-colors text-[11px] font-mono font-bold shadow-sm"
      data-ocid="demo.enter_button"
      onClick={() => {
        enterDemoMode();
        // Navigate to admin tab
        const url = new URL(window.location.href);
        url.searchParams.set("tab", "admin");
        window.history.pushState({}, "", url.toString());
        window.dispatchEvent(new PopStateEvent("popstate"));
      }}
      title="Enter Demo Mode — Full Admin access, no login"
    >
      <Target className="h-3 w-3" />
      <span>🎯 Demo Mode</span>
    </button>
  );
}

function PWAInstallBanner({ onDismiss }: { onDismiss: () => void }) {
  return (
    <div
      className="bg-primary/10 border-b border-primary/20 px-4 py-2 flex items-center gap-3"
      data-ocid="pwa.install_banner"
    >
      <Smartphone className="h-4 w-4 text-primary shrink-0" />
      <p className="text-[11px] text-foreground font-mono flex-1 min-w-0">
        <span className="font-bold text-primary">
          Add AIEC to your home screen
        </span>{" "}
        for offline access and push notifications
      </p>
      <button
        type="button"
        className="text-[10px] font-mono font-bold text-primary border border-primary/40 rounded px-2 py-0.5 hover:bg-primary/20 transition-colors shrink-0"
        data-ocid="pwa.install.button"
        onClick={onDismiss}
      >
        Install
      </button>
      <button
        type="button"
        className="text-muted-foreground hover:text-foreground transition-colors"
        onClick={onDismiss}
        aria-label="Dismiss install banner"
        data-ocid="pwa.install.dismiss"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}

function navToTab(href: string, onClose?: () => void) {
  // Map href paths to ?tab= query param
  const pathToTab: Record<string, string> = {
    "/": "landing",
    "/admin": "admin",
    "/client": "client",
    "/technician": "technician",
    "/compliance": "compliance",
    "/oem": "oem",
    "/technicians": "directory",
  };
  const tab = pathToTab[href] ?? "landing";
  const url = new URL(window.location.href);
  if (tab === "landing") url.searchParams.delete("tab");
  else url.searchParams.set("tab", tab);
  window.history.pushState({}, "", url.toString());
  window.dispatchEvent(new PopStateEvent("popstate"));
  onClose?.();
}

function getActiveHref(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    const tabToPath: Record<string, string> = {
      admin: "/admin",
      client: "/client",
      technician: "/technician",
      compliance: "/compliance",
      oem: "/oem",
      directory: "/technicians",
    };
    return tabToPath[tab ?? ""] ?? "/";
  } catch {
    return "/";
  }
}

function Sidebar({
  onClose,
  collapsed = false,
}: { onClose?: () => void; collapsed?: boolean }) {
  const [currentPath, setCurrentPath] = useState(getActiveHref);
  const { role } = useRole();
  const { lang } = useLang();
  const toggleSidebar = useAuthStore((s) => s.toggleSidebar);

  useEffect(() => {
    const onPop = () => setCurrentPath(getActiveHref());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  return (
    <aside
      className={cn(
        "flex flex-col h-full bg-sidebar border-r border-sidebar-border transition-all duration-200",
        collapsed ? "w-14" : "w-64",
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex items-center gap-3 border-b border-sidebar-border shrink-0",
          collapsed ? "px-3 py-4 justify-center" : "px-5 py-5",
        )}
      >
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-primary/15 border border-primary/30 shrink-0 overflow-hidden">
          <svg
            viewBox="0 0 48 48"
            className="w-8 h-8"
            aria-label="ALL INDIA ELEVATORS COMPANY logo"
            role="img"
          >
            {/* Elevator cabin */}
            <rect
              x="6"
              y="4"
              width="36"
              height="40"
              rx="2"
              fill="none"
              stroke="oklch(0.72 0.16 55)"
              strokeWidth="2.5"
            />
            {/* Center divider line */}
            <line
              x1="24"
              y1="4"
              x2="24"
              y2="44"
              stroke="oklch(0.72 0.16 55)"
              strokeWidth="2"
            />
            {/* Ashoka Chakra circle */}
            <circle
              cx="24"
              cy="24"
              r="8"
              fill="none"
              stroke="oklch(0.72 0.16 55)"
              strokeWidth="1.5"
            />
            <circle cx="24" cy="24" r="2" fill="oklch(0.72 0.16 55)" />
            {/* Chakra spokes (8) - rendered via cross paths */}
            <path
              d="M24 17 L24 31 M17 24 L31 24 M18.9 18.9 L29.1 29.1 M29.1 18.9 L18.9 29.1"
              stroke="oklch(0.72 0.16 55)"
              strokeWidth="1"
              strokeOpacity="0.7"
            />
            {/* Up arrow left door */}
            <polyline
              points="12,10 9,14 12,18"
              fill="none"
              stroke="oklch(0.72 0.16 55)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            {/* Down arrow right door */}
            <polyline
              points="36,30 39,34 36,38"
              fill="none"
              stroke="oklch(0.72 0.16 55)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        {!collapsed && (
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-foreground font-display font-bold text-sm tracking-tight text-primary leading-tight">
                ALL INDIA ELEVATORS
              </span>
              <span
                className="relative flex h-2 w-2 ml-0.5 shrink-0"
                title="Platform live"
                aria-label="Platform is live"
              >
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
              </span>
            </div>
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono leading-none mt-0.5">
              COMPANY · AIEC
            </p>
          </div>
        )}
        {onClose && (
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto -mr-1 h-7 w-7 shrink-0"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Org Selector — hide when collapsed */}
      {!collapsed && <OrgSelector />}

      {/* Role Switcher — hide when collapsed */}
      {!collapsed && <RoleSwitcher />}

      {/* Home Link */}
      <div className={cn("pt-3 pb-1", collapsed ? "px-2" : "px-3")}>
        <button
          type="button"
          data-ocid="nav.home.link"
          onClick={() => navToTab("/", onClose)}
          title="Overview — Home"
          className={cn(
            "w-full flex items-center rounded-md text-sm transition-smooth group border border-transparent relative text-left",
            collapsed ? "justify-center p-2.5" : "gap-3 px-3 py-2.5",
            currentPath === "/"
              ? "bg-primary/10 text-accent border-accent/20 nav-active"
              : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          )}
        >
          <Home
            className={cn(
              "h-4 w-4 shrink-0",
              currentPath === "/"
                ? "text-accent"
                : "text-muted-foreground group-hover:text-foreground",
            )}
          />
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p
                className={cn(
                  "font-medium text-[13px] leading-none",
                  currentPath === "/" && "text-accent font-semibold",
                )}
              >
                Overview
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5 font-mono">
                Platform landing
              </p>
            </div>
          )}
          {!collapsed && currentPath === "/" && (
            <ChevronRight className="h-3 w-3 text-accent shrink-0" />
          )}
        </button>
      </div>

      {/* Role Views Nav */}
      <div
        className={cn(
          "py-2 flex-1 overflow-y-auto",
          collapsed ? "px-2" : "px-3",
        )}
      >
        {!collapsed && (
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono mb-2 px-2">
            Role Views
          </p>
        )}
        <nav className="space-y-0.5" aria-label="Role navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = currentPath.startsWith(item.href);
            const allowed = item.allowedRoles.includes(role);
            const label = t(item.label, lang);
            return (
              <div key={item.href} className="relative">
                {!allowed && (
                  <div
                    className={cn(
                      "flex items-center rounded-md text-sm border border-transparent opacity-40 cursor-not-allowed group",
                      collapsed ? "justify-center p-2.5" : "gap-3 px-3 py-2.5",
                    )}
                    title={`⛔ Role: ${ROLE_META[role].label} — Access denied`}
                    data-ocid={`nav.${item.label.toLowerCase().replace(/\s+/g, "_")}.denied`}
                  >
                    <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                    {!collapsed && (
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[13px] leading-none text-muted-foreground">
                          {label}
                        </p>
                        <p className="text-[11px] text-muted-foreground/60 mt-0.5 font-mono">
                          Access denied
                        </p>
                      </div>
                    )}
                    {!collapsed && (
                      <Shield className="h-3 w-3 text-muted-foreground/40 shrink-0" />
                    )}
                  </div>
                )}
                {allowed && (
                  <button
                    type="button"
                    data-ocid={`nav.${item.label.toLowerCase().replace(/\s+/g, "_")}.link`}
                    onClick={() => navToTab(item.href, onClose)}
                    title={`${item.label} — ${item.shortcut}`}
                    className={cn(
                      "w-full flex items-center rounded-md text-sm transition-smooth group border relative text-left",
                      collapsed ? "justify-center p-2.5" : "gap-3 px-3 py-2.5",
                      isActive
                        ? "bg-primary/10 text-accent border-accent/20 nav-active"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border-transparent",
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-4 w-4 shrink-0",
                        isActive
                          ? "text-accent"
                          : "text-muted-foreground group-hover:text-foreground",
                      )}
                    />
                    {!collapsed && (
                      <div className="flex-1 min-w-0">
                        <p
                          className={cn(
                            "font-medium text-[13px] leading-none",
                            isActive && "text-accent font-semibold",
                          )}
                        >
                          {label}
                        </p>
                        <p className="text-[11px] text-muted-foreground mt-0.5 font-mono">
                          {item.description}
                        </p>
                      </div>
                    )}
                    {!collapsed &&
                      (isActive ? (
                        <ChevronRight className="h-3 w-3 text-accent shrink-0" />
                      ) : (
                        <kbd className="hidden group-hover:flex items-center justify-center rounded border border-border bg-muted/60 px-1 text-[9px] font-mono text-muted-foreground/70 leading-none h-4">
                          {item.shortcut}
                        </kbd>
                      ))}
                  </button>
                )}
              </div>
            );
          })}
        </nav>
      </div>

      {/* Live Status — hide when collapsed */}
      {!collapsed && (
        <div className="px-5 py-3 border-t border-sidebar-border">
          <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-mono mb-2">
            Live Status
          </p>
          <div className="space-y-1.5">
            {[
              {
                dot: "bg-emerald-400",
                label: "Active Jobs",
                value: "23",
                color: "text-emerald-400",
              },
              {
                dot: "bg-red-400",
                label: "Emergencies",
                value: "8",
                color: "text-red-400",
              },
              {
                dot: null,
                label: "Pending Pay",
                value: "₹1.57L",
                color: "text-amber-400",
                Icon: Zap,
              },
              {
                dot: null,
                label: "MTD Revenue",
                value: "₹12.45L",
                color: "text-primary",
                Icon: DollarSign,
              },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  {row.dot ? (
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full animate-pulse shrink-0",
                        row.dot,
                      )}
                    />
                  ) : row.Icon ? (
                    <row.Icon className={cn("h-3 w-3 shrink-0", row.color)} />
                  ) : null}
                  <span className="text-[11px] text-muted-foreground font-mono">
                    {row.label}
                  </span>
                </div>
                <span
                  className={cn("text-[11px] font-bold font-mono", row.color)}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!collapsed && <LiveTicker />}

      {/* Bottom compliance info — hide when collapsed */}
      {!collapsed && (
        <div className="px-5 py-3 border-t border-sidebar-border">
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="h-3 w-3 text-emerald-400 shrink-0" />
            <span className="text-[10px] text-muted-foreground font-mono">
              IS 17900:2025 Compliant
            </span>
          </div>
          <p className="text-[10px] text-muted-foreground font-mono">
            AIEC v2.1.4 · DPDPA 2023 · GST Act
          </p>
        </div>
      )}

      {/* Collapse toggle button */}
      <div
        className={cn(
          "border-t border-sidebar-border py-2",
          collapsed ? "px-2 flex justify-center" : "px-3",
        )}
      >
        <button
          type="button"
          onClick={toggleSidebar}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex items-center gap-2 rounded-md transition-colors text-muted-foreground hover:text-foreground hover:bg-muted/40",
            collapsed ? "p-2 justify-center w-full" : "px-3 py-2 w-full",
          )}
          data-ocid="nav.sidebar.toggle"
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span className="text-[11px] font-mono">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

interface LayoutProps {
  children: React.ReactNode;
  lang: Language;
  setLang: (l: Language) => void;
  role: UserRole;
  setRole: (r: UserRole) => void;
  orgId: string;
  setOrgId: (id: string) => void;
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
}

export function Layout({
  children,
  lang,
  setLang,
  role,
  setRole,
  orgId,
  setOrgId,
  activeTab: _activeTab,
  setActiveTab: _setActiveTab,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pwaDismissed, setPwaDismissed] = useState(false);
  const [currentPath, setCurrentPath] = useState(getActiveHref);
  const currentNav = NAV_ITEMS.find((n) => currentPath.startsWith(n.href));
  const { lang: ctxLang } = useLang();

  // Sidebar collapse state (persisted in localStorage via Zustand)
  const sidebarCollapsed = useAuthStore((s) => s.sidebarCollapsed);
  const setSidebarCollapsed = useAuthStore((s) => s.setSidebarCollapsed);

  // Refresh rate
  const refreshRate = useAuthStore((s) => s.refreshRate);
  const setRefreshRate = useAuthStore((s) => s.setRefreshRate);

  // Fullscreen hides sidebar entirely (sets collapsed = true)
  const [isFullscreen, setIsFullscreen] = useState(false);

  function handleFullscreenToggle() {
    if (isFullscreen) {
      setIsFullscreen(false);
      setSidebarCollapsed(false);
    } else {
      setIsFullscreen(true);
      setSidebarCollapsed(true);
    }
  }

  useEffect(() => {
    const onPop = () => setCurrentPath(getActiveHref());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const RATE_LABELS: Record<number, string> = {
    1000: "1s",
    3000: "3s",
    5000: "5s",
    10000: "10s",
    30000: "30s",
  };

  return (
    <LangContext.Provider value={{ lang, setLang }}>
      <RoleContext.Provider value={{ role, setRole, orgId, setOrgId }}>
        <div className="flex h-screen bg-background overflow-hidden flex-col">
          {/* PWA Install Banner */}
          {!pwaDismissed && (
            <PWAInstallBanner onDismiss={() => setPwaDismissed(true)} />
          )}

          {/* Demo Mode Banner */}
          <DemoModeBanner />

          <div className="flex flex-1 min-h-0 overflow-hidden">
            {/* Desktop sidebar */}
            <div className="hidden lg:flex shrink-0">
              <Sidebar collapsed={sidebarCollapsed} />
            </div>

            {/* Mobile sidebar overlay */}
            {mobileOpen && (
              <div className="fixed inset-0 z-50 lg:hidden">
                <button
                  type="button"
                  aria-label="Close navigation overlay"
                  className="absolute inset-0 bg-background/80 backdrop-blur-sm w-full h-full border-0"
                  onClick={() => setMobileOpen(false)}
                  onKeyDown={(e) => e.key === "Escape" && setMobileOpen(false)}
                />
                <div className="absolute left-0 top-0 h-full">
                  <Sidebar onClose={() => setMobileOpen(false)} />
                </div>
              </div>
            )}

            {/* Main content */}
            <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
              {/* Top bar */}
              <header className="flex items-center gap-2 px-4 lg:px-6 h-14 bg-card border-b border-border shrink-0 flex-wrap sm:flex-nowrap">
                <Button
                  variant="ghost"
                  size="icon"
                  className="lg:hidden h-8 w-8 -ml-1"
                  data-ocid="nav.mobile_menu.toggle"
                  onClick={() => setMobileOpen(true)}
                  aria-label="Open navigation"
                >
                  <Menu className="h-4 w-4" />
                </Button>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    {currentNav ? (
                      <>
                        <currentNav.icon className="h-4 w-4 text-primary shrink-0" />
                        <h1 className="text-sm font-display font-semibold text-foreground truncate">
                          {t(currentNav.label, ctxLang)}
                        </h1>
                        <span className="text-muted-foreground/50 text-xs">
                          ·
                        </span>
                        <span className="text-xs text-muted-foreground font-mono truncate hidden sm:block">
                          {currentNav.description}
                        </span>
                      </>
                    ) : (
                      <h1 className="text-sm font-display font-semibold text-foreground">
                        AIEC Overview
                      </h1>
                    )}
                  </div>
                </div>

                {/* Org indicator */}
                <OrgViewIndicator />

                {/* Role badge */}
                <RoleBadge />

                {/* Language toggle */}
                <LanguageToggle header />

                {/* Fullscreen toggle */}
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 hidden sm:flex"
                  onClick={handleFullscreenToggle}
                  title={
                    isFullscreen
                      ? "Exit fullscreen"
                      : "Enter fullscreen (hides sidebar)"
                  }
                  aria-label={
                    isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
                  }
                  data-ocid="header.fullscreen.toggle"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4" />
                  ) : (
                    <Maximize2 className="h-4 w-4" />
                  )}
                </Button>

                {/* Refresh rate selector */}
                <div className="hidden sm:flex items-center gap-1.5 border border-border rounded-md px-1.5 h-8 bg-muted/20">
                  <span className="text-[9px] font-mono text-muted-foreground uppercase tracking-wide hidden md:block">
                    Refresh
                  </span>
                  <select
                    value={refreshRate}
                    onChange={(e) =>
                      setRefreshRate(Number(e.target.value) as RefreshRate)
                    }
                    className="text-[10px] font-mono bg-transparent text-foreground appearance-none cursor-pointer focus:outline-none border-0 pr-1 pl-0.5 py-0 h-full"
                    aria-label="Data refresh rate"
                    data-ocid="header.refresh_rate.select"
                  >
                    {REFRESH_RATE_OPTIONS.map((r) => (
                      <option key={r} value={r}>
                        {RATE_LABELS[r]}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Live indicator */}
                <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[11px] text-emerald-400 font-semibold font-mono uppercase tracking-wide">
                    Live
                  </span>
                </div>

                {/* Demo Mode Button */}
                <DemoModeButton />

                <EnhancedNotificationBell />
                <UserMenu />
              </header>

              {/* Page content */}
              <main
                className="flex-1 overflow-auto bg-background"
                data-ocid="main.content"
              >
                {children}
              </main>

              {/* Footer */}
              <footer className="shrink-0 bg-card border-t border-border px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
                <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-start">
                  <span className="text-[11px] text-muted-foreground font-mono">
                    © {new Date().getFullYear()} ALL INDIA ELEVATORS COMPANY ·
                    IS 17900:2025 · DPDPA 2023 · GST Act
                  </span>
                  <span className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-muted-foreground/60 border border-border rounded px-1.5 py-0.5">
                    <Smartphone className="h-2.5 w-2.5" />
                    AIEC · PWA Ready · Offline Cache · v2.1.4
                  </span>
                  <Globe className="h-3 w-3 text-muted-foreground/40" />
                  <LanguageToggle />
                </div>
                <a
                  href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] text-muted-foreground/50 hover:text-muted-foreground font-mono transition-colors"
                >
                  Built with caffeine.ai
                </a>
              </footer>
            </div>
          </div>
        </div>
      </RoleContext.Provider>
    </LangContext.Provider>
  );
}
