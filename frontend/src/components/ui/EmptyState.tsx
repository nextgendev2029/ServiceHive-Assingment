import React from 'react';
import { Inbox } from 'lucide-react';
import { Button } from './Button';

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No records found',
  description = 'There are no items matching the requested criteria.',
  actionText,
  onAction,
  icon,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-4 border border-dashed border-stone-200 dark:border-stone-800 rounded bg-stone-50/20 dark:bg-stone-900/5 transition-all">
      <div className="text-stone-400 dark:text-stone-600 mb-3 flex items-center justify-center p-3 bg-stone-50 dark:bg-stone-900 rounded-full">
        {icon || <Inbox size={32} />}
      </div>
      <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100 mb-1">
        {title}
      </h3>
      <p className="text-xs text-stone-500 dark:text-stone-400 max-w-xs mb-5 leading-normal">
        {description}
      </p>
      {actionText && onAction && (
        <Button variant="secondary" size="sm" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;
