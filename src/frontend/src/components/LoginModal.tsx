import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import {
  Check,
  ChevronDown,
  Copy,
  LogIn,
  LogOut,
  Shield,
  User,
} from "lucide-react";
import { useState } from "react";

const ROLE_META: Record<
  string,
  { label: string; color: string; textColor: string }
> = {
  admin: {
    label: "Platform Admin",
    color: "bg-blue-500/20 border-blue-500/40",
    textColor: "text-blue-400",
  },
  client: {
    label: "Client",
    color: "bg-emerald-500/20 border-emerald-500/40",
    textColor: "text-emerald-400",
  },
  technician: {
    label: "Technician",
    color: "bg-purple-500/20 border-purple-500/40",
    textColor: "text-purple-400",
  },
};

function truncatePrincipal(principal: string): string {
  if (principal.length <= 18) return principal;
  return `${principal.slice(0, 8)}…${principal.slice(-6)}`;
}

export function LoginModal() {
  const { isAuthenticated, principal, role, login, logout, isInitializing } =
    useAuth();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const roleMeta = role ? ROLE_META[role] : null;

  const copyPrincipal = async () => {
    if (!principal) return;
    await navigator.clipboard.writeText(principal);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  if (!isAuthenticated) {
    return (
      <Button
        onClick={login}
        disabled={isInitializing}
        size="sm"
        className="gap-1.5 font-display font-semibold text-xs h-8 px-3"
        data-ocid="auth.login_button"
      >
        {isInitializing ? (
          <div className="h-3 w-3 rounded-full border-2 border-current border-t-transparent animate-spin" />
        ) : (
          <LogIn className="h-3.5 w-3.5" />
        )}
        {isInitializing ? "Loading…" : "Sign In"}
      </Button>
    );
  }

  return (
    <div className="relative">
      <button
        type="button"
        className={cn(
          "flex items-center gap-2 px-2 py-1 rounded-md hover:bg-muted/50 transition-colors text-left",
          open && "bg-muted/50",
        )}
        data-ocid="auth.user_menu.button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Auth user menu"
        aria-expanded={open}
      >
        <div
          className={cn(
            "h-7 w-7 rounded-full border flex items-center justify-center shrink-0",
            roleMeta?.color ?? "bg-muted border-border",
          )}
        >
          <User
            className={cn(
              "h-3.5 w-3.5",
              roleMeta?.textColor ?? "text-muted-foreground",
            )}
          />
        </div>
        <span className="hidden sm:block text-xs font-mono text-foreground max-w-[80px] truncate">
          {principal ? truncatePrincipal(principal) : "AIEC"}
        </span>
        <ChevronDown className="h-3 w-3 text-muted-foreground hidden sm:block" />
      </button>

      {open && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-30"
            onClick={() => setOpen(false)}
            aria-label="Close auth menu"
          />
          <div
            className="absolute right-0 top-10 z-40 w-64 bg-card border border-border rounded-lg shadow-xl overflow-hidden"
            data-ocid="auth.user_menu.dropdown"
          >
            {/* Principal */}
            <div className="px-4 py-3 border-b border-border">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">
                  Internet Identity
                </p>
                <button
                  type="button"
                  onClick={copyPrincipal}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Copy principal"
                  data-ocid="auth.copy_principal.button"
                >
                  {copied ? (
                    <Check className="h-3 w-3 text-emerald-400" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>
              <p className="text-[11px] font-mono text-foreground break-all leading-relaxed">
                {principal ?? "—"}
              </p>
            </div>

            {/* Role */}
            <div className="px-4 py-3 border-b border-border">
              <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-2">
                Role
              </p>
              {roleMeta ? (
                <Badge
                  variant="outline"
                  className={cn(
                    "text-[10px] font-mono px-2 py-0.5 gap-1",
                    roleMeta.color,
                    roleMeta.textColor,
                  )}
                  data-ocid="auth.role_badge"
                >
                  <Shield className="h-2.5 w-2.5" />
                  {roleMeta.label}
                </Badge>
              ) : (
                <span className="text-xs text-muted-foreground font-mono">
                  No role assigned
                </span>
              )}
            </div>

            {/* Logout */}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="flex items-center gap-3 w-full px-4 py-3 text-sm text-foreground hover:bg-muted/50 transition-colors"
              data-ocid="auth.logout.button"
            >
              <LogOut className="h-3.5 w-3.5 text-muted-foreground" />
              Sign Out
            </button>
          </div>
        </>
      )}
    </div>
  );
}
