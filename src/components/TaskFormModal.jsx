import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function TaskFormModal({ isOpen, initialData, defaultCourseId = '', onSave, onClose }) {
  const { courses } = useApp();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    courseId: '',
    dueDate: '',
    priority: 'Medium',
    status: 'To Do',
  });
  const [submitting, setSubmitting] = useState(false);

  // Bonus Requirement B: useRef for automatic input focusing when opening the modal
  const titleInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          title: initialData.title || '',
          description: initialData.description || '',
          courseId: String(initialData.courseId || ''),
          dueDate: initialData.dueDate || '',
          priority: initialData.priority || 'Medium',
          status: initialData.status || 'To Do',
        });
      } else {
        setFormData({
          title: '',
          description: '',
          courseId: defaultCourseId || (courses[0]?.id ? String(courses[0].id) : ''),
          dueDate: new Date().toISOString().split('T')[0],
          priority: 'Medium',
          status: 'To Do',
        });
      }
      setTimeout(() => {
        titleInputRef.current?.focus();
      }, 0);
    }
  }, [isOpen, initialData, defaultCourseId, courses]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await onSave(formData);
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{initialData ? 'Edit Task' : 'Add New Task'}</h3>
          <button className="btn-icon" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="task-title">
              Task Title *
            </label>
            <input
              ref={titleInputRef}
              id="task-title"
              name="title"
              className="input"
              value={formData.title}
              onChange={handleChange}
              placeholder="e.g., Submit Project Proposal"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="task-course">
                Course *
              </label>
              <select
                id="task-course"
                name="courseId"
                className="select"
                value={formData.courseId}
                onChange={handleChange}
                required
              >
                <option value="" disabled>
                  Select a course
                </option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.code} - {course.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="task-dueDate">
                Due Date *
              </label>
              <input
                id="task-dueDate"
                name="dueDate"
                type="date"
                className="input"
                value={formData.dueDate}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="task-priority">
                Priority
              </label>
              <select
                id="task-priority"
                name="priority"
                className="select"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="task-status">
                Status
              </label>
              <select
                id="task-status"
                name="status"
                className="select"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="task-description">
              Description
            </label>
            <textarea
              id="task-description"
              name="description"
              className="textarea"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="Add details or notes for this task..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : initialData ? 'Save Changes' : 'Add Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
