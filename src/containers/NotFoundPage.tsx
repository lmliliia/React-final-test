import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="empty">
      <h1>404</h1>
      <p>Page not found.</p>
      <Link to="/" className="btn">
        Go to all movies
      </Link>
    </div>
  );
}
