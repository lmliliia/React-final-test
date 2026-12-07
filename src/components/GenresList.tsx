import { NavLink } from 'react-router-dom';
import type { Genre } from '../models';

interface GenresListProps {
  genres: Genre[];
}

/** Меню жанрів: клік -> /genre/:id */
export default function GenresList({ genres }: GenresListProps) {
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
      <ul className="genres__list">
        {genres.map((genre) => (
          <li key={genre.id}>
            <NavLink to={`/genre/${genre.id}`} className="genres__link">
              {genre.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
