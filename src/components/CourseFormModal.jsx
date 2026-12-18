import { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

export default function CourseFormModal({ isOpen, initialData, onSave, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    instructor: '',
    description: '',
  });
  const [submitting, setSubmitting] = useState(false);

  // Bonus Requirement B: useRef for automatic input focusing when opening the modal
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          name: initialData.name || '',
          code: initialData.code || '',
          instructor: initialData.instructor || '',
          description: initialData.description || '',
        });
      } else {
        setFormData({ name: '', code: '', instructor: '', description: '' });
      }
      // Focus the course name input automatically
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 0);
    }
  }, [isOpen, initialData]);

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
          <h3>{initialData ? 'Edit Course' : 'Add New Course'}</h3>
          <button className="btn-icon" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label" htmlFor="course-name">
              Course Name *
            </label>
            <input
              ref={nameInputRef}
              id="course-name"
              name="name"
              className="input"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g., Human-Computer Interaction"
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="course-code">
                Course Code *
              </label>
              <input
                id="course-code"
                name="code"
                className="input"
                value={formData.code}
                onChange={handleChange}
                placeholder="e.g., CS305"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="course-instructor">
                Instructor *
              </label>
              <input
                id="course-instructor"
                name="instructor"
                className="input"
                value={formData.instructor}
                onChange={handleChange}
                placeholder="e.g., Dr. Sarah Ahmed"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="course-description">
              Description
            </label>
            <textarea
              id="course-description"
              name="description"
              className="textarea"
              rows="3"
              value={formData.description}
              onChange={handleChange}
              placeholder="Brief overview of the course..."
            />
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Saving...' : initialData ? 'Save Changes' : 'Add Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
