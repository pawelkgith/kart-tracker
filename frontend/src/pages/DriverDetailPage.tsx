import { Link, useNavigate, useParams } from "react-router-dom";
import { useTrackerStore } from "../store/useTrackerStore";
import type { Driver, Session } from "../types/api";
import { useCallback, useEffect, useMemo, useState } from "react";
import { apiClient } from "../api/client";
import { Button, Card, ConfirmModal, DataTable, DriverFormModal, type Column, type DriverFormPayload } from "../components";
import { DetailPage } from "./DetailPage";
import { SquarePen, Trash2 } from "lucide-react";
import { formatDate, formatLapTime } from "../lib/format";

export const DriverDetailPage = () => {
  const { id } = useParams<{id: string}>();
  const navigate = useNavigate();

  const updateResource = useTrackerStore((state) => state.updateResource);
  const deleteResource = useTrackerStore((state) => state.deleteResource);

  const [driver, setDriver] = useState<Driver | null>(null);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSessionsLoading, setIsSessionsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  const fetchDriver = useCallback(async () => {
    if(!id) return;
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await apiClient.get<Driver>(`/drivers/${id}`);
      setDriver(data);
    } catch(err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch driver');
    } finally {
      setIsLoading(false);
    }
  }, [id]);

  const fetchSessions = useCallback(async () => {
    if(!id) return;
    setIsSessionsLoading(true);
    try {
      const { data } = await apiClient.get<Session[]>(`/drivers/${id}/sessions`);
      setSessions(data);
    } catch {
      setSessions([]);
    } finally {
      setIsSessionsLoading(false);
    }
  }, [id]);

  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect */
    fetchDriver();
    fetchSessions();
  }, [fetchDriver, fetchSessions]);

  const bestLapMs = useMemo(() => {
    if(sessions.length === 0) return;
    return Math.min(...sessions.map((s) => s.bestLapMs))
  }, [sessions]); 

  const handleUpdate = async (payload: DriverFormPayload) => {
    if(!driver) return;
    await updateResource('drivers', driver.id, payload);
    await Promise.all([fetchDriver(), fetchSessions()]);
  }
  
  const handleConfirmDelete = async () => {
    if(!driver) return;
    setIsDeleting(true);
    setDeleteError(null);
    try {
      await deleteResource('drivers', driver.id);
      navigate('/drivers');
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete driver');
    } finally {
      setIsDeleting(true);
    }
  }

  const sessionColumns: Column<Session>[] = [
    {
      key: "id",
      header: "ID",
      render: (row) => <span className="text-muted font-mono text-xs">{row.id}</span>
    },
    {
      key: "title",
      header: "Session",
      render: (row) => <span className="text-foreground font-medium">{row.title ?? `Session #${row.id}`}</span>
    },
    {
      key: "trackId",
      header: "Track",
      render: (row) => (
        <Link
          to={`/tracks/${row.trackId}`}
          onClick={(e) => e.stopPropagation()}
          className="font-mono text-xs text-primary hover:underline"
        >
          {row.track?.name ?? `Track #${row.trackId}`}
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
        resourceName="Driver"
        title={driver?.nickname}
        backTo="/drivers"
        subtitle="Detailed view of a driver."
        isLoading={isLoading}
        error={error}
        actions={
          driver && (
            <>
              <Button 
                variant="secondary"
                size="sm"
                onClick={() => setIsEditOpen(true)}
              >
                <SquarePen className="mr-1.5 h-4 w-4" />
                Edit
              </Button>

              <Button
                variant="danger"
                size="sm"
                aria-label={`Delete driver #${driver.id}`}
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
          <Card title="Informations">
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">ID</span>
                <span className="font-mono text-foreground">#{driver?.id}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Nickname</span>
                <span className="font-mono font-semibold text-primary">{driver?.nickname}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Email</span>
                <span className="font-mono text-foreground">{driver?.email}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Phone number</span>
                <span className="font-mono text-foreground">{driver?.phoneEncrypted}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Created at</span>
                <span className="font-mono text-foreground">{formatDate(driver?.createdAt)}</span>
              </div>
            </div>
          </Card>
        }
        relations={
          <Card title="Summary">
            <div className="space-y-2.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Sessions recorded</span>
                <span className="font-mono font-semibold text-primary">{sessions.length}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-muted">Best lap time</span>
                <span className="font-mono text-foreground">{bestLapMs ? formatLapTime(bestLapMs) : "Not recorded"}</span>
              </div>
            </div>
          </Card>
        }
      >
        <DataTable
          columns={sessionColumns}
          data={sessions}
          rowKey={(row) => row.id}
          onRowClick={(row) => navigate(`/sessions/${row.id}`)}
          isLoading={isSessionsLoading}
          emptyMessage="No sessions recorded for this driver yet."
        />
      </DetailPage>

      <DriverFormModal
        isOpen={isEditOpen}
        initialData={driver}
        onClose={() => setIsEditOpen(false)}
        onSubmitPayload={handleUpdate}
      />

      <ConfirmModal
        isOpen={isDeleteOpen}
        tag={driver ? `DELETE // DRIVER #${driver.id}` : 'DELETE // DRIVER'}
        title="Delete driver?"
        description={
          driver
            ? `Are you sure you want to delete "${driver.nickname}"? This action cannot be undone.`
            : ''
        }
        confirmLabel="Delete driver"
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