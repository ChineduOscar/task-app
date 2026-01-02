'use client';

import { Eye, EyeOff, ChevronLeft, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';
import { API_BASE_URL, DEFAULT_HEADERS } from '../config/api';
import logo from '@/app/assest/logo.png';
import Image from 'next/image';

type ApiErrorResponse = {
  message?: string;
  errors?: Record<string, string[]>;
};

export default function SignupPage() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: 'POST',
        headers: DEFAULT_HEADERS,
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response?.ok) {
        Cookies.set('token', result.data.token, { expires: 7, secure: true });

        const userData = JSON.stringify(result.data.user);
        Cookies.set('user_details', userData, { expires: 7, secure: true });

        toast.success('Account created successfully');
        router.push('/home');
      } else {
        const apiError = result as ApiErrorResponse;

        const errorMessage = apiError.errors
          ? Object.values(apiError.errors)[0][0]
          : apiError.message || 'Validation failed';

        toast.error(errorMessage);
      }
    } catch (err) {
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className='min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center px-6'>
      <Link
        href='/'
        className='absolute top-8 left-8 flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm'
      >
        <ChevronLeft size={16} /> Back to Home
      </Link>

      <div className='w-full max-w-100 flex flex-col items-center'>
        <div className='w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center mb-8 shadow-2xl overflow-hidden'>
          <Image
            src={logo}
            alt='App logo'
            width={30}
            height={30}
            className='object-contain'
          />
        </div>

        <h1 className='text-2xl font-semibold tracking-tight mb-2'>
          Create your account
        </h1>
        <p className='text-zinc-500 text-sm mb-8'>
          Already have an account?{' '}
          <Link
            href='/login'
            className='text-white hover:underline underline-offset-4 font-medium'
          >
            Log in
          </Link>
        </p>

        <form className='w-full space-y-5' onSubmit={handleSubmit}>
          {/* Name Field */}
          <div className='space-y-2'>
            <label
              className='text-xs font-medium text-zinc-400 ml-1'
              htmlFor='name'
            >
              Full Name
            </label>
            <input
              id='name'
              type='text'
              required
              value={formData.name}
              onChange={handleChange}
              readOnly
              onFocus={(e) => e.target.removeAttribute('readonly')}
              placeholder='John Doe'
              className='w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/20 focus:bg-zinc-900 transition-all placeholder:text-zinc-700'
            />
          </div>

          {/* Email Field */}
          <div className='space-y-2'>
            <label
              className='text-xs font-medium text-zinc-400 ml-1'
              htmlFor='email'
            >
              Email
            </label>
            <input
              id='email'
              type='email'
              required
              value={formData.email}
              onChange={handleChange}
              readOnly
              onFocus={(e) => e.target.removeAttribute('readonly')}
              placeholder='john.doe@example.com'
              className='w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/20 focus:bg-zinc-900 transition-all placeholder:text-zinc-700'
            />
          </div>

          {/* Password Field */}
          <div className='space-y-2'>
            <label
              className='text-xs font-medium text-zinc-400 ml-1'
              htmlFor='password'
            >
              Password
            </label>
            <div className='relative'>
              <input
                id='password'
                type={showPassword ? 'text' : 'password'}
                required
                value={formData.password}
                onChange={handleChange}
                placeholder='••••••••••••'
                readOnly
                onFocus={(e) => e.target.removeAttribute('readonly')}
                className='w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-white/20 focus:bg-zinc-900 transition-all placeholder:text-zinc-700'
              />
              <button
                type='button'
                onClick={() => setShowPassword(!showPassword)}
                className='absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400 cursor-pointer'
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type='submit'
            disabled={isLoading}
            className='group w-full bg-white text-black py-3 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-all active:scale-[0.98] mt-4 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer'
          >
            {isLoading ? (
              <Loader2 size={16} className='animate-spin' />
            ) : (
              'Create Account'
            )}
            {!isLoading && (
              <ArrowRight
                size={16}
                className='group-hover:translate-x-0.5 transition-transform'
              />
            )}
          </button>
        </form>

        <footer className='mt-10 text-center'>
          <p className='text-[11px] text-zinc-600 leading-relaxed max-w-[320px]'>
            By creating an account, you agree to our{' '}
            <a href='#' className='underline underline-offset-2'>
              Terms
            </a>{' '}
            and{' '}
            <a href='#' className='underline underline-offset-2'>
              Privacy Policy
            </a>
            .
          </p>
        </footer>
      </div>
    </div>
  );
}
