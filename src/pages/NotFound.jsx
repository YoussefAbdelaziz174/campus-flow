import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="state-box" style={{ marginTop: '40px' }}>
      <h1 style={{ fontSize: '3.5rem', color: 'var(--primary)' }}>404</h1>
      <h2>Page Not Found</h2>
      <p>The page you are looking for does not exist or has been moved.</p>
      <Link to="/" className="btn btn-primary" style={{ marginTop: '8px' }}>
        <Home size={17} /> Back to Dashboard
      </Link>
    </div>
  );
}
