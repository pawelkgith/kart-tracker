import type { ReactNode } from "react";

export interface FormFieldProps {
  label: string;
  htmlFor: string;
  hint?: string;
  children: ReactNode;
}

export const FormField = ({
  label,
  htmlFor,
  hint,
  children
}: FormFieldProps) => {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label
          htmlFor={htmlFor}
          className="font-mono text-xs uppercase tracking-wider text-muted"
        >
          {label}
        </label>
        {hint && <span className="font-mono text-sm text-muted">{hint}</span>}
      </div>
      {children}
    </div>
  );
};

export const inputClassName =
  'w-full rounded-xl bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/50';