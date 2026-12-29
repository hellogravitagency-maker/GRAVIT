import React from 'react';
import { Link } from 'react-router-dom';
import { Award, FileSpreadsheet, LogOut, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Logo } from '../Logo';
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler';
import type { AdminProfile } from '../../lib/certificateTypes';

export type AdminTab = 'generate' | 'certificates' | 'templates' | 'editor';

interface AdminShellProps {
  admin: AdminProfile;
  activeTab: AdminTab;
  onSelectTab: (tab: AdminTab) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const NAV_ITEMS: Array<{ id: AdminTab; label: string; icon: typeof Sparkles }> = [
  { id: 'generate', label: 'Issue', icon: Sparkles },
  { id: 'certificates', label: 'Registry', icon: Award },
  { id: 'templates', label: 'Templates', icon: FileSpreadsheet },
  { id: 'editor', label: 'Editor', icon: SlidersHorizontal },
];

export default function AdminShell({
  admin,
  activeTab,
  onSelectTab,
  onLogout,
  children,
}: AdminShellProps) {
  const isWideEditor = activeTab === 'editor';

  return (
    <div className="min-h-screen bg-background text-primary flex flex-col">
      {/* Clean Sticky Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-border-subtle bg-background/85 backdrop-blur-md">
        <div
          className={`${isWideEditor ? 'max-w-[1640px]' : 'max-w-[1360px]'} mx-auto px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4`}
        >
          {/* Left: Brand */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/"
              className="flex items-center gap-2 text-primary hover:opacity-80 transition-opacity"
            >
              <Logo className="w-5 h-5" />
              <span className="font-semibold tracking-[-0.02em] text-[15px] uppercase">GRAVIT®</span>
            </Link>
            <span className="hidden sm:inline-block h-4 w-px bg-border-subtle" aria-hidden="true" />
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
              <span>Admin</span>
            </span>
          </div>

          {/* Center: 4 Focused Views (Desktop) */}
          <nav
            aria-label="Admin workspace"
            className="hidden md:inline-flex items-center rounded-full bg-surface border border-border-subtle p-1 gap-0.5"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-primary text-background shadow-2xs'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right: Admin Identity + Theme + Sign Out */}
          <div className="flex items-center gap-2.5 shrink-0">
            <span className="hidden sm:inline-block text-xs text-secondary truncate max-w-[160px]">
              {admin.name}
            </span>
            <AnimatedThemeToggler />
            <button
              type="button"
              onClick={onLogout}
              title="Sign out"
              className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-surface hover:bg-surface-hover px-3 py-1.5 text-xs font-medium text-primary transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>

        {/* Mobile Segmented Bar */}
        <div className="md:hidden border-t border-border-subtle px-4 py-2 bg-background">
          <nav
            aria-label="Admin workspace mobile"
            className="grid grid-cols-4 rounded-full bg-surface border border-border-subtle p-1 gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-center gap-1.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-primary text-background'
                      : 'text-secondary hover:text-primary'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1">
        <div
          className={`${isWideEditor ? 'max-w-[1640px]' : 'max-w-[1360px]'} mx-auto px-4 sm:px-6 lg:px-10 py-6 sm:py-8`}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
