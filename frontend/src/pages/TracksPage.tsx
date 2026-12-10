import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { useTrackerStore } from '../store/useTrackerStore';
import type { Track } from '../types/api';
import { DataTable, type Column } from '../components/ui/DataTable';
import { useEffect, useState } from 'react';
import { Pagination } from '../components/ui';
import { TrackFormModal } from '../components/ui/TrackFormModal';
import { SquarePen } from "lucide-react";

export function TracksPage() {
  const navigate = useNavigate();
  const tracksState = useTrackerStore((state) => state.tracks);
  const loadResource = useTrackerStore((state) => state.loadResource);
  const setResourcePage = useTrackerStore((state) => state.setResourcePage);
  const setResourceLimit = useTrackerStore((state) => state.setResourceLimit);
  const toggleResourceSort = useTrackerStore((state) => state.toggleResourceSort);
  const createResource = useTrackerStore((state) => state.createResource);
  const updateResource = useTrackerStore((state) => state.updateResource);

  const [isOpen, setIsOpen] = useState(false);
  const [editingTrack, setEditingTrack] = useState<Track | null>(null);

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
      align: 'right',
      render: (row) => (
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
    </div>
  );
}