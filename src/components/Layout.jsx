import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, BookOpen, CheckSquare, User, GraduationCap, CheckCircle2, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { LoadingState, ErrorState } from './StatusStates';

export default function Layout() {
  const { profile, loading, error, toast, refreshData } = useApp();

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <GraduationCap size={26} />
          <span>Campus Flow</span>
        </div>

        <nav className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </NavLink>
          <NavLink to="/courses" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <BookOpen size={19} />
            <span>Courses</span>
          </NavLink>
          <NavLink to="/tasks" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <CheckSquare size={19} />
            <span>Tasks</span>
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            <User size={19} />
            <span>Profile & Settings</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <strong>{profile.name || 'Student'}</strong>
          <span>{profile.major || 'University Student'}</span>
        </div>
      </aside>

      <main className="main-content">
        {loading ? (
          <LoadingState message="Connecting to Campus Flow API..." />
        ) : error ? (
          <ErrorState message={error} onRetry={refreshData} />
        ) : (
          <Outlet />
        )}
      </main>

      {toast && (
        <div className={`toast ${toast.type === 'error' ? 'toast-error' : 'toast-success'}`}>
          {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
