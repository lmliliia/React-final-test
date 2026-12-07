import { Link, useLocation } from 'react-router-dom';
import GenreBadge from './GenreBadge';
import type { Genre, MovieLocationState } from '../models';

interface MovieInfoProps {
  movieId: number;
  title: string;
  overview?: string;
  genres?: Genre[];
}

/** Назва (label), опис та бейджі жанрів. */
export default function MovieInfo({ movieId, title, overview = '', genres = [] }: MovieInfoProps) {
  const location = useLocation();
  // state forward: запам'ятовуємо, з якого списку (сторінка/пошук/жанр) відкрито фільм
  const state: MovieLocationState = { from: `${location.pathname}${location.search}` };

  return (
    <div className="movie-info">
      {/* stretched-link: вся картка клікабельна, але бейджі лишаються окремими посиланнями */}
      <h3 className="movie-info__title">
        <Link to={`/movie/${movieId}`} state={state} className="stretched-link">
          {title}
        </Link>
      </h3>

      <p className="movie-info__description">{overview || 'No description available.'}</p>

      {genres.length > 0 && (
        <div className="movie-info__badges">
          {genres.map((genre) => (
            <GenreBadge key={genre.id} id={genre.id} name={genre.name} />
          ))}
        </div>
      )}
    </div>
  );
}
