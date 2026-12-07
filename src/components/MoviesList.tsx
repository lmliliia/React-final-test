import MoviesListCard from './MoviesListCard';
import type { Movie } from '../models';

interface MoviesListProps {
  movies: Movie[];
  genresMap?: Record<number, string>;
}

const EMPTY_MAP: Record<number, string> = {};

/** Список карток. */
export default function MoviesList({ movies, genresMap = EMPTY_MAP }: MoviesListProps) {
  if (movies.length === 0) {
    return <p className="empty">Nothing found. Try another search or filter.</p>;
  }

  return (
      <ul className="movies-list">
        {movies.map((movie) => (
            <li key={movie.id}>
              <MoviesListCard movie={movie} genresMap={genresMap} />
            </li>
        ))}
      </ul>
  );
}
