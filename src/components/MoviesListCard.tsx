import { memo, useMemo } from 'react';
import PosterPreview from './PosterPreview';
import StarsRating from './StarsRating';
import MovieInfo from './MovieInfo';
import { mapGenreIds } from '../utils/genres';
import type { Movie } from '../models';

interface MoviesListCardProps {
    movie: Movie;
    genresMap: Record<number, string>;
}

/** Картка фільму: постер, рейтинг, назва, опис, жанри, рік виходу. */
function MoviesListCard({ movie, genresMap }: MoviesListCardProps) {
    const year = movie.release_date ? movie.release_date.slice(0, 4) : '—';

    const genres = useMemo(
        () => mapGenreIds(movie.genre_ids, genresMap),
        [movie.genre_ids, genresMap]
    );

    return (
        <article className="card">
            <PosterPreview path={movie.poster_path} title={movie.title} />

            <div className="card__body">
                <div className="card__meta">
                    <StarsRating value={movie.vote_average} />
                    <span className="card__year">{year}</span>
                </div>

                <MovieInfo
                    movieId={movie.id}
                    title={movie.title}
                    overview={movie.overview}
                    genres={genres}
                />
            </div>
        </article>
    );
}

export default memo(MoviesListCard);
