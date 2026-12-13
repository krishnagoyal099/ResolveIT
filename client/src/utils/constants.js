export const APP_NAME = 'ResolveIt';
export const APP_TAGLINE = 'Report it. Track it. Resolve it.';

export const ISSUE_STATUSES = ['Pending', 'In Progress', 'Resolved'];

export const ISSUE_PRIORITIES = ['Low', 'Medium', 'High'];

export const ISSUE_CATEGORIES = [
  'Electrical',
  'Plumbing',
  'Internet',
  'Furniture',
  'Cleaning',
  'Other',
];

export const SORT_OPTIONS = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Oldest First', value: 'oldest' },
];

export const STATUS_STYLES = {
  Pending: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    border: 'border-amber-200',
    dot: 'bg-amber-500',
    bar: 'bg-amber-500',
  },
  'In Progress': {
    bg: 'bg-indigo-50',
    text: 'text-indigo-700',
    border: 'border-indigo-200',
    dot: 'bg-indigo-600',
    bar: 'bg-indigo-600',
  },
  Resolved: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    border: 'border-emerald-200',
    dot: 'bg-emerald-500',
    bar: 'bg-emerald-500',
  },
};

export const PRIORITY_STYLES = {
  Low: {
    bg: 'bg-slate-100',
    text: 'text-slate-700',
    border: 'border-slate-200',
    bar: 'bg-slate-500',
  },
  Medium: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    border: 'border-blue-200',
    bar: 'bg-blue-500',
  },
  High: {
    bg: 'bg-rose-50',
    text: 'text-rose-700',
    border: 'border-rose-200',
    bar: 'bg-rose-500',
  },
};