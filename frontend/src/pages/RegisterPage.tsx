import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Card, CardHeader, CardContent, CardTitle } from '../components/ui/Card';
import { useAuth } from '../hooks/useAuth';

const registerFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().min(1, 'Email is required').email('Please provide a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterFormValues = z.infer<typeof registerFormSchema>;

export const RegisterPage: React.FC = () => {
  const { register: registerUser, isRegistering } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
  });

  const onSubmit = async (values: RegisterFormValues) => {
    await registerUser(values);
  };

  return (
    <div className="min-h-screen w-screen flex flex-col justify-center items-center bg-[#FBFBFA] dark:bg-[#0C0C0C] px-4 transition-colors duration-200">
      {/* Brand Header */}
      <div className="flex items-center gap-2 mb-6">
        <div className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 p-2 rounded flex items-center justify-center font-bold text-sm tracking-wide">
          GF
        </div>
        <span className="font-semibold text-lg text-stone-900 dark:text-stone-100 tracking-tight">
          GigFlow
        </span>
      </div>

      {/* Card container */}
      <Card className="w-full max-w-md shadow-premium-md border border-stone-200 dark:border-stone-850 bg-white dark:bg-stone-900 overflow-hidden">
        <CardHeader className="text-center py-6 flex flex-col items-center">
          <CardTitle className="text-base font-bold text-stone-850 dark:text-stone-50">
            Create an Account
          </CardTitle>
          <p className="text-xs text-stone-400 dark:text-stone-500 font-medium mt-1">
            Get started as a Sales Representative in seconds.
          </p>
        </CardHeader>
        
        <CardContent className="px-7 py-6">
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            
            {/* Name Input */}
            <Input
              label="Full Name"
              type="text"
              placeholder="Sarah Jenkins"
              error={errors.name?.message}
              {...register('name')}
            />

            {/* Email Input */}
            <Input
              label="Email address"
              type="email"
              placeholder="sarah@gigflow.com"
              error={errors.email?.message}
              {...register('email')}
            />

            {/* Password Input */}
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
              isLoading={isRegistering}
            >
              Sign Up
            </Button>
          </form>

          {/* Toggle link to Login page */}
          <div className="text-center mt-6">
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Already have an account?{' '}
              <Link
                to="/login"
                className="text-stone-850 hover:text-stone-900 dark:text-stone-300 dark:hover:text-stone-100 font-semibold underline underline-offset-4"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterPage;
