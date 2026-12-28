import { useNavigate } from 'react-router-dom';
import { Card, PageHeader, Button, Pagination, DataTable, TrackFormModal, ConfirmModal } from '../components';
import type { Column } from "../components"
import { useTrackerStore } from '../store/useTrackerStore';
import type { Track } from '../types/api';
import { useEffect, useState } from 'react';
import { SquarePen, Trash2 } from "lucide-react";

export function TracksPage() {
  const navigate = useNavigate();
  const tracksState = useTrackerStore((state) => state.tracks);
  const loadResource = useTrackerStore((state) => state.loadResource);
  const setResourcePage = useTrackerStore((state) => state.setResourcePage);
  const setResourceLimit = useTrackerStore((state) => state.setResourceLimit);
  const toggleResourceSort = useTrackerStore((state) => state.toggleResourceSort);
  const createResource = useTrackerStore((state) => state.createResource);
  const updateResource = useTrackerStore((state) => state.updateResource);
  const deleteResource = useTrackerStore((state) => state.deleteResource);

  const [isOpen, setIsOpen] = useState(false);
  const [editingTrack, setEditingTrack] = useState<Track | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deletingTrack, setDeletingTrack] = useState<Track | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    loadResource('tracks')
  }, [loadResource]);

  const openCreateModal = () => {
    setEditingTrack(null);
    setIsOpen(true);
  }

  const openEditModal = (track: Track) => {
    setEditingTrack(track);
    setIsOpen(true);
  }

  const closeModal = () => {
    setIsOpen(false);
    setEditingTrack(null);
  }

  const handleSubmitTrack = async(payload: {
    name: string;
    city: string | null;
    lengthMeters: number | undefined;
  }) => {
    if(editingTrack) {
      await updateResource('tracks', editingTrack.id, payload)
    } else {
      await createResource('tracks', payload);
    }
  }

  const openDeleteModal = (track: Track) => {
    setDeleteError(null);
    setDeletingTrack(track);
  }

  const closeDeleteModal = () => {
    if(isDeleting) return;
    setDeleteError(null);
    setDeletingTrack(null);
  }

  const handleConfirmDelete = async() => {
    if(!deletingTrack) return;
    setIsDeleting(true);
    setDeleteError(null);

    try { 
      await deleteResource('tracks', deletingTrack.id);
      setDeletingTrack(null);
    } catch(err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete track');
    } finally {
      setIsDeleting(false);
    }
  }

  const columns: Column<Track>[] = [
    {
      key: 'id',
      header: 'ID',
      sortable: true,
      render: (row) => <span className="font-mono text-xs text-muted">#{row.id}</span>
    },
    {
      key: 'name',
      header: 'Name',
      sortable: true,
      render: (row) => <span className="font-semibold text-foreground">{row.name}</span>
    },
    {
      key: 'city',
      header: 'City',
      sortable: true,
      render: (row) => <span className="font-medium text-foreground">{row.city ?? 'Not recorded'}</span> 
    },
    {
      key: 'lengthMeters',
      header: 'Length (m)',
      sortable: true,
      render: (row) => <span className="font-mono text-primary">{row.lengthMeters ?? 'Not recorded'}</span>
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      render: (row) => (
        <div className="flex items-center justify-center gap-1">
          <Button
            type="button"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              openEditModal(row);
            }}
          >
            <SquarePen className="h-4 w-4" />
          </Button>

          <Button
            type="button"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              openDeleteModal(row);
            }}
          >
            <Trash2 className="h-4 w-4 hover:text-danger transition-colors" />
          </Button>
        </div>
      )
    }
  ];

  return (
    <div>
      <PageHeader
        tag="02 // Tracks"
        title="Karting tracks"
        subtitle="Browse and manage racing tracks"
        actions={<Button onClick={openCreateModal}>+ Add track</Button>}
      />

      {tracksState.error && (
        <Card title="Server connection error" className="mb-5">
          <p className="font-mono text-sm text-danger">
            {tracksState.error}
          </p>
        </Card>
      )}

      <DataTable
        columns={columns}
        data={tracksState.items}
        rowKey={(row) => row.id}
        sortBy={tracksState.sortBy}
        order={tracksState.order}
        onSort={(key) => toggleResourceSort('tracks', key)}
        onRowClick={(row) => navigate(`/tracks/${row.id}`)}
        isLoading={tracksState.isLoading}
        emptyMessage="No tracks recorded."
      />

      <Pagination
        total={tracksState.total}
        limit={tracksState.limit}
        offset={tracksState.offset}
        onPageChange={(offset) => setResourcePage('tracks', offset)}
        onLimitChange={(limit) => setResourceLimit('tracks', limit)}
      />

      <TrackFormModal
        isOpen={isOpen}
        initialData={editingTrack}
        onClose={closeModal}
        onSubmitPayload={handleSubmitTrack}
      />

      <ConfirmModal
        isOpen={Boolean(deletingTrack)}
        tag={deletingTrack ? `DELETE // TRACK #${deletingTrack.id}` : "DELETE // TRACK"}
        title="Delete track?"
        description={
          deletingTrack 
            ? `Are you sure you want to delete track "${deletingTrack.name}?" This action cannot be undone.`
            : "Are you sure you want to delete this track? This action cannot be undone."
        }
        confirmLabel="Delete track"
        cancelLabel="Cancel"
        isSubmitting={isDeleting}
        error={deleteError}
        onConfirm={handleConfirmDelete}
        onClose={closeDeleteModal}
      />
    </div>
  );
}