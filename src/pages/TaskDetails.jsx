import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Pencil, Trash2, Calendar, BookOpen } from 'lucide-react';
import { useApp } from '../context/AppContext';
import TaskFormModal from '../components/TaskFormModal';
import ConfirmModal from '../components/ConfirmModal';
import { EmptyState } from '../components/StatusStates';
import { getStatusBadgeClass, getPriorityBadgeClass } from '../utils/helpers';

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, courses, editTask, changeTaskStatus, removeTask } = useApp();

  const task = tasks.find((t) => String(t.id) === String(id));
  const course = task ? courses.find((c) => String(c.id) === String(task.courseId)) : null;

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  if (!task) {
    return (
      <EmptyState
        title="Task not found"
        description="The task you are looking for does not exist or has been deleted."
        action={
          <Link to="/tasks" className="btn btn-primary">
            Back to Tasks
          </Link>
        }
      />
    );
  }

  const handleDeleteTask = async () => {
    await removeTask(task.id);
    navigate('/tasks');
  };

  return (
    <div>
      <Link to="/tasks" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
        <ArrowLeft size={17} /> Back to Tasks
      </Link>

      <div className="card">
        <div className="page-header" style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className={getPriorityBadgeClass(task.priority)}>{task.priority} Priority</span>
            <span className={getStatusBadgeClass(task.status)}>{task.status}</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => setIsEditOpen(true)}>
              <Pencil size={15} /> Edit
            </button>
            <button className="btn btn-danger btn-sm" onClick={() => setIsDeleteOpen(true)}>
              <Trash2 size={15} /> Delete
            </button>
          </div>
        </div>

        <h1 className="page-title">{task.title}</h1>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', color: 'var(--text-secondary)', marginTop: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <BookOpen size={16} />
            {course ? (
              <Link to={`/courses/${course.id}`} style={{ color: 'var(--primary)', fontWeight: 600 }}>
                {course.code} - {course.name}
              </Link>
            ) : (
              <span>Unassigned Course</span>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Calendar size={16} />
            <span>Due Date: <strong>{task.dueDate}</strong></span>
          </div>
        </div>

        <div style={{ padding: '16px', backgroundColor: 'var(--bg-subtle)', borderRadius: '8px', marginTop: '10px' }}>
          <h4 style={{ marginBottom: '6px' }}>Description</h4>
          <p style={{ color: 'var(--text-secondary)' }}>
            {task.description || 'No description provided for this task.'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '12px', paddingTop: '16px', borderTop: '1px solid var(--border-color)' }}>
          <span className="form-label">Update Status:</span>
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
        </div>
      </div>

      <TaskFormModal
        isOpen={isEditOpen}
        initialData={task}
        onSave={(data) => editTask(task.id, data)}
        onClose={() => setIsEditOpen(false)}
      />

      <ConfirmModal
        isOpen={isDeleteOpen}
        title="Delete Task"
        message={`Are you sure you want to delete "${task.title}"?`}
        onConfirm={handleDeleteTask}
        onCancel={() => setIsDeleteOpen(false)}
      />
    </div>
  );
}
