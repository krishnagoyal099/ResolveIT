import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Plus, Sparkles } from 'lucide-react';

const getPageTitle = (pathname) => {
  if (pathname === '/') return 'Operations Dashboard';
  if (pathname === '/issues') return 'Maintenance Issues';
  if (pathname === '/issues/new') return 'Report New Issue';
  if (pathname.endsWith('/edit')) return 'Edit Maintenance Issue';
  if (pathname.startsWith('/issues/')) return 'Issue Details';
  if (pathname === '/about') return 'System Architecture & About';
  return 'ResolveIt';
};

const Header = ({ onOpenSidebar }) => {
  const location = useLocation();
  const pageTitle = getPageTitle(location.pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenSidebar}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          aria-label="Open navigation menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <h1 className="text-base font-semibold text-slate-900 sm:text-lg">
            {pageTitle}
          </h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50/70 px-3 py-1 text-xs font-medium text-indigo-700 md:inline-flex">
          <Sparkles className="h-3.5 w-3.5" />
          Live MongoDB Sync
        </span>

        {location.pathname !== '/issues/new' && (
          <Link to="/issues/new" className="btn-primary py-2 text-xs sm:text-sm">
            <Plus className="h-4 w-4" />
            <span>Report Issue</span>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;