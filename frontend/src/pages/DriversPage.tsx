import { useNavigate } from 'react-router-dom';
import { Card } from '../components/ui/Card';
import { PageHeader } from '../components/ui/PageHeader';
import { Button } from '../components/ui/Button';
import { useTrackerStore } from '../store/useTrackerStore';
import { useEffect, useState } from 'react';
import type { Driver } from '../types/api';
import { DataTable, type Column } from '../components/ui/DataTable';
import { DriverFormModal, Pagination, type DriverFormPayload } from '../components/ui';
import { SquarePen } from 'lucide-react';

export function DriversPage() {
  const navigate = useNavigate();
  const driversState = useTrackerStore((state) => state.drivers);
  const loadResource = useTrackerStore((state) => state.loadResource);
  const setResourcePage = useTrackerStore((state) => state.setResourcePage);
  const setResourceLimit = useTrackerStore((state) => state.setResourceLimit);
  const toggleResourceSort = useTrackerStore((state) => state.toggleResourceSort);
  const createResource = useTrackerStore((state) => state.createResource);
  const updateResource = useTrackerStore((state) => state.updateResource);

  const [isOpen, setIsOpen] = useState(false);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);

  useEffect(() => {
      loadResource('drivers');
  }, [loadResource]);

  const openCreateModal = () => {
    setEditingDriver(null);
    setIsOpen(true);
  }

  const openEditModal = (driver: Driver) => {
    setEditingDriver(driver);
    setIsOpen(true);
  }

  const closeModal = () => {
    setEditingDriver(null);
    setIsOpen(false);
  }

  const handleSubmitDriver = async (payload: DriverFormPayload) => {
    if(editingDriver)
      await updateResource('drivers', editingDriver.id, payload);
    else
      await createResource('drivers', payload);
  }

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
    },
    {
      key: 'actions',
      header: 'Actions',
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
        tag="03 // Drivers"
        title="Drivers management"
        subtitle="Browse and manage drivers"
        actions={<Button onClick={openCreateModal}>+ Add driver</Button>}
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

      <DriverFormModal
        isOpen={isOpen}
        initialData={editingDriver}
        onClose={closeModal}
        onSubmitPayload={handleSubmitDriver}
      />
    </div>
  );
}