import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye, Pencil } from 'lucide-react';
import IssueStatusBadge from '../issues/IssueStatusBadge';
import IssuePriorityBadge from '../issues/IssuePriorityBadge';
import { formatRelativeTime } from '../../utils/formatDate';
import EmptyState from '../common/EmptyState';

const RecentIssues = ({ issues = [] }) => {
  if (!issues.length) {
    return (
      <EmptyState
        title="No recent maintenance requests"
        description="Once maintenance issues are submitted, the latest requests will appear here automatically."
      />
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
      <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Recent Maintenance Requests
          </h2>
          <p className="text-xs text-slate-500">
            Latest 5 issues reported across all categories
          </p>
        </div>
        <Link
          to="/issues"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
        >
          <span>View all</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-6 py-3.5">Issue</th>
              <th className="px-4 py-3.5">Category</th>
              <th className="px-4 py-3.5">Priority</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-4 py-3.5">Reported</th>
              <th className="px-6 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {issues.map((issue) => (
              <tr
                key={issue._id}
                className="transition-colors hover:bg-slate-50/80"
              >
                <td className="px-6 py-4">
                  <Link
                    to={`/issues/${issue._id}`}
                    className="font-medium text-slate-900 hover:text-indigo-600 line-clamp-1"
                  >
                    {issue.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-slate-500 line-clamp-1 max-w-md">
                    {issue.description}
                  </p>
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <span className="inline-flex rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">
                    {issue.category}
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <IssuePriorityBadge priority={issue.priority} />
                </td>
                <td className="whitespace-nowrap px-4 py-4">
                  <IssueStatusBadge status={issue.status} />
                </td>
                <td className="whitespace-nowrap px-4 py-4 text-xs text-slate-500">
                  {formatRelativeTime(issue.createdAt)}
                </td>
                <td className="whitespace-nowrap px-6 py-4 text-right">
                  <div className="inline-flex items-center gap-1">
                    <Link
                      to={`/issues/${issue._id}`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                      title="View issue details"
                    >
                      <Eye className="h-4 w-4" />
                    </Link>
                    <Link
                      to={`/issues/${issue._id}/edit`}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-indigo-600"
                      title="Edit issue"
                    >
                      <Pencil className="h-4 w-4" />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentIssues;