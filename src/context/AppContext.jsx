import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  getCourses,
  createCourse,
  updateCourse,
  deleteCourse,
  getTasks,
  createTask,
  updateTask,
  patchTaskStatus,
  deleteTask,
  getProfile,
  updateProfile,
} from '../api/api';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    university: '',
    major: '',
    year: '',
    theme: 'light',
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 3000);
  }, []);

  // Apply theme to <html> element whenever profile.theme changes
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', profile.theme || 'light');
  }, [profile.theme]);

  // Fetch all initial data from json-server
  const fetchAllData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [coursesRes, tasksRes, profileRes] = await Promise.all([
        getCourses(),
        getTasks(),
        getProfile(),
      ]);
      setCourses(coursesRes.data);
      setTasks(tasksRes.data);
      setProfile(profileRes.data);
    } catch (err) {
      setError('Failed to connect to the API server. Make sure json-server is running on port 3001.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // ==================== COURSE ACTIONS ====================
  const addCourse = async (courseData) => {
    try {
      const res = await createCourse(courseData);
      setCourses((prev) => [...prev, res.data]);
      showToast('Course added successfully!');
      return res.data;
    } catch (err) {
      showToast('Failed to add course.', 'error');
      throw err;
    }
  };

  const editCourse = async (id, courseData) => {
    try {
      const res = await updateCourse(id, courseData);
      setCourses((prev) => prev.map((c) => (String(c.id) === String(id) ? res.data : c)));
      showToast('Course updated successfully!');
      return res.data;
    } catch (err) {
      showToast('Failed to update course.', 'error');
      throw err;
    }
  };

  const removeCourse = async (id) => {
    try {
      await deleteCourse(id);
      // Maintain data consistency: remove tasks linked to this deleted course
      const linkedTasks = tasks.filter((t) => String(t.courseId) === String(id));
      await Promise.all(linkedTasks.map((t) => deleteTask(t.id)));

      setCourses((prev) => prev.filter((c) => String(c.id) !== String(id)));
      setTasks((prev) => prev.filter((t) => String(t.courseId) !== String(id)));
      showToast('Course and its tasks deleted.');
    } catch (err) {
      showToast('Failed to delete course.', 'error');
      throw err;
    }
  };

  // ==================== TASK ACTIONS ====================
  const addTask = async (taskData) => {
    try {
      const payload = {
        ...taskData,
        updatedAt: new Date().toISOString(),
      };
      const res = await createTask(payload);
      setTasks((prev) => [...prev, res.data]);
      showToast('Task added successfully!');
      return res.data;
    } catch (err) {
      showToast('Failed to add task.', 'error');
      throw err;
    }
  };

  const editTask = async (id, taskData) => {
    try {
      const payload = {
        ...taskData,
        updatedAt: new Date().toISOString(),
      };
      const res = await updateTask(id, payload);
      setTasks((prev) => prev.map((t) => (String(t.id) === String(id) ? res.data : t)));
      showToast('Task updated successfully!');
      return res.data;
    } catch (err) {
      showToast('Failed to update task.', 'error');
      throw err;
    }
  };

  const changeTaskStatus = async (id, status) => {
    try {
      const updatedAt = new Date().toISOString();
      const res = await patchTaskStatus(id, status, updatedAt);
      setTasks((prev) => prev.map((t) => (String(t.id) === String(id) ? res.data : t)));
      showToast(`Task marked as "${status}".`);
      return res.data;
    } catch (err) {
      showToast('Failed to update task status.', 'error');
      throw err;
    }
  };

  const removeTask = async (id) => {
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => String(t.id) !== String(id)));
      showToast('Task deleted.');
    } catch (err) {
      showToast('Failed to delete task.', 'error');
      throw err;
    }
  };

  // ==================== PROFILE ACTIONS ====================
  const saveProfile = async (profileData) => {
    try {
      const res = await updateProfile(profileData);
      setProfile(res.data);
      showToast('Profile & preferences saved!');
      return res.data;
    } catch (err) {
      showToast('Failed to save profile.', 'error');
      throw err;
    }
  };

  const value = {
    courses,
    tasks,
    profile,
    loading,
    error,
    toast,
    refreshData: fetchAllData,
    addCourse,
    editCourse,
    removeCourse,
    addTask,
    editTask,
    changeTaskStatus,
    removeTask,
    saveProfile,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used inside an AppProvider');
  }
  return context;
}
