import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertTriangle } from 'lucide-react';
import IssueForm from '../components/issues/IssueForm';
import Loader from '../components/common/Loader';
import { issueService } from '../services/issueService';

const EditIssue = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    const loadIssue = async () => {
      setLoading(true);
      setFetchError(null);
      try {
        const data = await issueService.getIssueById(id);
        setIssue(data);
      } catch (err) {
        setFetchError(err.message || 'Issue could not be loaded');
      } finally {
        setLoading(false);
      }
    };
    loadIssue();
  }, [id]);

  const handleUpdate = async (payload) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await issueService.updateIssue(id, payload);
      navigate(`/issues/${id}`, {
        state: { notification: 'Issue updated successfully.' },
      });
    } catch (err) {
      setSubmitError(err.message || 'Failed to update issue');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <Loader label="Loading issue details..." />;
  }

  if (fetchError || !issue) {
    return (
      <div className="mx-auto max-w-xl rounded-xl border border-rose-200 bg-rose-50 p-6 text-center">
        <AlertTriangle className="mx-auto h-8 w-8 text-rose-600" />
        <h2 className="mt-2 text-base font-semibold text-rose-900">
          Unable to Load Issue
        </h2>
        <p className="mt-1 text-sm text-rose-700">{fetchError}</p>
        <Link to="/issues" className="btn-secondary mt-4">
          Return to Issues
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          to={`/issues/${id}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Issue Details
        </Link>
        <h2 className="mt-2 text-xl font-bold text-slate-900">
          Edit Maintenance Issue
        </h2>
        <p className="text-sm text-slate-500">
          Update the description, category, priority, or resolution status.
        </p>
      </div>

      <IssueForm
        initialValues={{
          title: issue.title,
          description: issue.description,
          category: issue.category,
          priority: issue.priority,
          status: issue.status,
        }}
        isEditMode={true}
        isSubmitting={isSubmitting}
        serverError={submitError}
        onSubmit={handleUpdate}
        onCancel={() => navigate(`/issues/${id}`)}
      />
    </div>
  );
};

export default EditIssue;