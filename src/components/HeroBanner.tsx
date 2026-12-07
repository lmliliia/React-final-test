import { Link, useLocation } from 'react-router-dom';
import GenreBadge from './GenreBadge';
import StarsRating from './StarsRating';
import { imageUrl } from '../api/tmdb';
import type { Genre, Movie, MovieLocationState } from '../models';

interface HeroBannerProps {
  movie: Movie;
  genres: Genre[];
  label: string;
}

/** Великий банер вгорі списку: головний фільм поточної видачі. */
export default function HeroBanner({ movie, genres, label }: HeroBannerProps) {
  const location = useLocation();
  const state: MovieLocationState = { from: `${location.pathname}${location.search}` };
  const backdrop = imageUrl(movie.backdrop_path ?? movie.poster_path, 'w1280');

  return (
    <section
      className="hero"
      style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
    >
      <div className="hero__overlay">
        <span className="hero__label">{label}</span>

        {genres.length > 0 && (
          <div className="hero__badges">
            {genres.map((genre) => (
              <GenreBadge key={genre.id} id={genre.id} name={genre.name} />
            ))}
          </div>
        )}

        <h2 className="hero__title">{movie.title}</h2>
        <p className="hero__description">{movie.overview || 'No description available.'}</p>

        <div className="hero__actions">
          <Link to={`/movie/${movie.id}`} state={state} className="btn btn--primary">
            ▶ View details
          </Link>
          <StarsRating value={movie.vote_average} />
        </div>
      </div>
    </section>
  );
}
