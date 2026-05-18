import React, { useEffect } from 'react';
import { X, Mail, Tag, User as UserIcon, Shield, Pencil, Trash2 } from 'lucide-react';
import { Lead } from '../../types/lead';
import { LeadStatusBadge } from './LeadStatusBadge';
import { formatDate } from '../../utils/formatDate';
import { Button } from '../ui/Button';

interface LeadDetailsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  lead: Lead | null;
  onEdit: (lead: Lead) => void;
  onDelete: (lead: Lead) => void;
}

export const LeadDetailsDrawer: React.FC<LeadDetailsDrawerProps> = ({
  isOpen,
  onClose,
  lead,
  onEdit,
  onDelete,
}) => {
  // Prevent page scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Handle escape press to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || !lead) return null;

  const owner = lead.owner as any;
  const ownerName = owner && typeof owner === 'object' ? owner.name : 'N/A';
  const ownerEmail = owner && typeof owner === 'object' ? owner.email : 'N/A';
  const ownerRole = owner && typeof owner === 'object' ? owner.role : '';

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Background Mask */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-stone-950/60 backdrop-blur-[1px] transition-opacity duration-200"
      />

      {/* Drawer Body Panel */}
      <aside className="relative w-full max-w-md bg-white dark:bg-stone-900 border-l border-stone-200 dark:border-stone-850 h-full flex flex-col justify-between z-10 shadow-2xl animate-in slide-in-from-right duration-250">
        
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-150 dark:border-stone-850 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
            Lead Details
          </h2>
          <button
            onClick={onClose}
            className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 p-1 rounded-md hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {/* Main Title NameCard */}
          <div className="flex flex-col gap-1 bg-stone-50/50 dark:bg-stone-950/20 p-4 border border-stone-150 dark:border-stone-850 rounded">
            <h1 className="text-base font-bold text-stone-900 dark:text-stone-100 tracking-tight">
              {lead.name}
            </h1>
            <span className="text-xs text-stone-500 dark:text-stone-400 font-medium flex items-center gap-1.5 mt-0.5">
              <Mail size={12} className="text-stone-400" />
              {lead.email}
            </span>
          </div>

          {/* Metadata Grid */}
          <div className="flex flex-col gap-4">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
              Information
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {/* Status */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-semibold text-stone-500 dark:text-stone-500">
                  Status
                </span>
                <div>
                  <LeadStatusBadge status={lead.status} />
                </div>
              </div>

              {/* Source */}
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] font-semibold text-stone-500 dark:text-stone-500 font-sans">
                  Source
                </span>
                <span className="text-xs font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1.5">
                  <Tag size={12} className="text-stone-400" />
                  {lead.source}
                </span>
              </div>
            </div>
          </div>

          {/* Owner details */}
          <div className="flex flex-col gap-4 border-t border-stone-150 dark:border-stone-850 pt-5">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-stone-400 dark:text-stone-500">
              Account Executive / Owner
            </h3>
            
            <div className="flex flex-col gap-2.5 bg-stone-50/50 dark:bg-stone-950/20 p-4 border border-stone-150 dark:border-stone-850 rounded">
              <div className="flex items-center gap-2">
                <UserIcon size={14} className="text-stone-400" />
                <span className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                  {ownerName}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-stone-400" />
                <span className="text-xs text-stone-500 dark:text-stone-450">
                  {ownerEmail}
                </span>
              </div>
              {ownerRole && (
                <div className="flex items-center gap-2">
                  <Shield size={14} className="text-stone-400" />
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-stone-400">
                    {ownerRole}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Timestamps */}
          <div className="flex flex-col gap-3.5 border-t border-stone-150 dark:border-stone-850 pt-5 text-xs text-stone-500 dark:text-stone-450">
            <div className="flex justify-between items-center">
              <span>Date Created</span>
              <span className="font-medium text-stone-800 dark:text-stone-300">
                {formatDate(lead.createdAt, true)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span>Last Modified</span>
              <span className="font-medium text-stone-800 dark:text-stone-300">
                {formatDate(lead.updatedAt, true)}
              </span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-5 border-t border-stone-150 dark:border-stone-850 flex items-center justify-end gap-2 bg-stone-50/50 dark:bg-stone-950/20">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onEdit(lead)}
            className="flex items-center gap-1.5"
          >
            <Pencil size={12} />
            Edit
          </Button>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(lead)}
            className="flex items-center gap-1.5"
          >
            <Trash2 size={12} />
            Delete
          </Button>
        </div>
      </aside>
    </div>
  );
};

export default LeadDetailsDrawer;
