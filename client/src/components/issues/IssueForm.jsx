import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle2, Save, X } from 'lucide-react';
import {
  ISSUE_CATEGORIES,
  ISSUE_PRIORITIES,
  ISSUE_STATUSES,
} from '../../utils/constants';

const DEFAULT_INITIAL_VALUES = {
  title: '',
  description: '',
  category: 'Electrical',
  priority: 'Medium',
  status: 'Pending',
};

const IssueForm = ({
  initialValues = DEFAULT_INITIAL_VALUES,
  isEditMode = false,
  isSubmitting = false,
  serverError = null,
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (initialValues) {
      setFormData(initialValues);
    }
  }, [initialValues]);

  const validate = (values) => {
    const newErrors = {};
    const trimmedTitle = (values.title || '').trim();
    const trimmedDesc = (values.description || '').trim();

    if (!trimmedTitle) {
      newErrors.title = 'Issue title is required';
    } else if (trimmedTitle.length < 5) {
      newErrors.title = 'Title must be at least 5 characters long';
    } else if (trimmedTitle.length > 120) {
      newErrors.title = 'Title cannot exceed 120 characters';
    }

    if (!trimmedDesc) {
      newErrors.description = 'Detailed description is required';
    } else if (trimmedDesc.length < 10) {
      newErrors.description = 'Description must be at least 10 characters long';
    } else if (trimmedDesc.length > 2000) {
      newErrors.description = 'Description cannot exceed 2000 characters';
    }

    if (!values.category || !ISSUE_CATEGORIES.includes(values.category)) {
      newErrors.category = 'Please select a valid category';
    }

    if (!values.priority || !ISSUE_PRIORITIES.includes(values.priority)) {
      newErrors.priority = 'Please select a valid priority level';
    }

    if (
      isEditMode &&
      (!values.status || !ISSUE_STATUSES.includes(values.status))
    ) {
      newErrors.status = 'Please select a valid status';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextData = { ...formData, [name]: value };
    setFormData(nextData);

    if (touched[name]) {
      setErrors(validate(nextData));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(formData));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    setTouched({
      title: true,
      description: true,
      category: true,
      priority: true,
      status: true,
    });

    if (Object.keys(validationErrors).length === 0) {
      onSubmit({
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        priority: formData.priority,
        status: formData.status || 'Pending',
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 shadow-2xs sm:p-8"
    >
      {serverError && (
        <div className="flex items-start gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-600 mt-0.5" />
          <div>
            <p className="font-semibold">Unable to save issue</p>
            <p className="mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      {/* Title Field */}
      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="title"
            className="block text-sm font-semibold text-slate-800"
          >
            Issue Title <span className="text-rose-500">*</span>
          </label>
          <span className="text-xs text-slate-400">
            {(formData.title || '').length}/120
          </span>
        </div>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="e.g., Leaking pipe under 2nd floor pantry sink"
          className={`input-field mt-1.5 ${
            touched.title && errors.title
              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
              : ''
          }`}
        />
        {touched.title && errors.title && (
          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.title}
          </p>
        )}
      </div>

      {/* Category, Priority & Status Grid */}
      <div
        className={`grid grid-cols-1 gap-5 ${
          isEditMode ? 'sm:grid-cols-3' : 'sm:grid-cols-2'
        }`}
      >
        <div>
          <label
            htmlFor="category"
            className="block text-sm font-semibold text-slate-800"
          >
            Category <span className="text-rose-500">*</span>
          </label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            onBlur={handleBlur}
            className="input-field mt-1.5"
          >
            {ISSUE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {touched.category && errors.category && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.category}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="priority"
            className="block text-sm font-semibold text-slate-800"
          >
            Priority Level <span className="text-rose-500">*</span>
          </label>
          <select
            id="priority"
            name="priority"
            value={formData.priority}
            onChange={handleChange}
            onBlur={handleBlur}
            className="input-field mt-1.5"
          >
            {ISSUE_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority}
              </option>
            ))}
          </select>
          {touched.priority && errors.priority && (
            <p className="mt-1.5 text-xs font-medium text-rose-600">
              {errors.priority}
            </p>
          )}
        </div>

        {isEditMode && (
          <div>
            <label
              htmlFor="status"
              className="block text-sm font-semibold text-slate-800"
            >
              Current Status <span className="text-rose-500">*</span>
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              onBlur={handleBlur}
              className="input-field mt-1.5"
            >
              {ISSUE_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            {touched.status && errors.status && (
              <p className="mt-1.5 text-xs font-medium text-rose-600">
                {errors.status}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Description Field */}
      <div>
        <div className="flex items-center justify-between">
          <label
            htmlFor="description"
            className="block text-sm font-semibold text-slate-800"
          >
            Detailed Description <span className="text-rose-500">*</span>
          </label>
          <span className="text-xs text-slate-400">
            {(formData.description || '').length}/2000
          </span>
        </div>
        <textarea
          id="description"
          name="description"
          rows={5}
          value={formData.description}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Provide exact room/floor location, visible symptoms, and any safety concerns..."
          className={`input-field mt-1.5 resize-y ${
            touched.description && errors.description
              ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
              : ''
          }`}
        />
        {touched.description && errors.description ? (
          <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
            <AlertCircle className="h-3.5 w-3.5" />
            {errors.description}
          </p>
        ) : (
          <p className="mt-1.5 text-xs text-slate-500">
            Minimum 10 characters. Clear location details help technicians resolve issues faster.
          </p>
        )}
      </div>

      {/* Form Footer Buttons */}
      <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="btn-secondary"
        >
          <X className="h-4 w-4" />
          <span>Cancel</span>
        </button>
        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting ? (
            <span>Saving...</span>
          ) : (
            <>
              {isEditMode ? (
                <Save className="h-4 w-4" />
              ) : (
                <CheckCircle2 className="h-4 w-4" />
              )}
              <span>{isEditMode ? 'Update Issue' : 'Submit Issue'}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default IssueForm;