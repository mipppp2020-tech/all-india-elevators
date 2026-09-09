import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

/**
 * The anti-navigation component. Three detents — peek (ID + state), half
 * (entity card), full (workflow) — dragging between them never loses the
 * map behind and never pushes a new route.
 * Source: 01_AIEC_UX_Architecture.md §3.15.
 *
 * Simplification for this pass: `detent` is a controlled prop set by the
 * caller (e.g. tap-to-expand), not a live drag gesture — the three fixed
 * heights below are what a drag gesture would settle into.
 */
export type ContextSheetDetent = "peek" | "half" | "full";

const DETENT_HEIGHT: Record<ContextSheetDetent, string> = {
  peek: "h-12",
  half: "h-[50vh]",
  full: "h-[92vh]",
};

export function ContextSheet({
  open,
  onOpenChange,
  detent,
  title,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  detent: ContextSheetDetent;
  title: string;
  children: ReactNode;
}) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className={cn(
          "rounded-t-aiec-sheet border-t border-border p-aiec-16 transition-[height]",
          DETENT_HEIGHT[detent],
        )}
        style={{ transitionDuration: "var(--aiec-motion-transition)" }}
      >
        <SheetTitle
          className={
            detent === "peek"
              ? "sr-only"
              : "text-field-body font-semibold sm:text-body"
          }
        >
          {title}
        </SheetTitle>
        <div
          className="mx-auto mb-aiec-8 h-1 w-8 rounded-full bg-muted"
          aria-hidden
        />
        {detent !== "peek" && children}
      </SheetContent>
    </Sheet>
  );
}
