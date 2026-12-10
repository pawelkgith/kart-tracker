import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { useTrackerStore } from '../store/useTrackerStore';
import type { Track } from '../types/api';
import { DataTable, type Column } from '../components/ui/DataTable';
import { useEffect } from 'react';
import { Pagination } from '../components/ui';

export function TracksPage() {
  const navigate = useNavigate();
  const tracksState = useTrackerStore((state) => state.tracks);
  const loadResource = useTrackerStore((state) => state.loadResource);
  const setResourcePage = useTrackerStore((state) => state.setResourcePage);
  const setResourceLimit = useTrackerStore((state) => state.setResourceLimit);
  const toggleResourceSort = useTrackerStore((state) => state.toggleResourceSort);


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
      key: 'location',
      header: 'Location',
      sortable: true,
      render: (row) => <span className="font-medium text-foreground">{row.location ?? 'Not recorded'}</span> 
    }
  ];

  useEffect(() => {
    loadResource('tracks')
  }, [loadResource]);

  return (
    <div>
      <PageHeader
        tag="02 // Tracks"
        title="Karting tracks"
        subtitle="Browse and manage racing tracks"
        actions={<Button>+ Add track</Button>}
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
    </div>
  );
}