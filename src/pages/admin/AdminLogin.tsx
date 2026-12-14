import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Lock } from 'lucide-react';
import SEO from '../../components/SEO';
import { Logo } from '../../components/Logo';
import { AnimatedThemeToggler } from '../../components/ui/animated-theme-toggler';
import { adminApi } from '../../lib/adminApi';
import type { AdminProfile } from '../../lib/certificateTypes';

interface AdminLoginProps {
  needsSetup: boolean;
  onAuthenticated: (admin: AdminProfile) => void;
}

export default function AdminLogin({ needsSetup, onAuthenticated }: AdminLoginProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (needsSetup && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const res = needsSetup
        ? await adminApi.setupAdmin({ name, email, password })
        : await adminApi.login({ email, password });
      onAuthenticated(res.admin);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  const inputCls =
    'w-full bg-background border border-border rounded-xl px-4 py-2.5 text-sm text-primary placeholder:text-muted/60 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:border-transparent';

  return (
    <div className="min-h-screen bg-background text-primary flex flex-col justify-between px-4 sm:px-6 py-6">
      <SEO
        title={needsSetup ? 'Setup Admin | GRAVIT' : 'Admin Sign In | GRAVIT'}
        description="GRAVIT certificate administration."
        path="/admin"
        noindex
      />

      <header className="max-w-5xl w-full mx-auto flex items-center justify-between">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
        >
          <Logo className="w-5 h-5" />
          <span className="font-semibold tracking-[-0.02em] text-[15px] uppercase">GRAVIT®</span>
        </Link>
        <AnimatedThemeToggler />
      </header>

      <div className="w-full max-w-sm mx-auto my-auto py-10">
        <div className="mb-6 text-center">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-primary">
            {needsSetup ? 'Create Admin Account' : 'Admin Sign In'}
          </h1>
        </div>

        <div className="rounded-[24px] bg-surface border border-border-subtle p-6">
          {error && (
            <div
              role="alert"
              className="mb-4 rounded-xl bg-red-500/10 border border-red-500/25 px-3.5 py-2.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {needsSetup && (
              <div>
                <label htmlFor="admin-name" className="block text-xs font-medium text-secondary mb-1">
                  Name
                </label>
                <input
                  id="admin-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="GRAVIT Admin"
                  className={inputCls}
                />
              </div>
            )}

            <div>
              <label htmlFor="admin-email" className="block text-xs font-medium text-secondary mb-1">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@gravit.agency"
                className={inputCls}
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-medium text-secondary mb-1"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                minLength={needsSetup ? 8 : 6}
                autoComplete={needsSetup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={needsSetup ? 'Min. 8 characters' : 'Password'}
                className={inputCls}
              />
            </div>

            {needsSetup && (
              <div>
                <label
                  htmlFor="admin-confirm-password"
                  className="block text-xs font-medium text-secondary mb-1"
                >
                  Confirm Password
                </label>
                <input
                  id="admin-confirm-password"
                  type="password"
                  required
                  minLength={8}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className={inputCls}
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-pill-primary w-full mt-2 !min-h-[42px] !text-sm font-medium disabled:opacity-50 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{loading ? 'Signing in…' : needsSetup ? 'Create & Enter' : 'Sign In'}</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </form>
        </div>
      </div>

      <div className="h-6" />
    </div>
  );
}
