import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Button } from './Button';

interface ErrorStateProps {
  title?: string;
  description?: string;
  retryText?: string;
  onRetry?: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Failed to load data',
  description = 'An error occurred while communicating with the server. Please try again.',
  retryText = 'Retry',
  onRetry,
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center py-10 px-4 border border-red-100 dark:border-red-950/30 rounded bg-red-50/10 dark:bg-red-950/5 transition-all">
      <div className="text-red-500 dark:text-red-400 mb-3 flex items-center justify-center p-3 bg-red-50 dark:bg-red-950/20 rounded-full">
        <AlertCircle size={28} />
      </div>
      <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100 mb-1">
        {title}
      </h3>
      <p className="text-xs text-stone-500 dark:text-stone-400 max-w-xs mb-4 leading-normal">
        {description}
      </p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="border-red-200 text-red-700 hover:bg-red-50 dark:border-red-900/30 dark:text-red-400 dark:hover:bg-red-950/20">
          {retryText}
        </Button>
      )}
    </div>
  );
};

export default ErrorState;
