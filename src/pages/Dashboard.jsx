import { Link } from 'react-router-dom';
import { BookOpen, CheckSquare, Clock, CheckCircle2, ListTodo, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getStatusBadgeClass, getPriorityBadgeClass } from '../utils/helpers';

export default function Dashboard() {
  const { courses, tasks, profile } = useApp();

  const todoCount = tasks.filter((t) => t.status === 'To Do').length;
  const inProgressCount = tasks.filter((t) => t.status === 'In Progress').length;
  const completedCount = tasks.filter((t) => t.status === 'Completed').length;

  // Upcoming deadlines: incomplete tasks sorted by earliest dueDate
  const upcomingTasks = [...tasks]
    .filter((t) => t.status !== 'Completed')
    .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    .slice(0, 4);

  // Recently updated tasks: sorted by updatedAt descending
  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0))
    .slice(0, 4);

  const getCourseCode = (courseId) => {
    const course = courses.find((c) => String(c.id) === String(courseId));
    return course ? course.code : 'General';
  };

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back, {profile.name?.split(' ')[0] || 'Student'}!</h1>
          <p className="page-subtitle">Here is an overview of your courses, tasks, and upcoming deadlines.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link to="/courses" className="btn btn-secondary">
            Manage Courses
          </Link>
          <Link to="/tasks" className="btn btn-primary">
            View All Tasks
          </Link>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="card stat-card">
          <div>
            <div className="stat-label">Total Courses</div>
            <div className="stat-value">{courses.length}</div>
          </div>
          <div className="stat-icon">
            <BookOpen size={22} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-label">Total Tasks</div>
            <div className="stat-value">{tasks.length}</div>
          </div>
          <div className="stat-icon">
            <CheckSquare size={22} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-label">To Do</div>
            <div className="stat-value">{todoCount}</div>
          </div>
          <div className="stat-icon">
            <ListTodo size={22} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-label">In Progress</div>
            <div className="stat-value">{inProgressCount}</div>
          </div>
          <div className="stat-icon">
            <Clock size={22} />
          </div>
        </div>

        <div className="card stat-card">
          <div>
            <div className="stat-label">Completed</div>
            <div className="stat-value">{completedCount}</div>
          </div>
          <div className="stat-icon">
            <CheckCircle2 size={22} />
          </div>
        </div>
      </div>

      {/* Upcoming Deadlines & Recently Updated */}
      <div className="two-col-grid">
        <section className="card">
          <div className="page-header" style={{ marginBottom: '8px' }}>
            <h3>Upcoming Deadlines</h3>
            <Link to="/tasks" style={{ color: 'var(--primary)', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              All Tasks <ArrowRight size={15} />
            </Link>
          </div>

          {upcomingTasks.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No pending deadlines. Great job!</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {upcomingTasks.map((task) => (
                <Link
                  key={task.id}
                  to={`/tasks/${task.id}`}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{task.title}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {getCourseCode(task.courseId)} • Due {task.dueDate}
                    </div>
                  </div>
                  <span className={getPriorityBadgeClass(task.priority)}>{task.priority}</span>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section className="card">
          <div className="page-header" style={{ marginBottom: '8px' }}>
            <h3>Recently Updated Tasks</h3>
            <Link to="/tasks" style={{ color: 'var(--primary)', fontSize: '0.88rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
              Manage <ArrowRight size={15} />
            </Link>
          </div>

          {recentTasks.length === 0 ? (
            <p style={{ color: 'var(--text-secondary)' }}>No tasks created yet.</p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {recentTasks.map((task) => (
                <Link
                  key={task.id}
                  to={`/tasks/${task.id}`}
                  style={{
                    padding: '12px',
                    borderRadius: '8px',
                    backgroundColor: 'var(--bg-subtle)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600 }}>{task.title}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {getCourseCode(task.courseId)} • Due {task.dueDate}
                    </div>
                  </div>
                  <span className={getStatusBadgeClass(task.status)}>{task.status}</span>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
