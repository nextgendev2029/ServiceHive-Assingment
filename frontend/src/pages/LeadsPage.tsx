import React, { useState } from 'react';
import { Target, Plus, Download } from 'lucide-react';
import { useLeads } from '../hooks/useLeads';
import { useDebounce } from '../hooks/useDebounce';
import { LeadFilters } from '../components/leads/LeadFilters';
import { LeadTable } from '../components/leads/LeadTable';
import { LeadDetailsDrawer } from '../components/leads/LeadDetailsDrawer';
import { Modal } from '../components/ui/Modal';
import { LeadForm } from '../components/leads/LeadForm';
import { ConfirmDialog } from '../components/ui/ConfirmDialog';
import { Pagination } from '../components/ui/Pagination';
import { Spinner } from '../components/ui/Spinner';
import { ErrorState } from '../components/ui/ErrorState';
import { EmptyState } from '../components/ui/EmptyState';
import { Lead, LeadInput } from '../types/lead';
import { LeadsApi } from '../api/leads.api';
import { downloadFile } from '../utils/downloadFile';
import { useToast } from '../hooks/useToast';

export const LeadsPage: React.FC = () => {
  const toast = useToast();

  // Filter States
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [source, setSource] = useState('');
  const [sort, setSort] = useState('latest');
  const [page, setPage] = useState(1);

  // Debounced search term (300ms wait)
  const debouncedSearch = useDebounce(search, 300);

  // Fetch leads based on state parameters
  const filters = {
    page,
    limit: 10,
    search: debouncedSearch,
    status: status || undefined,
    source: source || undefined,
    sort,
  };

  const {
    leads,
    pagination,
    isLoading,
    isError,
    refetch,
    createLead,
    isCreating,
    updateLead,
    isUpdating,
    deleteLead,
    isDeleting,
  } = useLeads(filters);

  // Form Modal States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingLead, setEditingLead] = useState<Lead | null>(null);

  // Details Slide Drawer States
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  // Deletion Confirmation States
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [deletingLead, setDeletingLead] = useState<Lead | null>(null);

  // CSV Export Trigger State
  const [isExporting, setIsExporting] = useState(false);

  // Reset page helper when filters change
  const handleStatusChange = (val: string) => {
    setStatus(val);
    setPage(1);
  };

  const handleSourceChange = (val: string) => {
    setSource(val);
    setPage(1);
  };

  const handleSearchChange = (val: string) => {
    setSearch(val);
    setPage(1);
  };

  const handleSortChange = (val: string) => {
    setSort(val);
    setPage(1);
  };

  const handleClearFilters = () => {
    setSearch('');
    setStatus('');
    setSource('');
    setSort('latest');
    setPage(1);
  };

  // Add / Edit submission handlers
  const handleOpenCreateModal = () => {
    setEditingLead(null);
    setIsFormOpen(true);
  };

  const handleOpenEditModal = (lead: Lead) => {
    setIsDrawerOpen(false); // Close details slider if active
    setEditingLead(lead);
    setIsFormOpen(true);
  };

  const handleFormSubmit = async (data: LeadInput) => {
    try {
      if (editingLead) {
        // Edit Mutation
        await updateLead({ id: editingLead._id, data });
      } else {
        // Create Mutation
        await createLead(data);
      }
      setIsFormOpen(false);
      setEditingLead(null);
    } catch (e) {
      // Handled inside mutation onError hooks
    }
  };

  // Deletion handlers
  const handleOpenDeleteDialog = (lead: Lead) => {
    setIsDrawerOpen(false); // Close details slider if active
    setDeletingLead(lead);
    setIsConfirmOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (!deletingLead) return;
    try {
      await deleteLead(deletingLead._id);
      setIsConfirmOpen(false);
      setDeletingLead(null);
    } catch (e) {
      // Handled inside mutation onError hooks
    }
  };

  // Details drawer handler
  const handleViewDetails = (lead: Lead) => {
    setSelectedLead(lead);
    setIsDrawerOpen(true);
  };

  // CSV Export Request
  const handleExportCSV = async () => {
    setIsExporting(true);
    try {
      const activeFilters = {
        search: debouncedSearch || undefined,
        status: status || undefined,
        source: source || undefined,
        sort,
      };

      const csvData = await LeadsApi.exportLeadsCSV(activeFilters);
      const filename = `leads_export_${new Date().toISOString().split('T')[0]}.csv`;
      
      downloadFile(csvData, filename);
      toast.success('Leads CSV exported successfully!');
    } catch (err) {
      toast.error('Failed to export leads. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col gap-5">
      {/* Header controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-stone-900 dark:text-stone-100 tracking-tight flex items-center gap-2">
            <Target className="text-stone-700 dark:text-stone-200" size={20} />
            Leads Directory
          </h1>
          <p className="text-xs text-stone-400 dark:text-stone-500 font-medium">
            Manage, re-assign, filter, and export prospective client details.
          </p>
        </div>

        {/* Top actions panel */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={handleExportCSV}
            disabled={isExporting || leads.length === 0}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:text-stone-900 dark:text-stone-300 dark:hover:text-stone-100 border border-stone-200 dark:border-stone-800 hover:bg-stone-50 dark:hover:bg-stone-850 disabled:opacity-40 disabled:pointer-events-none rounded transition-all outline-none"
          >
            {isExporting ? <Spinner size="sm" /> : <Download size={14} />}
            Export CSV
          </button>
          
          <button
            onClick={handleOpenCreateModal}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-stone-900 text-stone-50 hover:bg-stone-800 dark:bg-stone-100 dark:text-stone-900 dark:hover:bg-stone-200 rounded transition-all outline-none"
          >
            <Plus size={14} />
            Add Lead
          </button>
        </div>
      </div>

      {/* Stackable Filter component */}
      <LeadFilters
        search={search}
        onSearchChange={handleSearchChange}
        status={status}
        onStatusChange={handleStatusChange}
        source={source}
        onSourceChange={handleSourceChange}
        sort={sort}
        onSortChange={handleSortChange}
        onClear={handleClearFilters}
      />

      {/* Main Table viewport */}
      <div className="relative">
        {isLoading ? (
          <div className="w-full py-16 flex items-center justify-center bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-850 rounded">
            <Spinner size="lg" />
          </div>
        ) : isError ? (
          <ErrorState
            title="Unable to load leads"
            description="A database connection error occurred while querying lead documents. Please check credentials or retry."
            onRetry={refetch}
          />
        ) : leads.length === 0 ? (
          <EmptyState
            title={debouncedSearch || status || source ? 'No results found' : 'Directory is empty'}
            description={
              debouncedSearch || status || source
                ? 'Try broadening your queries or resetting active filters.'
                : 'Get started by creating your very first prospective lead.'
            }
            actionText={debouncedSearch || status || source ? 'Reset Filters' : 'Create Lead'}
            onAction={debouncedSearch || status || source ? handleClearFilters : handleOpenCreateModal}
          />
        ) : (
          <div className="flex flex-col gap-4">
            <LeadTable
              leads={leads}
              onView={handleViewDetails}
              onEdit={handleOpenEditModal}
              onDelete={handleOpenDeleteDialog}
            />

            {/* Pagination widgets */}
            <Pagination
              currentPage={pagination.page}
              totalPages={pagination.totalPages}
              onPageChange={(p: number) => setPage(p)}
              hasNextPage={pagination.hasNextPage}
              hasPrevPage={pagination.hasPrevPage}
            />
          </div>
        )}
      </div>

      {/* Add / Edit Form Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => {
          setIsFormOpen(false);
          setEditingLead(null);
        }}
        title={editingLead ? 'Edit Lead Details' : 'Create New Lead'}
      >
        <LeadForm
          initialData={editingLead}
          onSubmit={handleFormSubmit}
          isLoading={editingLead ? isUpdating : isCreating}
          onCancel={() => {
            setIsFormOpen(false);
            setEditingLead(null);
          }}
        />
      </Modal>

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => {
          setIsConfirmOpen(false);
          setDeletingLead(null);
        }}
        onConfirm={handleConfirmDelete}
        title="Delete Lead"
        message={`Are you sure you want to delete lead "${deletingLead?.name}"? All related data will be permanently purged.`}
        isLoading={isDeleting}
      />

      {/* Details Slide Drawer */}
      <LeadDetailsDrawer
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedLead(null);
        }}
        lead={selectedLead}
        onEdit={handleOpenEditModal}
        onDelete={handleOpenDeleteDialog}
      />
    </div>
  );
};

export default LeadsPage;
