import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchMovieDetails, selectMovieDetails } from '../store/movieDetailsSlice';
import { imageUrl } from '../api/tmdb';
import PosterPreview from '../components/PosterPreview';
import StarsRating from '../components/StarsRating';
import GenreBadge from '../components/GenreBadge';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';
import type { MovieLocationState } from '../models';

const formatRuntime = (minutes: number | null): string | null =>
  minutes ? `${Math.floor(minutes / 60)}h ${minutes % 60}m` : null;

const formatMoney = (value: number): string | null =>
  value ? `$${value.toLocaleString('en-US')}` : null;

/** Сторінка /movie/:movieId — розширений опис фільму. */
export default function MovieDetailsPage() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { movieId } = useParams<{ movieId: string }>();
  const { item: movie, status, error } = useAppSelector(selectMovieDetails);

  useEffect(() => {
    if (!movieId) return undefined;
    const request = dispatch(fetchMovieDetails(movieId));
    window.scrollTo({ top: 0 });
    return () => request.abort();
  }, [dispatch, movieId]);

  // state forward: список, з якого прийшли (сторінка/пошук/жанр). Прямий перехід -> головна
  const locationState = location.state as MovieLocationState | null;
  const backTo = locationState?.from ?? '/';

  if (status === 'failed') {
    return (
      <>
        <Link to={backTo} className="btn">
          ← Back to list
        </Link>
        <ErrorMessage
          message={error}
          onRetry={movieId ? () => dispatch(fetchMovieDetails(movieId)) : undefined}
        />
      </>
    );
  }

  const isCurrentMovie = movie !== null && String(movie.id) === movieId;
  if (status !== 'succeeded' || !movie || !isCurrentMovie) return <Loader />;

  const backdrop = imageUrl(movie.backdrop_path, 'w1280');
  const cast = (movie.credits?.cast ?? []).slice(0, 8);
  const facts: Array<[string, string | null | undefined]> = [
    ['Release date', movie.release_date],
    ['Runtime', formatRuntime(movie.runtime)],
    ['Status', movie.status],
    ['Budget', formatMoney(movie.budget)],
    ['Revenue', formatMoney(movie.revenue)],
    ['Votes', movie.vote_count ? movie.vote_count.toLocaleString('en-US') : null],
  ];
  const visibleFacts = facts.filter(([, value]) => Boolean(value));

  return (
    <article className="details">
      <Link to={backTo} className="btn">
        ← Back to list
      </Link>

      <div
        className="details__hero"
        style={backdrop ? { backgroundImage: `url(${backdrop})` } : undefined}
      >
        <div className="details__hero-overlay">
          <div className="details__poster">
            <PosterPreview path={movie.poster_path} title={movie.title} size="w500" />
          </div>

          <div className="details__main">
            <h1 className="details__title">{movie.title}</h1>
            {movie.tagline && <p className="details__tagline">{movie.tagline}</p>}

            <StarsRating value={movie.vote_average} />

            <div className="movie-info__badges">
              {movie.genres.map((genre) => (
                <GenreBadge key={genre.id} id={genre.id} name={genre.name} />
              ))}
            </div>

            <h2 className="details__heading">Overview</h2>
            <p>{movie.overview || 'No description available.'}</p>
          </div>
        </div>
      </div>

      <div className="details__columns">
        <section>
          <h2 className="details__heading">Details</h2>
          <dl className="facts">
            {visibleFacts.map(([label, value]) => (
              <div key={label} className="facts__row">
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          {movie.homepage && (
            <p>
              <a href={movie.homepage} target="_blank" rel="noreferrer">
                Official website ↗
              </a>
            </p>
          )}
        </section>

        {cast.length > 0 && (
          <section>
            <h2 className="details__heading">Cast</h2>
            <ul className="cast">
              {cast.map((person) => (
                <li key={person.cast_id ?? person.credit_id} className="cast__item">
                  <strong>{person.name}</strong>
                  {person.character && <span> as {person.character}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </article>
  );
}
