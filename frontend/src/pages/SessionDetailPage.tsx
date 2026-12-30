import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { SquarePen, Trash2 } from 'lucide-react';
import { Button, Card, ConfirmModal, SessionFormModal } from '../components';
import type { SessionFormPayload } from '../components';
import { apiClient, extractErrorMessage } from '../api/client';
import { useTrackerStore } from '../store/useTrackerStore';
import type { Session } from '../types/api';
import { DetailPage } from './DetailPage';
import { formatDate, formatLapTime } from '../lib/format';

export function SessionDetailPage() {
  const { id } = useParams<{id: string}>();
  const navigate = useNavigate();

  const driversItems = useTrackerStore((state) => state.drivers.items);
  const tracksItems = useTrackerStore((state) => state.tracks.items);
  const loadResource = useTrackerStore((state) => state.loadResource);
  const updateResource = useTrackerStore((state) => state.updateResource);
  const deleteResource = useTrackerStore((state) => state.deleteResource);

  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const fetchSession = useCallback(async() => {
    if(!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await apiClient.get<Session>(`/sessions/${id}`);
      setSession(data);
    } catch(err) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    fetchSession();
    loadResource('drivers', { limit: 100, offset: 0, persistQuery: false });
    loadResource('tracks', { limit: 100, offset: 0, persistQuery: false });
  }, [fetchSession, loadResource]);

  const handleUpdate = async (payload: SessionFormPayload) => {
    if(!session) return;
    await updateResource<Session, SessionFormPayload>('sessions', session.id, payload)
    await fetchSession();
  };

  const handleConfirmDelete = async () => {
    if(!session) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteResource('sessions', session.id);
      navigate('/sessions');
    } catch(err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete session');
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <>
      <DetailPage
        resourceName="Session"
        title={session?.title}
        subtitle="Detailed view of the racing session and related records."
        backTo="/sessions"
        isLoading={isLoading}
        error={error}
        actions={
          session && (
            <>
              <Button variant="secondary" size="sm" onClick={() => setIsEditOpen(true)}>
                <SquarePen className="mr-1.5 h-4 w-4" />
                Edit
              </Button>
              <Button
                variant="danger"
                size="sm"
                aria-label={`Delete session ${session.title ?? session.id}`}
                onClick={() => {
                  setDeleteError(null);
                  setIsDeleteOpen(true);
                }}
              >
                <Trash2 className="h-4 w-4" />
                Delete
              </Button>
            </>
          )
        }
        info={
          session && (
            <div className="space-y-4">
              <Card title="Informations">
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted">ID</span>
                    <span className="font-mono text-foreground">#{session.id}</span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted">Title</span>
                    <span className="font-medium text-foreground">
                      {session.title || `Session #${session.id}`}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted">Best lap time</span>
                    <span className="font-mono font-semibold text-primary">
                      {formatLapTime(session.bestLapMs)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted">Session date</span>
                    <span className="font-mono text-foreground">
                      {formatDate(session.sessionDate)}
                    </span>
                  </div>
                </div>
              </Card>

              {session.notes && (
                <Card title="Notes">
                  <p className="text-sm text-foreground-secondary">{session.notes}</p>
                </Card>
              )}
            </div>
          )
        }
        relations={
          session && (
            <div className="space-y-4">
              <Card title="Driver">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted">Nickname</span>
                    <Link
                      to={`/drivers/${session.driverId}`}
                      className="font-mono text-primary hover:underline"
                    >
                      {session.driver?.nickname ?? `Driver #${session.driverId}`}
                    </Link>
                  </div>
                  {session.driver?.email && (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-muted">Email</span>
                      <span className="font-mono text-xs text-foreground">
                        {session.driver.email}
                      </span>
                    </div>
                  )}
                </div>
              </Card>

              <Card title="Track">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-muted">Name</span>
                    <Link
                      to={`/tracks/${session.trackId}`}
                      className="font-mono text-primary hover:underline"
                    >
                      {session.track?.name ?? `Track #${session.trackId}`}
                    </Link>
                  </div>
                  {session.track?.city && (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-muted">City</span>
                      <span className="text-foreground">{session.track.city}</span>
                    </div>
                  )}
                  {typeof session.track?.lengthMeters === 'number' && (
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-muted">Length</span>
                      <span className="font-mono text-foreground">
                        {session.track.lengthMeters} m
                      </span>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          )
        }
      />

      <SessionFormModal
        isOpen={isEditOpen}
        initialData={session}
        drivers={driversItems}
        tracks={tracksItems}
        onClose={() => setIsEditOpen(false)}
        onSubmitPayload={handleUpdate}
      />

      <ConfirmModal
        isOpen={isDeleteOpen}
        tag={session ? `DELETE // SESSION #${session.id}` : 'DELETE // SESSION'}
        title="Delete session?"
        description={
          session
            ? `Are you sure you want to delete "${session.title}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete session"
        isSubmitting={isDeleting}
        error={deleteError}
        onConfirm={handleConfirmDelete}
        onClose={() => {
          if (!isDeleting) setIsDeleteOpen(false);
        }}
      />
    </>
  );
};