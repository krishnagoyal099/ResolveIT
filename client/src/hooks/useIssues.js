import { useState, useEffect, useCallback } from 'react';
import { issueService } from '../services/issueService';

const DEFAULT_FILTERS = {
  search: '',
  status: 'All',
  priority: 'All',
  category: 'All',
  sort: 'newest',
  page: 1,
  limit: 10,
};

export const useIssues = (initialFilters = {}) => {
  const [issues, setIssues] = useState([]);
  const [meta, setMeta] = useState({ total: 0, page: 1, pages: 1, limit: 10 });
  const [filters, setFilters] = useState({
    ...DEFAULT_FILTERS,
    ...initialFilters,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchIssues = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await issueService.getAllIssues(filters);
      setIssues(result.issues);
      if (result.meta) {
        setMeta(result.meta);
      }
    } catch (err) {
      setError(err.message || 'Failed to load maintenance issues');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchIssues();
  }, [fetchIssues]);

  const updateFilter = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
      page: key === 'page' ? value : 1,
    }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const quickUpdateIssue = async (id, updateData) => {
    setActionLoading(true);
    try {
      const updated = await issueService.updateIssue(id, updateData);
      setIssues((prev) =>
        prev.map((item) => (item._id === id ? updated : item))
      );
      return { success: true, data: updated };
    } catch (err) {
      return { success: false, message: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  const removeIssue = async (id) => {
    setActionLoading(true);
    try {
      await issueService.deleteIssue(id);
      await fetchIssues();
      return { success: true };
    } catch (err) {
      return { success: false, message: err.message };
    } finally {
      setActionLoading(false);
    }
  };

  return {
    issues,
    meta,
    filters,
    loading,
    error,
    actionLoading,
    updateFilter,
    resetFilters,
    refreshIssues: fetchIssues,
    quickUpdateIssue,
    removeIssue,
  };
};