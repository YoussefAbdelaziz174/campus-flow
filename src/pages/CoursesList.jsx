import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, User, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CourseFormModal from '../components/CourseFormModal';
import ConfirmModal from '../components/ConfirmModal';
import { EmptyState } from '../components/StatusStates';

export default function CoursesList() {
  const { courses, tasks, addCourse, editCourse, removeCourse } = useApp();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [courseToDelete, setCourseToDelete] = useState(null);

  const handleOpenAdd = () => {
    setEditingCourse(null);
    setIsFormOpen(true);
  };

  const handleOpenEdit = (course) => {
    setEditingCourse(course);
    setIsFormOpen(true);
  };

  const handleSaveCourse = async (formData) => {
    if (editingCourse) {
      await editCourse(editingCourse.id, formData);
    } else {
      await addCourse(formData);
    }
  };

  const handleConfirmDelete = async () => {
    if (courseToDelete) {
      await removeCourse(courseToDelete.id);
      setCourseToDelete(null);
    }
  };

  const getTaskCount = (courseId) =>
    tasks.filter((t) => String(t.courseId) === String(courseId)).length;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Courses</h1>
          <p className="page-subtitle">Manage your enrolled university courses and instructors.</p>
        </div>
        <button className="btn btn-primary" onClick={handleOpenAdd}>
          <Plus size={18} />
          Add Course
        </button>
      </div>

      {courses.length === 0 ? (
        <EmptyState
          title="No courses yet"
          description="Add your first course to start organizing your academic tasks."
          action={
            <button className="btn btn-primary" onClick={handleOpenAdd}>
              <Plus size={18} /> Add Course
            </button>
          }
        />
      ) : (
        <div className="card-grid">
          {courses.map((course) => (
            <div key={course.id} className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                <span className="badge badge-code">{course.code}</span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button
                    className="btn-icon"
                    onClick={() => handleOpenEdit(course)}
                    title="Edit course"
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    className="btn-icon"
                    onClick={() => setCourseToDelete(course)}
                    title="Delete course"
                    style={{ color: 'var(--danger)' }}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>

              <Link to={`/courses/${course.id}`} style={{ fontSize: '1.15rem', fontWeight: 700 }}>
                {course.name}
              </Link>

              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                <User size={15} />
                <span>{course.instructor}</span>
              </div>

              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', flex: 1 }}>
                {course.description || 'No description provided.'}
              </p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '10px', borderTop: '1px solid var(--border-color)' }}>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                  {getTaskCount(course.id)} tasks
                </span>
                <Link
                  to={`/courses/${course.id}`}
                  style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  View Details <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <CourseFormModal
        isOpen={isFormOpen}
        initialData={editingCourse}
        onSave={handleSaveCourse}
        onClose={() => setIsFormOpen(false)}
      />

      <ConfirmModal
        isOpen={Boolean(courseToDelete)}
        title="Delete Course"
        message={`Are you sure you want to delete "${courseToDelete?.name}"? All tasks associated with this course will also be removed.`}
        onConfirm={handleConfirmDelete}
        onCancel={() => setCourseToDelete(null)}
      />
    </div>
  );
}
