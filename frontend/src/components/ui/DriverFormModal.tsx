import { useEffect, useState, type SubmitEvent } from "react";
import { FormModal } from "./FormModal";
import { FormField, inputClassName } from "./FormField";
import type { Driver } from "../../types/api";

export interface DriverFormPayload {
  readonly nickname: string;
  readonly email: string;
  readonly phoneEncrypted?: string;
}

export interface DriverFormModalProps {
  readonly isOpen: boolean;
  readonly initialData?: Driver | null;
  readonly onClose: () => void;
  readonly onSubmitPayload: (payload: DriverFormPayload) => Promise<void>;
}

export const DriverFormModal = ({
  isOpen,
  initialData = null,
  onClose,
  onSubmitPayload
}: DriverFormModalProps) => {
  const isEdit = Boolean(initialData);

  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [phoneEncrypted, setPhoneEncrypted] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if(!isOpen) return;
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    setNickname(initialData?.nickname ?? '');
    setEmail(initialData?.email ?? '');
    setPhoneEncrypted(initialData?.phoneEncrypted ?? '');
    setError(null);

  }, [isOpen, initialData]);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if(!nickname.trim()) {
      setError('Nickname is required');
      return;
    }

    if(!email.trim()) {
      setError('Email is required');
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmitPayload({
        nickname: nickname.trim(),
        email: email.trim(),
        phoneEncrypted: phoneEncrypted.trim() || undefined
      });
      onClose();
    } catch(err) {
      setError(err instanceof Error ? err.message : 'Failed to save driver');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      tag={isEdit ? `EDIT // DRIVER #${initialData?.id}` : 'NEW // DRIVER'}
      title={isEdit ? 'Edit driver' : "Create driver"}
      subtitle="Provide driver details below."
      submitLabel={isEdit ? 'Update driver' : 'Create driver'}
      isSubmitting={isSubmitting}
      error={error}
    >
      <FormField label="Nickname" htmlFor="driver-nickname">
        <input
          id="driver-nickname"
          type="text"
          required
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder="e.g. FastLap99"
          className={inputClassName}
        />
      </FormField>

      <FormField label="Email" htmlFor="driver-email">
        <input
          id="driver-email"
          type="text"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="e.g. driver@example.com"
          className={inputClassName}
        />
      </FormField>

      <FormField label="Phone" htmlFor="driver-phone" hint="Optional">
        <input
          id="driver-phone"
          type="text"
          value={phoneEncrypted}
          onChange={(e) => setPhoneEncrypted(e.target.value)}
          placeholder="e.g. +48 123 456 789"
          className={inputClassName}
        />
      </FormField>
    </FormModal>
  );
}