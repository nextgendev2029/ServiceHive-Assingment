import React from 'react';
import { Search, RotateCcw } from 'lucide-react';
import { Select } from '../ui/Select';
import { LEAD_STATUS_LIST, LEAD_SOURCE_LIST } from '../../constants/lead';

interface LeadFiltersProps {
  search: string;
  onSearchChange: (val: string) => void;
  status: string;
  onStatusChange: (val: string) => void;
  source: string;
  onSourceChange: (val: string) => void;
  sort: string;
  onSortChange: (val: string) => void;
  onClear: () => void;
}

export const LeadFilters: React.FC<LeadFiltersProps> = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  source,
  onSourceChange,
  sort,
  onSortChange,
  onClear,
}) => {
  const statusOptions = [
    { value: '', label: 'All Statuses' },
    ...LEAD_STATUS_LIST.map((s) => ({ value: s, label: s })),
  ];

  const sourceOptions = [
    { value: '', label: 'All Sources' },
    ...LEAD_SOURCE_LIST.map((s) => ({ value: s, label: s })),
  ];

  const sortOptions = [
    { value: 'latest', label: 'Latest First' },
    { value: 'oldest', label: 'Oldest First' },
  ];

  const hasActiveFilters = search || status || source || sort !== 'latest';

  return (
    <div className="flex flex-col gap-3.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-850 p-4 rounded shadow-premium-sm">
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        {/* Search bar */}
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 dark:text-stone-500"
          />
          <input
            type="text"
            placeholder="Search leads by name or email..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs bg-stone-50/50 dark:bg-stone-950/20 border border-stone-200 dark:border-stone-800 text-stone-900 dark:text-stone-100 rounded focus:border-stone-400 focus:bg-white dark:focus:border-stone-600 transition-all outline-none"
          />
        </div>

        {/* Dropdowns */}
        <div className="grid grid-cols-2 sm:flex gap-2 items-center">
          <Select
            value={status}
            onChange={(e) => onStatusChange(e.target.value)}
            options={statusOptions}
            className="py-1.5 px-2.5 text-xs h-9 min-w-[120px]"
          />

          <Select
            value={source}
            onChange={(e) => onSourceChange(e.target.value)}
            options={sourceOptions}
            className="py-1.5 px-2.5 text-xs h-9 min-w-[120px]"
          />

          <Select
            value={sort}
            onChange={(e) => onSortChange(e.target.value)}
            options={sortOptions}
            className="py-1.5 px-2.5 text-xs h-9 min-w-[120px]"
          />

          {hasActiveFilters && (
            <button
              onClick={onClear}
              className="col-span-2 sm:col-span-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-500 dark:text-stone-400 hover:text-stone-800 dark:hover:text-stone-200 border border-dashed border-stone-200 dark:border-stone-800 hover:border-stone-300 rounded transition-all h-9"
            >
              <RotateCcw size={12} />
              Reset
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadFilters;
