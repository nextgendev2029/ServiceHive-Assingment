import React from 'react';
import { CheckCircle, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';
import { useToast, Toast as ToastType } from '../../hooks/useToast';
import { cn } from '../../utils/cn';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-[9999] flex flex-col gap-2 max-w-sm w-full pointer-events-none px-4 sm:px-0">
      {toasts.map((t) => (
        <ToastItem key={t.id} toast={t} onDismiss={removeToast} />
      ))}
    </div>
  );
};

interface ToastItemProps {
  toast: ToastType;
  onDismiss: (id: string) => void;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onDismiss }) => {
  const icons = {
    success: <CheckCircle className="text-emerald-500 dark:text-emerald-400 shrink-0" size={18} />,
    error: <AlertCircle className="text-red-500 dark:text-red-400 shrink-0" size={18} />,
    warning: <AlertTriangle className="text-amber-500 dark:text-amber-400 shrink-0" size={18} />,
    info: <Info className="text-blue-500 dark:text-blue-400 shrink-0" size={18} />,
  };

  const borderStyles = {
    success: 'border-emerald-100 dark:border-emerald-950 bg-white dark:bg-stone-900',
    error: 'border-red-100 dark:border-red-950 bg-white dark:bg-stone-900',
    warning: 'border-amber-100 dark:border-amber-950 bg-white dark:bg-stone-900',
    info: 'border-stone-200 dark:border-stone-850 bg-white dark:bg-stone-900',
  };

  return (
    <div
      className={cn(
        'pointer-events-auto w-full max-w-sm rounded border p-4 shadow-xl flex gap-3 justify-between items-start transition-all duration-300 transform translate-y-0 scale-100 animate-in slide-in-from-bottom-5 fade-in-20 duration-200',
        borderStyles[toast.type]
      )}
    >
      <div className="flex gap-3">
        {icons[toast.type]}
        <div className="flex flex-col gap-0.5">
          <p className="text-xs font-semibold text-stone-900 dark:text-stone-100 leading-normal">
            {toast.message}
          </p>
        </div>
      </div>
      
      <button
        onClick={() => onDismiss(toast.id)}
        className="text-stone-400 hover:text-stone-600 dark:hover:text-stone-200 p-0.5 rounded transition-colors"
      >
        <X size={14} />
      </button>
    </div>
  );
};

export default ToastContainer;
