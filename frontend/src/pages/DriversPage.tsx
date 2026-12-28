import { useNavigate } from 'react-router-dom';
import { Card, PageHeader, Button, DataTable, Pagination, DriverFormModal, ConfirmModal } from '../components';
import type { Column, DriverFormPayload } from "../components";
import { useTrackerStore } from '../store/useTrackerStore';
import { useEffect, useState } from 'react';
import type { Driver } from '../types/api';
import { SquarePen, Trash2 } from 'lucide-react';

export function DriversPage() {
  const navigate = useNavigate();
  const driversState = useTrackerStore((state) => state.drivers);
  const loadResource = useTrackerStore((state) => state.loadResource);
  const setResourcePage = useTrackerStore((state) => state.setResourcePage);
  const setResourceLimit = useTrackerStore((state) => state.setResourceLimit);
  const toggleResourceSort = useTrackerStore((state) => state.toggleResourceSort);
  const createResource = useTrackerStore((state) => state.createResource);
  const updateResource = useTrackerStore((state) => state.updateResource);
  const deleteResource = useTrackerStore((state) => state.deleteResource);

  const [isOpen, setIsOpen] = useState(false);
  const [editingDriver, setEditingDriver] = useState<Driver | null>(null);
  const [deletingDriver, setDeletingDriver] = useState<Driver | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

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

  const openDeleteModal = (driver: Driver) => {
    setDeleteError(null);
    setDeletingDriver(driver);
  }

  const closeDeleteModal = () => {
    if(!deletingDriver) return;
    setDeletingDriver(null);
    setDeleteError(null);
  }

  const handleConfirmDelete = async() => {
    if(!deletingDriver) return;
    setDeleteError(null);
    setIsDeleting(true);

    try {
      deleteResource('drivers', deletingDriver.id);
      setDeletingDriver(null);
    } catch(err) {
      setDeleteError(err instanceof Error ? err.message : 'Failed to delete driver');
    } finally {
      setIsDeleting(false);
    }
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

      <ConfirmModal
        isOpen={Boolean(deletingDriver)}
        tag={deletingDriver ? `DELETE // DRIVER #${deletingDriver.id}` : `DELETE // DRIVER`}
        title="Delete driver?"
        description={
          deletingDriver
            ? `Are you sure you you want to delete driver "${deletingDriver.nickname}"? This action cannot be undone.`
            : "Are you sure you want to delete this driver? This action cannot be undone."
          }
        confirmLabel='Delete driver'
        cancelLabel='Cancel'
        isSubmitting={isDeleting}
        error={deleteError}
        onConfirm={handleConfirmDelete}
        onClose={closeDeleteModal}
      />
    </div>
  );
}