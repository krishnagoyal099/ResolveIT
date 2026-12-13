import React from 'react';
import { Link } from 'react-router-dom';
import { Eye, Pencil, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import IssueStatusBadge from './IssueStatusBadge';
import IssuePriorityBadge from './IssuePriorityBadge';
import { ISSUE_PRIORITIES, ISSUE_STATUSES } from '../../utils/constants';
import { formatDate } from '../../utils/formatDate';

const IssueTable = ({
  issues,
  meta,
  onPageChange,
  onStatusChange,
  onPriorityChange,
  onDeleteRequest,
  disabled = false,
}) => {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-6 py-3.5">Issue Details</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Priority</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Created</th>
              <th className="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {issues.map((issue) => (
              <tr
                key={issue._id}
                className="transition-colors hover:bg-slate-50/70"
              >
                <td className="px-6 py-4 max-w-md">
                  <Link
                    to={`/issues/${issue._id}`}
                    className="font-semibold text-slate-900 hover:text-indigo-600 line-clamp-1"
                  >
                    {issue.title}
                  </Link>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-2">
                    {issue.description}
                  </p>
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <span className="inline-flex rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    {issue.category}
                  </span>
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <div className="flex items-center gap-2">
                    <IssuePriorityBadge priority={issue.priority} />
                    <select
                      aria-label={`Change priority for ${issue.title}`}
                      value={issue.priority}
                      disabled={disabled}
                      onChange={(e) =>
                        onPriorityChange(issue._id, e.target.value)
                      }
                      className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-600 hover:border-slate-300 focus:border-indigo-500 focus:outline-none"
                    >
                      {ISSUE_PRIORITIES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-4">
                  <div className="flex items-center gap-2">
                    <IssueStatusBadge status={issue.status} />
                    <select
                      aria-label={`Change status for ${issue.title}`}
                      value={issue.status}
                      disabled={disabled}
                      onChange={(e) =>
                        onStatusChange(issue._id, e.target.value)
                      }
                      className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-xs text-slate-600 hover:border-slate-300 focus:border-indigo-500 focus:outline-none"
                    >
                      {ISSUE_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">
                  {formatDate(issue.createdAt)}
                </td>

                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <div className="inline-flex items-center justify-end gap-1">
                    <Link
                      to={`/issues/${issue._id}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <Link
                      to={`/issues/${issue._id}/edit`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-indigo-50 hover:text-indigo-600"
                      title="Edit Issue"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onDeleteRequest(issue)}
                      disabled={disabled}
                      className="rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      title="Delete Issue"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card List View */}
      <div className="divide-y divide-slate-100 md:hidden">
        {issues.map((issue) => (
          <div key={issue._id} className="p-4 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <Link
                to={`/issues/${issue._id}`}
                className="font-semibold text-slate-900 hover:text-indigo-600"
              >
                {issue.title}
              </Link>
              <span className="shrink-0 rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                {issue.category}
              </span>
            </div>

            <p className="text-xs text-slate-600 line-clamp-2">
              {issue.description}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <IssueStatusBadge status={issue.status} />
              <IssuePriorityBadge priority={issue.priority} />
              <span className="text-xs text-slate-400 ml-auto">
                {formatDate(issue.createdAt)}
              </span>
            </div>

            <div className="flex items-center justify-between border-t border-slate-100 pt-3">
              <select
                value={issue.status}
                disabled={disabled}
                onChange={(e) => onStatusChange(issue._id, e.target.value)}
                className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700"
              >
                {ISSUE_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    Status: {s}
                  </option>
                ))}
              </select>

              <div className="flex items-center gap-1">
                <Link
                  to={`/issues/${issue._id}`}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                >
                  <Eye className="h-4 w-4" />
                </Link>
                <Link
                  to={`/issues/${issue._id}/edit`}
                  className="rounded-lg p-2 text-indigo-600 hover:bg-indigo-50"
                >
                  <Pencil className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => onDeleteRequest(issue)}
                  className="rounded-lg p-2 text-rose-600 hover:bg-rose-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Footer */}
      {meta && meta.pages > 1 && (
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50/60 px-6 py-3.5">
          <p className="text-xs text-slate-600">
            Showing page <span className="font-semibold">{meta.page}</span> of{' '}
            <span className="font-semibold">{meta.pages}</span> ({meta.total}{' '}
            total issues)
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onPageChange(meta.page - 1)}
              disabled={meta.page <= 1}
              className="btn-secondary px-3 py-1.5 text-xs"
            >
              <ChevronLeft className="h-4 w-4" />
              Prev
            </button>
            <button
              type="button"
              onClick={() => onPageChange(meta.page + 1)}
              disabled={meta.page >= meta.pages}
              className="btn-secondary px-3 py-1.5 text-xs"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default IssueTable;