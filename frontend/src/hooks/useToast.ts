import { create } from 'zustand';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

interface ToastState {
  toasts: Toast[];
  toast: (message: string, type?: Toast['type']) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
  removeToast: (id: string) => void;
}

export const useToast = create<ToastState>((set, get) => ({
  toasts: [],

  toast: (message, type = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: Toast = { id, message, type };
    
    set((state) => ({ toasts: [...state.toasts, newToast] }));

    // Automatically remove toast after 4000ms
    setTimeout(() => {
      get().removeToast(id);
    }, 4000);
  },

  success: (message) => get().toast(message, 'success'),
  error: (message) => get().toast(message, 'error'),
  warning: (message) => get().toast(message, 'warning'),
  info: (message) => get().toast(message, 'info'),

  removeToast: (id) => {
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    }));
  },
}));
export default useToast;
