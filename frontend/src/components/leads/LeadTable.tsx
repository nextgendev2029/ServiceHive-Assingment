import React from 'react';
import { Pencil, Trash2, Eye, Calendar, User as UserIcon, Tag } from 'lucide-react';
import { Lead } from '../../types/lead';
import { LeadStatusBadge } from './LeadStatusBadge';
import { formatDate } from '../../utils/formatDate';
import { useAuthStore } from '../../store/auth.store';
import { ROLES } from '../../constants/roles';

interface LeadTableProps {
  leads: Lead[];
  onView: (lead: Lead) => void;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

export const LeadTable: React.FC<LeadTableProps> = ({
  leads,
  onView,
  onEdit,
  onDelete,
}) => {
  const { user: currentUser } = useAuthStore();
  const isAdmin = currentUser?.role === ROLES.ADMIN;

  return (
    <div className="w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-850 rounded shadow-premium-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          {/* Table Headers */}
          <thead>
            <tr className="bg-stone-50 dark:bg-stone-900/50 border-b border-stone-150 dark:border-stone-850">
              <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Lead
              </th>
              <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Status
              </th>
              <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Source
              </th>
              {isAdmin && (
                <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  Owner
                </th>
              )}
              <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Created
              </th>
              <th className="px-6 py-3.5 text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400 text-right">
                Actions
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-stone-150 dark:divide-stone-850">
            {leads.map((lead) => {
              const owner = lead.owner as any;
              const ownerName = owner && typeof owner === 'object' ? owner.name : 'N/A';
              
              return (
                <tr
                  key={lead._id}
                  className="hover:bg-stone-50/50 dark:hover:bg-stone-900/20 transition-colors duration-150 group"
                >
                  {/* Lead Info */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-stone-850 dark:text-stone-100">
                        {lead.name}
                      </span>
                      <span className="text-[10px] text-stone-400 dark:text-stone-500 font-medium">
                        {lead.email}
                      </span>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <LeadStatusBadge status={lead.status} />
                  </td>

                  {/* Lead Source */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-xs font-medium text-stone-600 dark:text-stone-400 flex items-center gap-1.5">
                      <Tag size={12} className="text-stone-400" />
                      {lead.source}
                    </span>
                  </td>

                  {/* Owner (Admin only) */}
                  {isAdmin && (
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-xs font-medium text-stone-600 dark:text-stone-400 flex items-center gap-1.5">
                        <UserIcon size={12} className="text-stone-400" />
                        {ownerName}
                      </span>
                    </td>
                  )}

                  {/* Created At */}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-xs font-medium text-stone-500 dark:text-stone-500 flex items-center gap-1.5">
                      <Calendar size={12} className="text-stone-400" />
                      {formatDate(lead.createdAt)}
                    </span>
                  </td>

                  {/* Row actions */}
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-1.5 opacity-80 group-hover:opacity-100 transition-opacity">
                      {/* View details */}
                      <button
                        onClick={() => onView(lead)}
                        title="View Details"
                        className="p-1.5 rounded-md border border-stone-200 dark:border-stone-800 text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
                      >
                        <Eye size={13} />
                      </button>

                      {/* Edit lead */}
                      <button
                        onClick={() => onEdit(lead)}
                        title="Edit Lead"
                        className="p-1.5 rounded-md border border-stone-200 dark:border-stone-800 text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
                      >
                        <Pencil size={13} />
                      </button>

                      {/* Delete lead */}
                      <button
                        onClick={() => onDelete(lead)}
                        title="Delete Lead"
                        className="p-1.5 rounded-md border border-red-100 hover:border-red-200 dark:border-stone-800 text-red-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50/50 dark:hover:bg-red-950/20 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadTable;
