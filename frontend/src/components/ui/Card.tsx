import type { HTMLAttributes, ReactNode } from 'react';

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  readonly title?: ReactNode;
  readonly subtitle?: ReactNode;
  readonly headerRight?: ReactNode;
  readonly hoverable?: boolean;
}

export function Card({
  title,
  subtitle,
  headerRight,
  hoverable = false,
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-surface p-6 shadow-lg shadow-black/25 transition-all ${
        hoverable ? 'hover:bg-surface-hover hover:shadow-xl hover:shadow-black/35' : ''
      } ${className}`}
      {...props}
    >
      {(title || subtitle || headerRight) && (
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            {title && (
              <h3 className="text-lg font-semibold tracking-tight text-foreground">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="mt-1 text-sm text-foreground-secondary">{subtitle}</p>
            )}
          </div>
          {headerRight && <div className="shrink-0">{headerRight}</div>}
        </div>
      )}

      <div>{children}</div>
    </div>
  );
}