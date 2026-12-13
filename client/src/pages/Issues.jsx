import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useIssues } from '../hooks/useIssues';
import IssueFilters from '../components/issues/IssueFilters';
import IssueTable from '../components/issues/IssueTable';
import { SkeletonTable } from '../components/common/Loader';
import EmptyState from '../components/common/EmptyState';
import ConfirmDialog from '../components/common/ConfirmDialog';

const Issues = () => {
  const {
    issues,
    meta,
    filters,
    loading,
    error,
    actionLoading,
    updateFilter,
    resetFilters,
    quickUpdateIssue,
    removeIssue,
  } = useIssues();

  const [issueToDelete, setIssueToDelete] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const showToast = (type, message) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback(null), 3500);
  };

  const handleStatusChange = async (id, newStatus) => {
    const result = await quickUpdateIssue(id, { status: newStatus });
    if (result.success) {
      showToast('success', `Issue status updated to "${newStatus}"`);
    } else {
      showToast('error', result.message || 'Failed to update status');
    }
  };

  const handlePriorityChange = async (id, newPriority) => {
    const result = await quickUpdateIssue(id, { priority: newPriority });
    if (result.success) {
      showToast('success', `Issue priority updated to "${newPriority}"`);
    } else {
      showToast('error', result.message || 'Failed to update priority');
    }
  };

  const handleConfirmDelete = async () => {
    if (!issueToDelete) return;
    const result = await removeIssue(issueToDelete._id);
    if (result.success) {
      showToast('success', `Deleted "${issueToDelete.title}"`);
      setIssueToDelete(null);
    } else {
      showToast('error', result.message || 'Failed to delete issue');
    }
  };

  return (
    <div className="space-y-6">
      {/* Page Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900">
            All Maintenance Issues
          </h2>
          <p className="text-sm text-slate-500">
            Search, filter, prioritize, and update maintenance requests in real time.
          </p>
        </div>
        <Link to="/issues/new" className="btn-primary self-start sm:self-auto">
          <Plus className="h-4 w-4" />
          <span>Create Issue</span>
        </Link>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`flex items-center gap-2 rounded-lg border px-4 py-3 text-sm font-medium ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
              : 'border-rose-200 bg-rose-50 text-rose-800'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          ) : (
            <AlertCircle className="h-4 w-4 text-rose-600" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      {/* Search & Filters */}
      <IssueFilters
        filters={filters}
        onFilterChange={updateFilter}
        onReset={resetFilters}
      />

      {/* Issue List Content */}
      {loading ? (
        <SkeletonTable rows={6} />
      ) : error ? (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-6 text-center text-sm text-rose-700">
          {error}
        </div>
      ) : issues.length === 0 ? (
        <EmptyState
          title="No matching maintenance issues"
          description="No issues match your current search or filter criteria. Try clearing the filters or report a new issue."
          onReset={resetFilters}
        />
      ) : (
        <IssueTable
          issues={issues}
          meta={meta}
          disabled={actionLoading}
          onPageChange={(page) => updateFilter('page', page)}
          onStatusChange={handleStatusChange}
          onPriorityChange={handlePriorityChange}
          onDeleteRequest={(issue) => setIssueToDelete(issue)}
        />
      )}

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={Boolean(issueToDelete)}
        title="Delete Maintenance Issue"
        message={
          issueToDelete
            ? `Are you sure you want to permanently delete "${issueToDelete.title}"? This action cannot be undone.`
            : ''
        }
        isLoading={actionLoading}
        onConfirm={handleConfirmDelete}
        onCancel={() => setIssueToDelete(null)}
      />
    </div>
  );
};

export default Issues;