import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { useTrackerStore } from '../store/useTrackerStore';
import { useEffect } from 'react';
import type { Driver } from '../types/api';
import { DataTable, type Column } from '../components/ui/DataTable';
import { Pagination } from '../components/ui';

export function DriversPage() {
  const navigate = useNavigate();
  const driversState = useTrackerStore((state) => state.drivers);
  const loadResource = useTrackerStore((state) => state.loadResource);
  const setResourcePage = useTrackerStore((state) => state.setResourcePage);
  const setResourceLimit = useTrackerStore((state) => state.setResourceLimit);
  const toggleResourceSort = useTrackerStore((state) => state.toggleResourceSort);

  useEffect(() => {
      loadResource('drivers');
  }, [loadResource]);

  const columns: Column<Driver>[] = [
    {
      key: 'id',
      header: 'ID',
      sortable: true,
      render: (row) => <span className="font-mono text-xs">#{row.id}</span>
    },
    {
      key: 'nickname',
      header: 'Nickname',
      sortable: true,
      render: (row) => <span className="text-foreground font-semibold">{row.nickname}</span>
    },
    {
      key: 'email',
      header: 'Email',
      sortable: true,
      render: (row) => <span className="text-foreground font-medium">{row.email}</span>
    },
    {
      key: 'phoneEncrypted',
      header: 'Phone number',
      render: (row) => <span className="text-foreground-secondary font-semibold">{row.phoneEncrypted}</span>
    }
  ];

  return (
    <div>
      <PageHeader
        tag="03 // Drivers"
        title="Drivers management"
        subtitle="Browse and manage drivers"
        actions={<Button>+ Add driver</Button>}
      />

      {driversState.error && (
        <Card title="Server connection error" className="mb-5">
          <p className="font-mono text-sm text-danger">
            {driversState.error}
          </p>
        </Card>
      )}

      <DataTable
        columns={columns}
        data={driversState.items}
        rowKey={(row) => row.id}
        sortBy={driversState.sortBy}
        order={driversState.order}
        onSort={(key) => toggleResourceSort('drivers', key)}
        onRowClick={(row) => navigate(`/drivers/${row.id}`)}
        isLoading={driversState.isLoading}
        emptyMessage='No drivers recorded.'
      />

      <Pagination
        total={driversState.total}
        limit={driversState.limit}
        offset={driversState.offset}
        onPageChange={(offset) => setResourcePage('drivers', offset)}
        onLimitChange={(limit) => setResourceLimit('drivers', limit)}
      />
    </div>
  );
}