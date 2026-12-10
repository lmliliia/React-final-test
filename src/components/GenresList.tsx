import { NavLink } from 'react-router-dom';
import Loader from './Loader';
import ErrorMessage from './ErrorMessage';
import type { Genre, RequestStatus } from '../models';
interface GenresListProps {
    genres: Genre[];
    status: RequestStatus;
    error: string | null;
    onRetry: () => void;
}

/** Меню жанрів: клік -> /genre/:id */
export default function GenresList({ genres, status, error, onRetry }: GenresListProps) {
  return (
    <nav className="genres" aria-label="Genres">
      <h2 className="genres__title">Browse</h2>
      <ul className="genres__list">
        <li>
          <NavLink to="/" end className="genres__link">
            All movies
          </NavLink>
        </li>
      </ul>

      <h2 className="genres__title">Genres</h2>
        {status === 'failed' && <ErrorMessage message={error} onRetry={onRetry} />}
        {(status === 'idle' || status === 'loading') && <Loader />}
        {status === 'succeeded' && (
            <ul className="genres__list">
                {genres.map((genre) => (
                    <li key={genre.id}>
                        <NavLink to={`/genre/${genre.id}`} className="genres__link">
                            {genre.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
        )}
    </nav>
  );
}
