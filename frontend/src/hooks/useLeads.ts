import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { LeadsApi } from '../api/leads.api';
import { useToast } from './useToast';
import { LeadInput } from '../types/lead';

export function useLeads(filters: any = {}) {
  const queryClient = useQueryClient();
  const toast = useToast();

  // 1. Fetch leads query with filters
  const leadsQuery = useQuery({
    queryKey: ['leads', filters],
    queryFn: () => LeadsApi.getLeads(filters),
    placeholderData: (prev) => prev, // Smooth transition, prevents layouts jumping
  });

  // 2. Create lead mutation
  const createMutation = useMutation({
    mutationFn: (data: LeadInput) => LeadsApi.createLead(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      toast.success('Lead created successfully!');
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Failed to create lead.';
      toast.error(msg);
    },
  });

  // 3. Update lead mutation
  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<LeadInput> }) =>
      LeadsApi.updateLead(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      toast.success('Lead updated successfully!');
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Failed to update lead.';
      toast.error(msg);
    },
  });

  // 4. Delete lead mutation
  const deleteMutation = useMutation({
    mutationFn: (id: string) => LeadsApi.deleteLead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      queryClient.invalidateQueries({ queryKey: ['dashboard-stats'] });
      toast.success('Lead deleted successfully!');
    },
    onError: (err: any) => {
      const msg = err.response?.data?.message || 'Failed to delete lead.';
      toast.error(msg);
    },
  });

  return {
    leads: leadsQuery.data?.data?.leads || [],
    pagination: leadsQuery.data?.data?.pagination || {
      page: 1,
      limit: 10,
      total: 0,
      totalPages: 0,
      hasNextPage: false,
      hasPrevPage: false,
    },
    isLoading: leadsQuery.isLoading,
    isError: leadsQuery.isError,
    refetch: leadsQuery.refetch,
    
    createLead: createMutation.mutateAsync,
    isCreating: createMutation.isPending,
    
    updateLead: updateMutation.mutateAsync,
    isUpdating: updateMutation.isPending,
    
    deleteLead: deleteMutation.mutateAsync,
    isDeleting: deleteMutation.isPending,
  };
}
export default useLeads;
