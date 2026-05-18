import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useQuery } from '@tanstack/react-query';
import { Input } from '../ui/Input';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import { LEAD_STATUS_LIST, LEAD_SOURCE_LIST, LEAD_STATUS, LEAD_SOURCE } from '../../constants/lead';
import { ROLES } from '../../constants/roles';
import { useAuthStore } from '../../store/auth.store';
import { UsersApi } from '../../api/users.api';
import { Lead, LeadInput } from '../../types/lead';

const leadFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please provide a valid email'),
  status: z.enum(LEAD_STATUS_LIST as [string, ...string[]]),
  source: z.enum(LEAD_SOURCE_LIST as [string, ...string[]]),
  owner: z.string().optional(),
});

type LeadFormValues = z.infer<typeof leadFormSchema>;

interface LeadFormProps {
  initialData?: Lead | null;
  onSubmit: (data: LeadInput) => void;
  isLoading: boolean;
  onCancel: () => void;
}

export const LeadForm: React.FC<LeadFormProps> = ({
  initialData,
  onSubmit,
  isLoading,
  onCancel,
}) => {
  const { user: currentUser } = useAuthStore();
  const isAdmin = currentUser?.role === ROLES.ADMIN;

  // Retrieve user directories if admin is active
  const { data: usersData } = useQuery({
    queryKey: ['users'],
    queryFn: UsersApi.getUsers,
    enabled: isAdmin, // Only load if admin is active
  });

  const usersList = usersData?.data || [];
  const ownerOptions = usersList.map((u) => ({
    value: u._id,
    label: `${u.name} (${u.role === ROLES.ADMIN ? 'Admin' : 'Sales'})`,
  }));

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: initialData?.name || '',
      email: initialData?.email || '',
      status: initialData?.status || LEAD_STATUS.NEW,
      source: initialData?.source || LEAD_SOURCE.WEBSITE,
      owner: typeof initialData?.owner === 'object' ? initialData?.owner._id : initialData?.owner || '',
    },
  });

  const handleFormSubmit = (values: LeadFormValues) => {
    // Construct LeadInput matching Zod specifications
    const payload: LeadInput = {
      name: values.name,
      email: values.email,
      status: values.status as any,
      source: values.source as any,
    };

    if (isAdmin && values.owner) {
      payload.owner = values.owner;
    }

    onSubmit(payload);
  };

  const statusOptions = LEAD_STATUS_LIST.map((s) => ({ value: s, label: s }));
  const sourceOptions = LEAD_SOURCE_LIST.map((s) => ({ value: s, label: s }));

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="flex flex-col gap-4">
      {/* Lead Name */}
      <Input
        label="Name"
        placeholder="Enter lead full name"
        error={errors.name?.message}
        {...register('name')}
      />

      {/* Lead Email */}
      <Input
        label="Email"
        type="email"
        placeholder="Enter lead email address"
        error={errors.email?.message}
        {...register('email')}
      />

      <div className="grid grid-cols-2 gap-4">
        {/* Lead Status */}
        <Select
          label="Status"
          options={statusOptions}
          error={errors.status?.message}
          {...register('status')}
        />

        {/* Marketing Source */}
        <Select
          label="Marketing Source"
          options={sourceOptions}
          error={errors.source?.message}
          {...register('source')}
        />
      </div>

      {/* Admin Owner Reassignment Selector */}
      {isAdmin && ownerOptions.length > 0 && (
        <Select
          label="Lead Owner (Admin only)"
          placeholder="Assign an owner..."
          options={ownerOptions}
          error={errors.owner?.message}
          {...register('owner')}
        />
      )}

      {/* Form Action Controls */}
      <div className="flex items-center justify-end gap-2 border-t border-stone-100 dark:border-stone-800 pt-4 mt-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancel
        </Button>
        <Button type="submit" size="sm" isLoading={isLoading}>
          {initialData ? 'Save Changes' : 'Create Lead'}
        </Button>
      </div>
    </form>
  );
};

export default LeadForm;
