import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  BookOpen,
  Building2,
  CalendarDays,
  FileCheck,
  Layers,
  MapPin,
  Shield,
  ShieldAlert,
  Wallet,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { ClientAMCTab } from "./client/ClientAMCTab";
import { ClientAssetRegistryTab } from "./client/ClientAssetRegistryTab";
import { ClientBookingTab } from "./client/ClientBookingTab";
import { ClientComplianceVaultTab } from "./client/ClientComplianceVaultTab";
import { ClientDashboardTab } from "./client/ClientDashboardTab";
import { ClientInvoicesTab } from "./client/ClientInvoicesTab";
import { ClientTrackingTab } from "./client/ClientTrackingTab";

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: BarChart3 },
  { id: "book", label: "Book a Job", icon: BookOpen },
  { id: "tracking", label: "Live Tracking", icon: Zap },
  { id: "assets", label: "Asset Registry", icon: Layers },
  { id: "compliance", label: "Compliance Vault", icon: Shield },
  { id: "amc", label: "AMC Management", icon: CalendarDays },
  { id: "invoices", label: "Invoices & Payments", icon: Wallet },
];

export default function ClientPage() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div className="border-b border-border bg-card">
        <div className="container-2xl py-5">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <div className="h-8 w-8 rounded-lg bg-accent/20 flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-accent" />
                </div>
                <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
                  ALL INDIA ELEVATORS COMPANY — Client Portal
                </h1>
              </div>
              <p className="text-sm text-muted-foreground ml-11">
                Next.js 14 PWA · Google Maps JS API · DocuSign API ·
                qrcode.react
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:items-end">
              <div className="text-sm">
                <span className="font-semibold text-foreground">
                  DLF Properties Ltd
                </span>
                <span className="text-muted-foreground ml-2 font-mono text-xs">
                  GSTIN: 07AAACL2020A1ZE
                </span>
                <span className="text-muted-foreground ml-2 text-xs flex items-center gap-1 inline-flex">
                  <MapPin className="h-3 w-3" /> Delhi NCR · Mumbai · Bengaluru
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge className="bg-blue-500/15 text-blue-300 border-blue-500/30 text-xs gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse inline-block" />
                  PWA Enabled
                </Badge>
                <Badge className="bg-purple-500/15 text-purple-300 border-purple-500/30 text-xs gap-1">
                  <FileCheck className="h-3 w-3" /> DocuSign Connected
                </Badge>
                <Badge className="bg-emerald-500/15 text-emerald-300 border-emerald-500/30 text-xs gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" />
                  Razorpay Active
                </Badge>
                <Button
                  size="sm"
                  className="bg-red-600 hover:bg-red-700 text-white font-bold h-7 px-3 text-xs gap-1"
                  onClick={() => setActiveTab("book")}
                  data-ocid="client.header.sos_button"
                >
                  <ShieldAlert className="h-3.5 w-3.5" /> SOS
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container-2xl py-6">
        {/* Tab Navigation */}
        <div
          className="border-b border-border mb-6 overflow-x-auto"
          data-ocid="client.tab_navigation"
        >
          <div className="flex gap-0 min-w-max">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  type="button"
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-smooth whitespace-nowrap",
                    activeTab === tab.id
                      ? "border-accent text-accent"
                      : "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
                  )}
                  data-ocid={`client.tab.${tab.id}`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === "dashboard" && (
          <ClientDashboardTab onNavigate={setActiveTab} />
        )}
        {activeTab === "book" && <ClientBookingTab />}
        {activeTab === "tracking" && <ClientTrackingTab />}
        {activeTab === "assets" && <ClientAssetRegistryTab />}
        {activeTab === "compliance" && <ClientComplianceVaultTab />}
        {activeTab === "amc" && <ClientAMCTab />}
        {activeTab === "invoices" && <ClientInvoicesTab />}
      </div>
    </div>
  );
}
