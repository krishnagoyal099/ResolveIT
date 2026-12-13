import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import IssueForm from '../components/issues/IssueForm';
import { issueService } from '../services/issueService';

const CreateIssue = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState(null);

  const handleCreate = async (payload) => {
    setIsSubmitting(true);
    setServerError(null);
    try {
      const created = await issueService.createIssue(payload);
      navigate(`/issues/${created._id}`, {
        state: { notification: 'Maintenance issue reported successfully.' },
      });
    } catch (err) {
      setServerError(err.message || 'Failed to create maintenance issue');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          to="/issues"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Issues
        </Link>
        <h2 className="mt-2 text-xl font-bold text-slate-900">
          Report a Maintenance Issue
        </h2>
        <p className="text-sm text-slate-500">
          Complete the form below to log a new maintenance ticket in ResolveIt.
        </p>
      </div>

      <IssueForm
        isEditMode={false}
        isSubmitting={isSubmitting}
        serverError={serverError}
        onSubmit={handleCreate}
        onCancel={() => navigate('/issues')}
      />
    </div>
  );
};

export default CreateIssue;