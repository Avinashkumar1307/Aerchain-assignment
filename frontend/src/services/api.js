import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// Task API endpoints
export const taskAPI = {
  // Get all tasks with optional filters
  getTasks: (params = {}) => api.get('/tasks', { params }),

  // Get task by ID
  getTaskById: (id) => api.get(`/tasks/${id}`),

  // Create new task
  createTask: (taskData) => api.post('/tasks', taskData),

  // Update task
  updateTask: (id, taskData) => api.put(`/tasks/${id}`, taskData),

  // Delete task
  deleteTask: (id) => api.delete(`/tasks/${id}`),

  // Parse voice transcript
  parseVoice: (transcript) => api.post('/tasks/parse-voice', { transcript }),

  // Get task statistics
  getStats: () => api.get('/tasks/stats'),
};

export default api;
