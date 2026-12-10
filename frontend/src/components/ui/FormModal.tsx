import { useEffect, type SubmitEvent, type ReactNode } from "react";
import { Button } from "./Button";

export interface FormModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onSubmit: (e: SubmitEvent<HTMLFormElement>) => void | Promise<void>;
  readonly tag?: string;
  readonly title: string;
  readonly subtitle?: string;
  readonly submitLabel?: string;
  readonly isSubmitting: boolean;
  readonly error?: string | null;
  readonly children: ReactNode;
}

export const FormModal = ({
  isOpen,
  onClose,
  onSubmit,
  tag,
  title,
  subtitle,
  submitLabel,
  isSubmitting,
  error,
  children
}: FormModalProps) => {
  useEffect(() => {
    if(!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if(e.key === 'Escape' && !isSubmitting) {
        onClose();
      } 
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isSubmitting, onClose]);

  if(!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
      onClick={() => {
        if(!isSubmitting) onClose();
      }}
    >
      <div
        role="dialog"
        aria-model="true"
        className="w-full max-w-lg rounded-2xl bg-surface p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            {tag && (
              <p className="font-mono text-xs uppercase tracking-wide text-primary">
                {tag}
              </p>
            )}
            <h2 className="mt-1 text-lg font-semibold text-foreground">{title}</h2>
            {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
          </div>
          
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="rounded-lg px-2 py-1 font-mono text-xs text-muted transition hover:bg-background hover:text-foreground disabled:opacity-50 hover:cursor-pointer"
          >
            X
          </button>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          {error && (
            <div className="rounded=xl bg-danger/10 px-3.5 py-2.5 font-mono text-xs text-danger">
              {error}
            </div>
          )}

          <div className="space-y-4">{children}</div>

          <div className="mt-6 flex items-center justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving' : submitLabel}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}