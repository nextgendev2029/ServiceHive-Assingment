import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { Shield, Target } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card';
import { useAuth } from '../hooks/useAuth';

const loginFormSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Please provide a valid email'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormValues = z.infer<typeof loginFormSchema>;

export const LoginPage: React.FC = () => {
  const { login, isLoggingIn } = useAuth();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
  });

  const onSubmit = async (values: LoginFormValues) => {
    await login(values);
  };

  const autofillDemo = (role: 'admin' | 'sales') => {
    if (role === 'admin') {
      setValue('email', 'admin@gigflow.com');
      setValue('password', 'Admin@123456');
    } else {
      setValue('email', 'sales@gigflow.com');
      setValue('password', 'Sales@123456');
    }
  };

  return (
    <div className="min-h-screen w-screen flex flex-col justify-center items-center bg-[#FBFBFA] dark:bg-[#0C0C0C] px-4 transition-colors duration-200">
      {/* Brand Logo header */}
      <div className="flex items-center gap-2 mb-6">
        <div className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 p-2 rounded flex items-center justify-center font-bold text-sm tracking-wide">
          GF
        </div>
        <span className="font-semibold text-lg text-stone-900 dark:text-stone-100 tracking-tight">
          GigFlow
        </span>
      </div>

      {/* Main card */}
      <Card className="w-full max-w-md shadow-premium-md border border-stone-200 dark:border-stone-850 bg-white dark:bg-stone-900 overflow-hidden">
        <CardHeader className="text-center py-6 flex flex-col items-center">
          <CardTitle className="text-base font-bold text-stone-850 dark:text-stone-50">
            Sign in to your account
          </CardTitle>
          <p className="text-xs text-stone-400 dark:text-stone-500 font-medium mt-1">
            Welcome back! Enter your details to view your leads.
          </p>
        </CardHeader>
        
        <CardContent className="px-7 py-6">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            
            {/* Email input */}
            <Input
              label="Email address"
              type="email"
              placeholder="name@domain.com"
              error={errors.email?.message}
              {...register('email')}
            />

            {/* Password input */}
            <Input
              label="Password"
              type="password"
              placeholder="••••••••"
              error={errors.password?.message}
              {...register('password')}
            />

            {/* Submit */}
            <Button
              type="submit"
              className="w-full mt-2 py-2"
              isLoading={isLoggingIn}
            >
              Sign In
            </Button>
          </form>

          {/* Toggle navigation to Register page */}
          <div className="text-center mt-6">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Don't have an account?{' '}
              <Link
                to="/register"
                className="text-stone-850 hover:text-stone-900 dark:text-stone-300 dark:hover:text-stone-100 font-semibold underline underline-offset-4"
              >
                Create one now
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Demo Credentials Box */}
      <div className="w-full max-w-md mt-6 bg-stone-50 dark:bg-stone-950/20 border border-stone-200 dark:border-stone-850 p-4 rounded text-xs">
        <span className="font-bold text-stone-700 dark:text-stone-350 block mb-3">
          💡 Quick Demo Credentials
        </span>
        <div className="grid grid-cols-2 gap-3.5">
          {/* Admin creds */}
          <button
            onClick={() => autofillDemo('admin')}
            className="flex flex-col gap-1 text-left p-2.5 rounded bg-white dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 transition-all outline-none"
          >
            <span className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1">
              <Shield size={12} className="text-red-500" />
              Admin Access
            </span>
            <span className="text-[10px] text-stone-400">Click to autofill Admin</span>
          </button>

          {/* Sales creds */}
          <button
            onClick={() => autofillDemo('sales')}
            className="flex flex-col gap-1 text-left p-2.5 rounded bg-white dark:bg-stone-900 border border-stone-200/60 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600 transition-all outline-none"
          >
            <span className="font-semibold text-stone-800 dark:text-stone-200 flex items-center gap-1">
              <Target size={12} className="text-emerald-500" />
              Sales Access
            </span>
            <span className="text-[10px] text-stone-400">Click to autofill Sales</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
