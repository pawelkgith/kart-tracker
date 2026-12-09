import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonSize  = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant;
  readonly size?: ButtonSize;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 
    "bg-primary text-foreground hover:bg-primary-hover border border-transparent",
  secondary:
    "bg-elevated text-foreground hover:bg-surface-hover shadow-sm shadow-black/20",
  ghost:
    "bg-transparent text-foreground-secondary hover:text-foreground hover:bg-surface-hover border border-transparent",
  danger:
    "bg-danger/15 text-danger hover:bg-danger/25 border border-danger/40"
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-5 py-2.5 text-base"
};

export function Button({
  variant = "primary",
  size="md",
  className="",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};