import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useAuthStore } from "@/store/authStore";
import type { AuthRole } from "@/store/authStore";
import { Lock, LogIn, Shield } from "lucide-react";
import type { ReactNode } from "react";

interface ProtectedRouteProps {
  allowedRoles: AuthRole[];
  children: ReactNode;
}

export function ProtectedRoute({
  allowedRoles,
  children,
}: ProtectedRouteProps) {
  const { isAuthenticated, isInitializing, role, login } = useAuth();
  const isDemoMode = useAuthStore((s) => s.isDemoMode);

  if (isInitializing && !isDemoMode) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full min-h-[40vh] gap-4 text-muted-foreground"
        data-ocid="protected.loading_state"
      >
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <p className="text-sm font-mono">Initializing identity…</p>
      </div>
    );
  }

  // Demo mode grants full admin access — no login required
  if (isDemoMode) {
    return <>{children}</>;
  }

  if (!isAuthenticated) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full min-h-[50vh] gap-6 px-6 text-center"
        data-ocid="protected.login_prompt"
      >
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 border border-primary/20">
          <LogIn className="h-7 w-7 text-primary" />
        </div>
        <div className="space-y-2 max-w-sm">
          <h2 className="text-xl font-display font-bold text-foreground">
            Authentication Required
          </h2>
          <p className="text-sm text-muted-foreground font-mono">
            Sign in with Internet Identity to access this section of AIEC
            platform.
          </p>
        </div>
        <Button
          onClick={login}
          className="gap-2 font-display font-semibold px-6"
          data-ocid="protected.login_button"
        >
          <LogIn className="h-4 w-4" />
          Sign In with Internet Identity
        </Button>
      </div>
    );
  }

  const hasAccess = role && allowedRoles.includes(role);

  if (!hasAccess) {
    return (
      <div
        className="flex flex-col items-center justify-center h-full min-h-[50vh] gap-6 px-6 text-center"
        data-ocid="protected.unauthorized"
      >
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-destructive/10 border border-destructive/20">
          <Lock className="h-7 w-7 text-destructive" />
        </div>
        <div className="space-y-2 max-w-sm">
          <h2 className="text-xl font-display font-bold text-foreground">
            Access Denied
          </h2>
          <p className="text-sm text-muted-foreground font-mono">
            Your role{" "}
            <span className="text-foreground font-bold">
              {role ?? "unknown"}
            </span>{" "}
            does not have permission to view this section.
          </p>
          <p className="text-xs text-muted-foreground/60 font-mono">
            Required:{" "}
            <span className="text-primary">{allowedRoles.join(", ")}</span>
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-md bg-muted/30 border border-border">
          <Shield className="h-4 w-4 text-muted-foreground" />
          <span className="text-xs font-mono text-muted-foreground">
            RBAC enforced by AIEC canister
          </span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
