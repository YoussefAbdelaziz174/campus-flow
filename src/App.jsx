import { Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import CoursesList from './pages/CoursesList';
import CourseDetails from './pages/CourseDetails';
import TasksList from './pages/TasksList';
import TaskDetails from './pages/TaskDetails';
import Profile from './pages/Profile';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <AppProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="courses" element={<CoursesList />} />
          <Route path="courses/:id" element={<CourseDetails />} />
          <Route path="tasks" element={<TasksList />} />
          <Route path="tasks/:id" element={<TaskDetails />} />
          <Route path="profile" element={<Profile />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AppProvider>
  );
}
