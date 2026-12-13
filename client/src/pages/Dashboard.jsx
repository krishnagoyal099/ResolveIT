import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Clock,
  Wrench,
  CheckCircle2,
  Plus,
  RefreshCw,
  AlertTriangle,
  BarChart3,
  Layers,
} from 'lucide-react';
import { issueService } from '../services/issueService';
import StatCard from '../components/dashboard/StatCard';
import RecentIssues from '../components/dashboard/RecentIssues';
import { SkeletonStats, SkeletonTable } from '../components/common/Loader';
import {
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
  PRIORITY_STYLES,
  STATUS_STYLES,
} from '../utils/constants';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await issueService.getStats();
      setStats(data);
    } catch (err) {
      setError(err.message || 'Unable to load dashboard analytics');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  if (loading) {
    return (
      <div className="space-y-6">
        <SkeletonStats />
        <SkeletonTable rows={5} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
        <AlertTriangle className="mx-auto h-8 w-8 text-rose-600" />
        <h2 className="mt-2 text-base font-semibold text-rose-900">
          Failed to Load Dashboard Statistics
        </h2>
        <p className="mt-1 text-sm text-rose-700">{error}</p>
        <button
          type="button"
          onClick={fetchDashboardData}
          className="btn-primary mt-4"
        >
          <RefreshCw className="h-4 w-4" />
          Retry Connection
        </button>
      </div>
    );
  }

  const total = stats?.total || 0;
  const statusCounts = stats?.statusCounts || {
    Pending: 0,
    'In Progress': 0,
    Resolved: 0,
  };
  const priorityCounts = stats?.priorityCounts || {
    Low: 0,
    Medium: 0,
    High: 0,
  };
  const categoryCounts = stats?.categoryCounts || {};

  return (
    <div className="space-y-6">
      {/* Welcome Banner & Quick Actions */}
      <div className="flex flex-col justify-between gap-4 rounded-2xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-sm sm:flex-row sm:items-center">
        <div>
          <span className="inline-block rounded-full bg-white/15 px-3 py-0.5 text-xs font-medium backdrop-blur-xs">
            ResolveIt Operations Center
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight">
            Report it. Track it. Resolve it.
          </h2>
          <p className="mt-1 text-sm text-indigo-100">
            Real-time overview of facility maintenance requests, priorities, and resolution progress.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={fetchDashboardData}
            className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3.5 py-2.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-white/20"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          <Link
            to="/issues/new"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-indigo-700 shadow-xs transition hover:bg-indigo-50"
          >
            <Plus className="h-4 w-4" />
            New Issue
          </Link>
        </div>
      </div>

      {/* Summary Metric Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Issues"
          value={total}
          subtitle={`${stats?.resolutionRate || 0}% overall resolution rate`}
          icon={ClipboardList}
          color="indigo"
        />
        <StatCard
          title="Pending Issues"
          value={statusCounts.Pending}
          subtitle="Awaiting technician assignment"
          icon={Clock}
          color="amber"
        />
        <StatCard
          title="In Progress"
          value={statusCounts['In Progress']}
          subtitle="Currently being resolved"
          icon={Wrench}
          color="blue"
        />
        <StatCard
          title="Resolved Issues"
          value={statusCounts.Resolved}
          subtitle="Completed & verified requests"
          icon={CheckCircle2}
          color="emerald"
        />
      </div>

      {/* Visual Distribution Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Status Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Issue Status Distribution
            </h3>
            <BarChart3 className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Proportion of requests by workflow stage
          </p>

          <div className="mt-5 space-y-4">
            {ISSUE_STATUSES.map((status) => {
              const count = statusCounts[status] || 0;
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              const style = STATUS_STYLES[status];

              return (
                <div key={status}>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-700">{status}</span>
                    <span className="text-slate-500">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Priority Distribution */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Issue Priority Distribution
            </h3>
            <BarChart3 className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Breakdown by urgency level
          </p>

          <div className="mt-5 space-y-4">
            {ISSUE_PRIORITIES.map((priority) => {
              const count = priorityCounts[priority] || 0;
              const pct = total > 0 ? Math.round((count / total) * 100) : 0;
              const style = PRIORITY_STYLES[priority];

              return (
                <div key={priority}>
                  <div className="flex items-center justify-between text-xs font-medium">
                    <span className="text-slate-700">{priority} Priority</span>
                    <span className="text-slate-500">
                      {count} ({pct}%)
                    </span>
                  </div>
                  <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${style.bar}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-2xs">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">
              Requests by Category
            </h3>
            <Layers className="h-4 w-4 text-slate-400" />
          </div>
          <p className="mt-1 text-xs text-slate-500">
            Active volume across maintenance teams
          </p>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {Object.entries(categoryCounts).map(([category, count]) => (
              <div
                key={category}
                className="flex items-center justify-between rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2.5"
              >
                <span className="text-xs font-medium text-slate-700">
                  {category}
                </span>
                <span className="rounded-md bg-white px-2 py-0.5 text-xs font-bold text-indigo-600 shadow-2xs">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Maintenance Requests Table */}
      <RecentIssues issues={stats?.recentIssues || []} />
    </div>
  );
};

export default Dashboard;