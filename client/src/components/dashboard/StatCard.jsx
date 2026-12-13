import React from 'react';

const colorVariants = {
  indigo: 'bg-indigo-50 text-indigo-600 border-indigo-100',
  amber: 'bg-amber-50 text-amber-600 border-amber-100',
  blue: 'bg-blue-50 text-blue-600 border-blue-100',
  emerald: 'bg-emerald-50 text-emerald-600 border-emerald-100',
};

const StatCard = ({ title, value, subtitle, icon: Icon, color = 'indigo' }) => {
  const iconStyle = colorVariants[color] || colorVariants.indigo;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-2xs transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        {Icon && (
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-lg border ${iconStyle}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-2">
        <p className="text-3xl font-bold tracking-tight text-slate-900">
          {value}
        </p>
      </div>

      {subtitle && (
        <p className="mt-1.5 text-xs font-medium text-slate-500">{subtitle}</p>
      )}
    </div>
  );
};

export default StatCard;