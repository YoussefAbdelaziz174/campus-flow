import axios from 'axios';

// Create a single configured Axios instance pointing to json-server
const api = axios.create({
  baseURL: 'http://localhost:3001',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ==================== COURSES API ====================
export const getCourses = () => api.get('/courses');
export const getCourseById = (id) => api.get(`/courses/${id}`);
export const createCourse = (courseData) => api.post('/courses', courseData);
export const updateCourse = (id, courseData) => api.put(`/courses/${id}`, courseData);
export const deleteCourse = (id) => api.delete(`/courses/${id}`);

// ==================== TASKS API ====================
export const getTasks = () => api.get('/tasks');
export const getTaskById = (id) => api.get(`/tasks/${id}`);
export const createTask = (taskData) => api.post('/tasks', taskData);
export const updateTask = (id, taskData) => api.put(`/tasks/${id}`, taskData);
export const patchTaskStatus = (id, status, updatedAt) =>
  api.patch(`/tasks/${id}`, { status, updatedAt });
export const deleteTask = (id) => api.delete(`/tasks/${id}`);

// ==================== PROFILE API ====================
export const getProfile = () => api.get('/profile');
export const updateProfile = (profileData) => api.patch('/profile', profileData);

export default api;
