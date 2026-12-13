import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Pencil,
  Trash2,
  Tag,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react';
import { issueService } from '../services/issueService';
import IssueStatusBadge from '../components/issues/IssueStatusBadge';
import IssuePriorityBadge from '../components/issues/IssuePriorityBadge';
import Loader from '../components/common/Loader';
import ConfirmDialog from '../components/common/ConfirmDialog';
import { ISSUE_STATUSES } from '../utils/constants';
import { formatDate } from '../utils/formatDate';

const IssueDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [updating, setUpdating] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [banner, setBanner] = useState(location.state?.notification || null);

  useEffect(() => {
    const fetchIssue = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await issueService.getIssueById(id);
        setIssue(data);
      } catch (err) {
        setError(err.message || 'Issue not found');
      } finally {
        setLoading(false);
      }
    };
    fetchIssue();
  }, [id]);

  const handleStatusUpdate = async (newStatus) => {
    if (!issue || issue.status === newStatus) return;
    setUpdating(true);
    try {
      const updated = await issueService.updateIssue(id, { status: newStatus });
      setIssue(updated);
      setBanner(`Status updated to "${newStatus}"`);
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdating(false);
    }
  };

  const handleDelete = async () => {
    setUpdating(true);
    try {
      await issueService.deleteIssue(id);
      navigate('/issues');
    } catch (err) {
      setError(err.message);
      setConfirmOpen(false);
    } finally {
      setUpdating(false);
    }
  };

  if (loading) {
    return <Loader label="Loading issue telemetry..." />;
  }

  if (error || !issue) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
        <AlertTriangle className="mx-auto h-8 w-8 text-rose-600" />
        <h2 className="mt-2 text-base font-semibold text-rose-900">
          Issue Not Found
        </h2>
        <p className="mt-1 text-sm text-rose-700">{error}</p>
        <Link to="/issues" className="btn-secondary mt-4">
          Back to Issues
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <Link
          to="/issues"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Issues
        </Link>

        <div className="flex items-center gap-2">
          <Link to={`/issues/${issue._id}/edit`} className="btn-secondary">
            <Pencil className="h-4 w-4" />
            <span>Edit Issue</span>
          </Link>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
          >
            <Trash2 className="h-4 w-4" />
            <span>Delete</span>
          </button>
        </div>
      </div>

      {banner && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span>{banner}</span>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs">
        <div className="border-b border-slate-100 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <IssueStatusBadge status={issue.status} />
            <IssuePriorityBadge priority={issue.priority} />
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
              <Tag className="h-3 w-3" />
              {issue.category}
            </span>
          </div>

          <h2 className="mt-4 text-xl font-bold text-slate-900 sm:text-2xl">
            {issue.title}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-6 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-slate-400" />
              Created: {formatDate(issue.createdAt, true)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-slate-400" />
              Last Updated: {formatDate(issue.updatedAt, true)}
            </span>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Issue Description
            </h3>
            <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-700">
              {issue.description}
            </p>
          </div>

          {/* Quick Status Workflow Controls */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Quick Status Transition
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ISSUE_STATUSES.map((status) => {
                const isActive = issue.status === status;
                return (
                  <button
                    key={status}
                    type="button"
                    disabled={updating || isActive}
                    onClick={() => handleStatusUpdate(status)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-2xs cursor-default'
                        : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    Mark as {status}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmOpen}
        title="Delete Maintenance Issue"
        message={`Are you sure you want to permanently delete "${issue.title}"?`}
        isLoading={updating}
        onConfirm={handleDelete}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
};

export default IssueDetails;