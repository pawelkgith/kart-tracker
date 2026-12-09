import type { ReactNode } from "react";

export interface PageHeaderProps {
  readonly title: string;
  readonly subtitle?: string;
  readonly tag?: string;
  readonly actions?: ReactNode;
}

export function PageHeader({
  title,
  subtitle,
  tag,
  actions
}: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        {tag && (
          <span className="mb-1.5 inline-blick font-mono text-xs uppercase tracking-wider text-primary">
            {tag}
          </span>
        )}
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-1 text-sm text-foreground-secondary">{subtitle}</p>
        )}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}