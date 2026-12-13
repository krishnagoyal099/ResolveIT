import React from 'react';

export const SkeletonStats = () => (
  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
    {[1, 2, 3, 4].map((item) => (
      <div
        key={item}
        className="animate-pulse rounded-xl border border-slate-200 bg-white p-5 shadow-2xs"
      >
        <div className="flex items-center justify-between">
          <div className="h-4 w-24 rounded bg-slate-200" />
          <div className="h-10 w-10 rounded-lg bg-slate-100" />
        </div>
        <div className="mt-4 h-8 w-16 rounded bg-slate-200" />
        <div className="mt-2 h-3 w-32 rounded bg-slate-100" />
      </div>
    ))}
  </div>
);

export const SkeletonTable = ({ rows = 5 }) => (
  <div className="animate-pulse overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
    <div className="border-b border-slate-100 bg-slate-50/70 px-6 py-4">
      <div className="h-4 w-48 rounded bg-slate-200" />
    </div>
    <div className="divide-y divide-slate-100">
      {Array.from({ length: rows }).map((_, idx) => (
        <div
          key={idx}
          className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="space-y-2">
            <div className="h-4 w-64 rounded bg-slate-200" />
            <div className="h-3 w-40 rounded bg-slate-100" />
          </div>
          <div className="flex items-center gap-3">
            <div className="h-6 w-20 rounded-full bg-slate-100" />
            <div className="h-6 w-16 rounded-full bg-slate-100" />
            <div className="h-8 w-16 rounded-lg bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const Loader = ({ label = 'Loading data...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
      <p className="mt-3 text-sm font-medium text-slate-600">{label}</p>
    </div>
  );
};

export default Loader;