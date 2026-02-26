import axios from 'axios';
import toast from 'react-hot-toast';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api/v1';

// Create axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tawafoq_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.detail || error.message || 'حدث خطأ غير متوقع';
    
    if (error.response?.status === 401) {
      localStorage.removeItem('tawafoq_token');
      localStorage.removeItem('tawafoq_user');
      window.location.href = '/login';
    } else if (error.response?.status === 403) {
      toast.error('ليس لديك صلاحية للوصول');
    } else if (error.response?.status >= 500) {
      toast.error('خطأ في الخادم، يرجى المحاولة لاحقاً');
    } else if (error.response?.status !== 404) {
      toast.error(message);
    }
    
    return Promise.reject(error);
  }
);

// Auth Service
export const authService = {
  login: (credentials) => apiClient.post('/auth/login', credentials),
  register: (data) => apiClient.post('/auth/register', data),
  logout: () => apiClient.post('/auth/logout'),
  me: () => apiClient.get('/auth/me'),
  refreshToken: () => apiClient.post('/auth/refresh'),
};

// Regulations Service
export const regulationsService = {
  getAll: (params = {}) => apiClient.get('/regulations', { params }),
  getById: (id) => apiClient.get(`/regulations/${id}`),
  create: (data) => apiClient.post('/regulations', data),
  update: (id, data) => apiClient.put(`/regulations/${id}`, data),
  delete: (id) => apiClient.delete(`/regulations/${id}`),
  getCategories: () => apiClient.get('/regulations/categories'),
  getVersions: (id) => apiClient.get(`/regulations/${id}/versions`),
  compareVersions: (id, v1, v2) => apiClient.get(`/regulations/${id}/compare`, {
    params: { v1, v2 }
  }),
};

// Search Service
export const searchService = {
  search: (query, filters = {}) => apiClient.post('/search', { query, filters }),
  semanticSearch: (query, options = {}) => apiClient.post('/search/semantic', { query, ...options }),
  getSuggestions: (query) => apiClient.get('/search/suggestions', { params: { q: query } }),
  getHistory: () => apiClient.get('/search/history'),
};

// Compliance Service
export const complianceService = {
  getProjects: () => apiClient.get('/compliance/projects'),
  getProjectById: (id) => apiClient.get(`/compliance/projects/${id}`),
  createProject: (data) => apiClient.post('/compliance/projects', data),
  updateProject: (id, data) => apiClient.put(`/compliance/projects/${id}`, data),
  deleteProject: (id) => apiClient.delete(`/compliance/projects/${id}`),
  checkCompliance: (projectId, regulationIds) => apiClient.post(`/compliance/projects/${projectId}/check`, {
    regulation_ids: regulationIds
  }),
  getGapAnalysis: (projectId) => apiClient.get(`/compliance/projects/${projectId}/gaps`),
};

// Reports Service
export const reportsService = {
  getAll: () => apiClient.get('/reports'),
  getById: (id) => apiClient.get(`/reports/${id}`),
  create: (data) => apiClient.post('/reports', data),
  generateComplianceReport: (projectId) => apiClient.post(`/reports/compliance/${projectId}`),
  download: (id, format = 'pdf') => apiClient.get(`/reports/${id}/download`, {
    params: { format },
    responseType: 'blob',
  }),
};

// Dashboard Service
export const dashboardService = {
  getStats: () => apiClient.get('/dashboard/stats'),
  getRecentActivity: () => apiClient.get('/dashboard/activity'),
  getComplianceOverview: () => apiClient.get('/dashboard/compliance-overview'),
  getUpcomingDeadlines: () => apiClient.get('/dashboard/deadlines'),
};

// AI Service
export const aiService = {
  analyzeDocument: (documentId) => apiClient.post(`/ai/analyze/${documentId}`),
  getRecommendations: (projectId) => apiClient.get(`/ai/recommendations/${projectId}`),
  askQuestion: (question, context) => apiClient.post('/ai/ask', { question, context }),
  summarize: (text) => apiClient.post('/ai/summarize', { text }),
};

// Settings Service
export const settingsService = {
  getProfile: () => apiClient.get('/settings/profile'),
  updateProfile: (data) => apiClient.put('/settings/profile', data),
  getNotifications: () => apiClient.get('/settings/notifications'),
  updateNotifications: (data) => apiClient.put('/settings/notifications', data),
  changePassword: (data) => apiClient.post('/settings/change-password', data),
};

// Upload Service
export const uploadService = {
  uploadDocument: (file, onProgress) => {
    const formData = new FormData();
    formData.append('file', file);
    
    return apiClient.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress: (progressEvent) => {
        const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total);
        onProgress?.(progress);
      },
    });
  },
  getUploads: () => apiClient.get('/upload'),
  deleteUpload: (id) => apiClient.delete(`/upload/${id}`),
};

export default apiClient;