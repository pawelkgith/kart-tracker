import { Link, useNavigate, useParams } from "react-router-dom";
import { useTrackerStore } from "../store/useTrackerStore";
import type { Track, Session } from "../types/api";
import { useCallback, useEffect, useMemo, useState } from "react";
import { apiClient } from "../api/client";
import { Button, Card, ConfirmModal, DataTable, TrackFormModal, type Column, type TrackFormPayload } from "../components";
import { DetailPage } from "./DetailPage";
import { SquarePen, Trash2 } from "lucide-react";
import { formatDate, formatLapTime } from "../lib/format";

export const TrackDetailPage = () => {
  const { id } = useParams<{id: string}>();
  const navigate = useNavigate();

  const updateResource = useTrackerStore((state) => state.updateResource);
  const deleteResource = useTrackerStore((state) => state.deleteResource);

  const [track, setTrack] = useState<Track | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSessionsLoading, setIsSessionsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const fetchTrack = useCallback(async() => {
    if(!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await apiClient.get<Track>(`/tracks/${id}`);
      setTrack(data);
    } catch(err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch track');
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  const fetchSessions = useCallback(async () => {
    if(!id) return;
    setIsSessionsLoading(true);
    try {
      const { data } = await apiClient.get<Session[]>(`/tracks/${id}/sessions`);
      setSessions(data);
    } catch {
      setSessions([]);
    } finally {
      setIsSessionsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    fetchTrack();
    fetchSessions();
  }, [fetchTrack, fetchSessions]);

  const bestLapMs = useMemo(() => {
    if(sessions.length === 0) return null;
    return Math.min(...sessions.map((s) => s.bestLapMs));
  }, [sessions]);

  const handleUpdate = async (payload: TrackFormPayload) => {
    if(!track) return;
    await updateResource('tracks', track.id, payload);
    await Promise.all([fetchTrack(), fetchSessions()]);
  };

  const handleConfirmDelete = async() => {
    if(!track) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteResource('tracks', track.id);
      navigate('/tracks');
    } catch(err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete track');
    } finally {
      setIsDeleting(false);
    }
  };

  const sessionColumns: Column<Session>[] = [
    {
      key: 'id',
      header: 'ID',
      render: (row) => <span className="font-mono text-xs text-muted">#{row.id}</span>,
    },
    {
      key: 'title',
      header: 'Session',
      render: (row) => (
        <span className="font-medium text-foreground">
          {row.title || `Session #${row.id}`}
        </span>
      ),
    },
    {
      key: 'driverId',
      header: 'Driver',
      render: (row) => (
        <Link
          to={`/drivers/${row.driverId}`}
          onClick={(e) => e.stopPropagation()}
          className="font-mono text-xs text-primary hover:underline"
        >
          {row.driver?.nickname ?? `Driver #${row.driverId}`}
        </Link>
      ),
    },
    {
      key: 'bestLapMs',
      header: 'Best lap',
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold text-primary">
          {formatLapTime(row.bestLapMs)}
        </span>
      ),
    },
    {
      key: 'sessionDate',
      header: 'Date',
      render: (row) => (
        <span className="font-mono text-xs text-muted">
          {row.sessionDate ? formatDate(row.sessionDate) : '—'}
        </span>
      ),
    },
  ];

  return (
    <>
      <DetailPage
        resourceName="Track"
        title={track?.name}
        subtitle="Detailed view of the racing track and its recorded sessions."
        backTo="/tracks"
        isLoading={isLoading}
        error={error}
        actions={
          track && (
            <>
              <Button variant="secondary" size="sm" onClick={() => setIsEditOpen(true)}>
                <SquarePen className="mr-1.5 h-4 w-4" />
                Edit
              </Button>
              <Button
                variant="danger"
                size="sm"
                aria-label={`Delete track ${track.name ?? track.id}`}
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
          track && (
            <Card title="Informations">
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">ID</span>
                  <span className="font-mono text-foreground">#{track.id}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">Name</span>
                  <span className="font-medium text-foreground">
                    {track.name || `Track #${track.id}`}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">City</span>
                  <span className="text-foreground">{track.city}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">Track length</span>
                  <span className="font-mono font-semibold text-primary">
                    {typeof track.lengthMeters === 'number'
                      ? `${track.lengthMeters} m`
                      : 'Not recorded'}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">Created at</span>
                  <span className="font-mono text-foreground">
                    {track.createdAt ? formatDate(track.createdAt) : 'Not recorded'}
                  </span>
                </div>
              </div>
            </Card>
          )
        }
        relations={
          track && (
            <Card title="Summary">
              <div className="space-y-2.5 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">Sessions recorded</span>
                  <span className="font-mono text-foreground">{sessions.length}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-muted">Track record</span>
                  <span className="font-mono font-semibold text-primary">
                    {bestLapMs !== null ? formatLapTime(bestLapMs) : '—'}
                  </span>
                </div>
              </div>
            </Card>
          )
        }
      >
        {track && (
          <Card title="Sessions on this track">
            <DataTable
              columns={sessionColumns}
              data={sessions}
              rowKey={(row) => row.id}
              onRowClick={(row) => navigate(`/sessions/${row.id}`)}
              isLoading={isSessionsLoading}
              emptyMessage="No sessions recorded on this track yet."
            />
          </Card>
        )}
      </DetailPage>

      <TrackFormModal
        isOpen={isEditOpen}
        initialData={track}
        onClose={() => setIsEditOpen(false)}
        onSubmitPayload={handleUpdate}
      />

      <ConfirmModal
        isOpen={isDeleteOpen}
        tag={track ? `DELETE // TRACK #${track.id}` : 'DELETE // TRACK'}
        title="Delete track?"
        description={
          track
            ? `Are you sure you want to delete "${track.name}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete track"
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