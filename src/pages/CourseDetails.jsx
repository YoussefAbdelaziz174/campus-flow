import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Pencil, Trash2, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import CourseFormModal from '../components/CourseFormModal';
import TaskFormModal from '../components/TaskFormModal';
import ConfirmModal from '../components/ConfirmModal';
import { EmptyState } from '../components/StatusStates';
import { getStatusBadgeClass, getPriorityBadgeClass } from '../utils/helpers';

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, tasks, editCourse, removeCourse, addTask, changeTaskStatus } = useApp();

  const course = courses.find((c) => String(c.id) === String(id));
  const courseTasks = tasks.filter((t) => String(t.courseId) === String(id));

  const [isCourseModalOpen, setIsCourseModalOpen] = useState(false);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  if (!course) {
    return (
      <EmptyState
        title="Course not found"
        description="The course you are looking for does not exist or has been deleted."
        action={
          <Link to="/courses" className="btn btn-primary">
            Back to Courses
          </Link>
        }
      />
    );
  }

  const handleDeleteCourse = async () => {
    await removeCourse(course.id);
    navigate('/courses');
  };

  return (
    <div>
      <Link to="/courses" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
        <ArrowLeft size={17} /> Back to Courses
      </Link>

      <div className="card" style={{ marginBottom: '28px' }}>
        <div className="page-header" style={{ marginBottom: '8px' }}>
          <div>
            <span className="badge badge-code" style={{ marginBottom: '8px' }}>{course.code}</span>
            <h1 className="page-title">{course.name}</h1>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setIsCourseModalOpen(true)}>
              <Pencil size={15} /> Edit
            </button>
            <button className="btn btn-danger btn-sm" onClick={() => setIsDeleteOpen(true)}>
              <Trash2 size={15} /> Delete
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)' }}>
          <User size={16} />
          <span>Instructor: <strong>{course.instructor}</strong></span>
        </div>

        <p style={{ color: 'var(--text-secondary)', marginTop: '6px' }}>
          {course.description || 'No description provided for this course.'}
        </p>
      </div>

      <div className="page-header">
        <h2>Course Tasks ({courseTasks.length})</h2>
        <button className="btn btn-primary" onClick={() => setIsTaskModalOpen(true)}>
          <Plus size={18} /> Add Task to Course
        </button>
      </div>

      {courseTasks.length === 0 ? (
        <EmptyState
          title="No tasks for this course"
          description="Create a task linked to this course to track deadlines."
        />
      ) : (
        <div className="task-list">
          {courseTasks.map((task) => (
            <div key={task.id} className="task-row">
              <div className="task-main">
                <Link to={`/tasks/${task.id}`} className="task-title-link">
                  {task.title}
                </Link>
                <div className="task-meta">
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
                >
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                <Link to={`/tasks/${task.id}`} className="btn btn-secondary btn-sm">
                  Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <CourseFormModal
        isOpen={isCourseModalOpen}
        initialData={course}
        onSave={(data) => editCourse(course.id, data)}
        onClose={() => setIsCourseModalOpen(false)}
      />

      <TaskFormModal
        isOpen={isTaskModalOpen}
        defaultCourseId={String(course.id)}
        onSave={addTask}
        onClose={() => setIsTaskModalOpen(false)}
      />

      <ConfirmModal
        isOpen={isDeleteOpen}
        title="Delete Course"
        message={`Delete "${course.name}" and all ${courseTasks.length} associated tasks?`}
        onConfirm={handleDeleteCourse}
        onCancel={() => setIsDeleteOpen(false)}
      />
    </div>
  );
}
