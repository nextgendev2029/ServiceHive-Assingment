import { useMutation } from '@tanstack/react-query';
import { useAuthStore } from '../store/auth.store';
import { AuthApi } from '../api/auth.api';
import { useToast } from './useToast';
import { useNavigate } from 'react-router-dom';

export function useAuth() {
  const store = useAuthStore();
  const toast = useToast();
  const navigate = useNavigate();

  // Login Mutation
  const loginMutation = useMutation({
    mutationFn: async (credentials: any) => {
      store.setLoading(true);
      return AuthApi.login(credentials);
    },
    onSuccess: (data) => {
      const { user, token } = data.data;
      store.setAuth(user, token);
      toast.success('Successfully logged in!');
      navigate('/dashboard');
    },
    onError: (err: any) => {
      store.setLoading(false);
      const msg = err.response?.data?.message || 'Login failed. Please check credentials.';
      toast.error(msg);
    },
  });

  // Registration Mutation
  const registerMutation = useMutation({
    mutationFn: async (userData: any) => {
      store.setLoading(true);
      return AuthApi.register(userData);
    },
    onSuccess: (data) => {
      const { user, token } = data.data;
      store.setAuth(user, token);
      toast.success('Registration successful!');
      navigate('/dashboard');
    },
    onError: (err: any) => {
      store.setLoading(false);
      const msg = err.response?.data?.message || 'Registration failed.';
      toast.error(msg);
    },
  });

  // Logout action
  const logout = () => {
    store.clearAuth();
    toast.info('Logged out successfully.');
    navigate('/login');
  };

  return {
    user: store.user,
    token: store.token,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    login: loginMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
    register: registerMutation.mutateAsync,
    isRegistering: registerMutation.isPending,
    logout,
  };
}
export default useAuth;
