import { LanguageSwitch } from "@/components/aiec";
import { cn } from "@/lib/utils";
import { useState } from "react";
import CustomerDashboard from "./CustomerDashboard";
import HandoverPage from "./HandoverPage";
import ShaftReadinessPage from "./ShaftReadinessPage";

const TABS = [
  { id: "dashboard", label: "My Lift", Component: CustomerDashboard },
  { id: "shaft", label: "Shaft Readiness", Component: ShaftReadinessPage },
  { id: "handover", label: "Handover", Component: HandoverPage },
] as const;

export default function CustomerApp() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("dashboard");
  const Active = TABS.find((t) => t.id === tab)?.Component ?? CustomerDashboard;

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto flex max-w-md items-center justify-between px-aiec-24 pt-aiec-16">
        <nav className="flex gap-aiec-8" aria-label="Customer navigation">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? "page" : undefined}
              className={cn(
                "rounded-full px-aiec-12 py-1 text-micro font-semibold",
                tab === t.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground",
              )}
            >
              {t.label}
            </button>
          ))}
        </nav>
        <LanguageSwitch />
      </div>
      <Active />
    </div>
  );
}
