import React from 'react';
import { Link } from 'react-router-dom';
import { Inbox, Plus } from 'lucide-react';

const EmptyState = ({
  title = 'No maintenance issues found',
  description = 'Get started by reporting a new maintenance request or clearing your active search filters.',
  actionLabel = 'Create Issue',
  actionTo = '/issues/new',
  onReset,
}) => {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-50 text-indigo-600">
        <Inbox className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-slate-500">{description}</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {onReset && (
          <button type="button" onClick={onReset} className="btn-secondary">
            Clear Filters
          </button>
        )}
        {actionTo && (
          <Link to={actionTo} className="btn-primary">
            <Plus className="h-4 w-4" />
            <span>{actionLabel}</span>
          </Link>
        )}
      </div>
    </div>
  );
};

export default EmptyState;