import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Pencil, Trash2, RotateCcw } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TaskFormModal from '../components/TaskFormModal';
import ConfirmModal from '../components/ConfirmModal';
import { EmptyState } from '../components/StatusStates';
import { getStatusBadgeClass, getPriorityBadgeClass, PRIORITY_WEIGHT } from '../utils/helpers';

export default function TasksList() {
  const { tasks, courses, addTask, editTask, changeTaskStatus, removeTask } = useApp();

  // Search, Filter & Sort State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [courseFilter, setCourseFilter] = useState('All');
  const [sortBy, setSortBy] = useState('dueDate-asc');

  // Modals State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const getCourseLabel = (courseId) => {
    const course = courses.find((c) => String(c.id) === String(courseId));
    return course ? `${course.code} - ${course.name}` : 'Unknown Course';
  };

  // Combine search + filters + sorting
  const filteredAndSortedTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
        const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
        const matchesCourse = courseFilter === 'All' || String(task.courseId) === String(courseFilter);
        return matchesSearch && matchesStatus && matchesPriority && matchesCourse;
      })
      .sort((a, b) => {
        if (sortBy === 'dueDate-asc') {
          return new Date(a.dueDate) - new Date(b.dueDate);
        }
        if (sortBy === 'dueDate-desc') {
          return new Date(b.dueDate) - new Date(a.dueDate);
        }
        if (sortBy === 'priority-desc') {
          return (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0);
        }
        if (sortBy === 'priority-asc') {
          return (PRIORITY_WEIGHT[a.priority] || 0) - (PRIORITY_WEIGHT[b.priority] || 0);
        }
        return 0;
      });
  }, [tasks, searchQuery, statusFilter, priorityFilter, courseFilter, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('All');
    setPriorityFilter('All');
    setCourseFilter('All');
    setSortBy('dueDate-asc');
  };

  const handleSaveTask = async (formData) => {
    if (editingTask) {
      await editTask(editingTask.id, formData);
    } else {
      await addTask(formData);
    }
  };

  const handleConfirmDelete = async () => {
    if (taskToDelete) {
      await removeTask(taskToDelete.id);
      setTaskToDelete(null);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Tasks</h1>
          <p className="page-subtitle">Track, filter, sort, and update your academic tasks.</p>
        </div>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingTask(null);
            setIsFormOpen(true);
          }}
        >
          <Plus size={18} />
          Add Task
        </button>
      </div>

      {/* Search, Filter & Sort Controls */}
      <div className="filters-bar">
        <div className="filter-item" style={{ flex: 1.5, minWidth: '220px', position: 'relative' }}>
          <Search
            size={16}
            style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }}
          />
          <input
            type="text"
            className="input"
            style={{ paddingLeft: '36px' }}
            placeholder="Search tasks by title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className="filter-item">
          <select className="select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="To Do">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <div className="filter-item">
          <select className="select" value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
            <option value="All">All Priorities</option>
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        </div>

        <div className="filter-item">
          <select className="select" value={courseFilter} onChange={(e) => setCourseFilter(e.target.value)}>
            <option value="All">All Courses</option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.code} - {course.name}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-item">
          <select className="select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="dueDate-asc">Due Date (Earliest)</option>
            <option value="dueDate-desc">Due Date (Latest)</option>
            <option value="priority-desc">Priority (High → Low)</option>
            <option value="priority-asc">Priority (Low → High)</option>
          </select>
        </div>

        <button className="btn btn-secondary" onClick={handleResetFilters} title="Reset filters">
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Tasks List */}
      {filteredAndSortedTasks.length === 0 ? (
        <EmptyState
          title="No matching tasks"
          description="Try adjusting your search or filter criteria, or create a new task."
          action={
            <button className="btn btn-secondary" onClick={handleResetFilters}>
              Clear Filters
            </button>
          }
        />
      ) : (
        <div className="task-list">
          {filteredAndSortedTasks.map((task) => (
            <div key={task.id} className="task-row">
              <div className="task-main">
                <Link to={`/tasks/${task.id}`} className="task-title-link">
                  {task.title}
                </Link>
                <div className="task-meta">
                  <Link to={`/courses/${task.courseId}`} className="badge badge-code">
                    {getCourseLabel(task.courseId)}
                  </Link>
                  <span>Due: {task.dueDate}</span>
                  <span className={getPriorityBadgeClass(task.priority)}>{task.priority}</span>
                  <span className={getStatusBadgeClass(task.status)}>{task.status}</span>
                </div>
              </div>

              <div className="task-actions">
                <select
                  className="select"
                  style={{ width: 'auto' }}
                  value={task.status}
                  onChange={(e) => changeTaskStatus(task.id, e.target.value)}
                  aria-label="Update task status"
                >
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>

                <button
                  className="btn-icon"
                  onClick={() => {
                    setEditingTask(task);
                    setIsFormOpen(true);
                  }}
                  title="Edit task"
                >
                  <Pencil size={15} />
                </button>
                <button
                  className="btn-icon"
                  onClick={() => setTaskToDelete(task)}
                  title="Delete task"
                  style={{ color: 'var(--danger)' }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <TaskFormModal
        isOpen={isFormOpen}
        initialData={editingTask}
        onSave={handleSaveTask}
        onClose={() => setIsFormOpen(false)}
      />

      <ConfirmModal
        isOpen={Boolean(taskToDelete)}
        title="Delete Task"
        message={`Are you sure you want to delete "${taskToDelete?.title}"?`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setTaskToDelete(null)}
      />
    </div>
  );
}
