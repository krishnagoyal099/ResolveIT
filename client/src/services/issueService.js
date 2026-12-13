import api from './api';

export const issueService = {
  getStats: async () => {
    const response = await api.get('/issues/stats');
    return response.data;
  },

  getAllIssues: async (params = {}) => {
    const cleanParams = {};
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '' && value !== 'All') {
        cleanParams[key] = value;
      }
    });
    const response = await api.get('/issues', { params: cleanParams });
    return {
      issues: response.data,
      meta: response.meta,
    };
  },

  getIssueById: async (id) => {
    const response = await api.get(`/issues/${id}`);
    return response.data;
  },

  createIssue: async (payload) => {
    const response = await api.post('/issues', payload);
    return response.data;
  },

  updateIssue: async (id, payload) => {
    const response = await api.put(`/issues/${id}`, payload);
    return response.data;
  },

  deleteIssue: async (id) => {
    const response = await api.delete(`/issues/${id}`);
    return response.data;
  },
};