import type { ReactNode } from "react";
import { useT } from "@/lib/i18n/context";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
}) {
  const tEyebrow = useT(eyebrow ?? "");
  const tTitle = useT(title);
  const tDesc = useT(description ?? "");
  return (
    <div className="relative overflow-hidden border-b border-border bg-gradient-surface">
      <div className="absolute inset-0 grid-pattern opacity-60" />
      <div className="absolute -top-32 right-0 h-64 w-64 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-end md:justify-between">
        <div>
          {eyebrow && (
            <div className="mb-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">{tEyebrow}</div>
          )}
          <h1 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">{tTitle}</h1>
          {description && (
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground md:text-base">{tDesc}</p>
          )}
        </div>
        {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
      </div>
    </div>
  );
}
