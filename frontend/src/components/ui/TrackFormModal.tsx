import { useEffect, useState, type SubmitEvent } from 'react';
import { FormModal } from '../ui/FormModal';
import { FormField, inputClassName } from '../ui/FormField';
import type { Track } from '../../types/api';

export interface TrackFormModalProps {
  readonly isOpen: boolean;
  readonly initialData?: Track | null;
  readonly onClose: () => void;
  readonly onSubmitPayload: (payload: { name: string; city: string | null; lengthMeters: number | undefined }) => Promise<void>;
}

export function TrackFormModal({
  isOpen,
  initialData = null,
  onClose,
  onSubmitPayload,
}: TrackFormModalProps) {
  const isEdit = Boolean(initialData);

  const [name, setName] = useState('');
  const [city, setCity] = useState('');
  const [length, setLength] = useState<number | undefined>(undefined);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  
  useEffect(() => {
    if (!isOpen) return;
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    setName(initialData?.name ?? '');
    setCity(initialData?.city ?? '');
    setLength(initialData?.lengthMeters ?? undefined);
    setError(null);
  }, [isOpen, initialData]);

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if(length && length < 50) {
      setError("Track length must not be less than 50");
      return;
    }
    
    setIsSubmitting(true);

    try {
      await onSubmitPayload({
        name: name.trim(),
        city: city.trim() || null,
        lengthMeters: length || undefined
      });
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save track');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      tag={isEdit ? `EDIT // TRACK #${initialData?.id}` : 'NEW // TRACK'}
      title={isEdit ? 'Edit track' : 'Add new track'}
      subtitle="Provide track details below."
      submitLabel={isEdit ? 'Update track' : 'Create track'}
      isSubmitting={isSubmitting}
      error={error}
    >
      <FormField label="Track name" htmlFor="track-name">
        <input
          id="track-name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Autodrom Rzeszów"
          className={inputClassName}
        />
      </FormField>

      <FormField label="Location" htmlFor="track-location" hint="Optional">
        <input
          id="track-location"
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="e.g. Rzeszów, Poland"
          className={inputClassName}
        />
      </FormField>

      <FormField label="Track length(m)" htmlFor="track-length" hint="Optional">
        <input
          id="track-length"
          type="number"
          value={length}
          onChange={(e) => setLength(e.target.value === '' ? undefined : Number(e.target.value))}
          placeholder="e.g. 600"
          className={inputClassName}
        />
      </FormField>
    </FormModal>
  );
}
