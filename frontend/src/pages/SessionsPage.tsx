import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { DataTable } from '../components/ui';
import { Pagination } from '../components/ui';
import { useTrackerStore } from '../store/useTrackerStore';
import type { Session } from "../types/api";
import { useEffect } from 'react';
import type { Column } from '../components/ui/DataTable';

const formatLapTime = (ms: number): string => {
  const minutes = Math.floor(ms/ 60000);
  const seconds = ((ms % 60000) / 1000).toFixed(3);
  return minutes > 0 ? `${minutes}:${seconds.padStart(6, '0')}` : `${seconds}s`;
};

export function SessionsPage() {
  const navigate = useNavigate();
  const sessionsState = useTrackerStore((state) => state.sessions);
  const loadResource = useTrackerStore((state) => state.loadResource);
  const setResourcePage = useTrackerStore((state) => state.setResourcePage);
  const setResourceLimit = useTrackerStore((state) => state.setResourceLimit);
  const toggleResourceSort = useTrackerStore((state) => state.toggleResourceSort);

  useEffect(() => {
    loadResource('sessions');
  }, [loadResource]);

  const columns: Column<Session>[] = [
    {
      key: 'id',
      header: 'ID',
      sortable: true,
      render: (row) => <span className="font-mono text-xs text-muted">#{row.id}</span>
    },
    {
      key: 'title',
      header: 'Session',
      sortable: true,
      render: (row) => (
        <span className="font-medium text-foreground">
          {row.title || `Session #${row.id}`}
        </span>
      )
    },
    {
      key: 'bestLapMs',
      header: 'Best lap time',
      sortable: true,
      align: 'right',
      render: (row) => (
        <span className="font-mono font-semibold text-primary">
          {formatLapTime(row.bestLapMs)}
        </span>
      )
    },
    {
      key: 'driverId',
      header: 'Driver',
      sortable: true,
      render: (row) => (
        <span className="font-mono text-xs">
          {row.driver
            ? `${row.driver.nickname}`
            : `Driver #${row.driverId}`}
        </span>
      )
    },
    {
      key: 'trackId',
      header: 'Track',
      sortable: true,
      render: (row) => (
        <span className="font-mono text-xs">
          {row.track ? row.track.name : `Track #${row.trackId}`}
        </span>
      )
    }
  ];

  return (
    <div>
      <PageHeader
        tag="01 // SESSIONS"
        title="Racing sessions"
        subtitle="Browse and manage racing sessions."
        actions={<Button>+ Add session</Button>}
      />

      {sessionsState.error && (
        <Card title="Server connection error" className="mb-5">
          <p className="font-mono text-sm text-danger">
            {sessionsState.error}
          </p>
        </Card>
      )}

      <DataTable
        columns={columns}
        data={sessionsState.items}
        rowKey={(row) => row.id}
        sortBy={sessionsState.sortBy}
        order={sessionsState.order}
        onSort={(columnKey) => toggleResourceSort('sessions', columnKey)}
        onRowClick={(row) => navigate(`/sessions/${row.id}`)}
        isLoading={sessionsState.isLoading}
        emptyMessage="No sessions recorded."
      />

      <Pagination
        total={sessionsState.total}
        limit={sessionsState.limit}
        offset={sessionsState.offset}
        onPageChange={(newOffset) => setResourcePage('sessions', newOffset)}
        onLimitChange={(newLimit) => setResourceLimit('sessions', newLimit)}
      />
    </div>
  );
}