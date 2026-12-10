import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
import { FormField, inputClassName } from "./FormField";
import type { Driver, Session, Track } from "../../types/api";
import { FormModal } from "./FormModal";

export interface SessionFormPayload {
  readonly title: string;
  readonly notes: string | null;
  readonly bestLapMs: number;
  readonly sessionDate: string;
  readonly driverId: number;
  readonly trackId: number;
}

export interface SessionFormModalProps {
  readonly isOpen: boolean;
  readonly initialData?: Session | null;
  readonly drivers: Driver[];
  readonly tracks: Track[];
  readonly onClose: () => void;
  readonly onSubmitPayload: (payload: SessionFormPayload) => Promise<void>;
}

const toDateInputValue = (rawDate?: string): string => {
  if(!rawDate) {
    return new Date().toISOString().slice(0,10);
  }
  const parsed = new Date(rawDate);
  if(Number.isNaN(parsed.getTime())) {
    return new Date().toISOString().slice(0,10);
  }
  return parsed.toISOString().slice(0,10);
}

export const SessionFormModal = ({
  isOpen,
  initialData = null,
  drivers,
  tracks,
  onClose,
  onSubmitPayload
}: SessionFormModalProps) => {
  const isEdit = Boolean(initialData);

  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [bestLapMs, setBestLapMs] = useState<number | ''>('');
  const [sessionDate, setSessionDate] = useState('');
  const [driverId, setDriverId] = useState<number | ''>('');
  const [trackId, setTrackId] = useState<number | ''>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if(!isOpen) return;
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    setTitle(initialData?.title ?? '');
    setNotes(initialData?.notes ?? '');
    setBestLapMs(initialData?.bestLapMs ?? '');
    setSessionDate(toDateInputValue(initialData?.sessionDate) ?? '')
    setDriverId(initialData?.driverId ?? drivers[0]?.id ?? '');
    setTrackId(initialData?.trackId ?? tracks[0]?.id ?? '');
    setError(null);
  }, [isOpen, initialData, drivers, tracks]);

  const handleSubmit = async(e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedTitle = title.trim();
    const lapMs = Number(bestLapMs);
    const parsedDriverId = Number(driverId);
    const parsedTrackId = Number(trackId);

    if(!trimmedTitle) {
      setError('Session title is required');
      return;
    }

    if(!Number.isInteger(lapMs) || lapMs < 5000) {
      setError('Lap time must not be less than 5000');
      return;
    }

    if(!sessionDate) {
      setError('Session date is required');
      return;
    }

    if(!parsedDriverId || !parsedTrackId) {
      setError('Driver and track must be selected');
      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmitPayload({
        title: trimmedTitle,
        notes: notes.trim() || null,
        bestLapMs: lapMs,
        sessionDate: new Date(`${sessionDate}T00:00:00.000Z`).toISOString(),
        driverId: parsedDriverId,
        trackId: parsedTrackId
      });
      onClose();
    } catch(err) {
      setError(err instanceof Error ? err.message : 'Failed to save session');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <FormModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      tag={isEdit ? `EDIT // SESSION #${initialData?.id}` : 'NEW // SESSION'}
      title={isEdit ? 'Edit session ' : 'Add new session'}
      subtitle="Provide session timing and relation details"
      submitLabel={isEdit ? 'Update session' : 'Create new session'}
      isSubmitting={isSubmitting}
      error={error}
    >
      <FormField label="Title" htmlFor="session-title">
        <input
          id="session-title"
          type="text"
          required
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder='e.g. Morning practice'
          className={inputClassName}
        />
      </FormField>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Driver" htmlFor="session-driver">
          <select
            id="session-driver"
            required
            value={driverId}
            onChange={(e) => setDriverId(e.target.value ? Number(e.target.value) : '')}
            className={inputClassName}
          >
            <option value="" disabled>
              Select driver
            </option>
            {drivers.map((driver) => (
              <option key={driver.id} value={driver.id}>
                {driver.nickname} (#{driver.id})
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Track" htmlFor="session-track">
          <select
            id="session-track"
            required
            value={trackId}
            onChange={(e) => setTrackId(e.target.value ? Number(e.target.value) : '')}
            className={inputClassName}
          >
            <option value="" disabled>
              Select track
            </option>
            {tracks.map((track) => (
              <option key={track.id} value={track.id}>
                {track.name} (#{track.id})
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FormField label="Best lap (ms)" htmlFor="session-best-lap">
          <input
            id="session-best-lap"
            type="number"
            required
            min={1}
            step={1}
            value={bestLapMs}
            onChange={(e) =>
              setBestLapMs(e.target.value === '' ? '' : Number(e.target.value))
            }
            placeholder="e.g. 42850"
            className={inputClassName}
          />
        </FormField>

        <FormField label="Session date" htmlFor="session-date">
          <input
            id="session-date"
            type="date"
            required
            value={sessionDate}
            onChange={(e) => setSessionDate(e.target.value)}
            className={inputClassName}
          />
        </FormField>
      </div>

      <FormField label="Notes" htmlFor="session-notes" hint="Optional">
        <input
          id="session-notes"
          type="text"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="e.g. acceleration practice"
          className={inputClassName}
        />
      </FormField>
    </FormModal>
  );
}