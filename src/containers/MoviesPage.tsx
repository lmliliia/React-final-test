import { useCallback, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchMovies, selectMovies } from '../store/moviesSlice';
import { selectGenres, selectGenresMap } from '../store/genresSlice';
import { DEFAULT_SORT, MAX_PAGES, isSortValue } from '../constants';
import type { SortValue } from '../constants';
import { mapGenreIds } from '../utils/genres';
import MoviesList from '../components/MoviesList';
import HeroBanner from '../components/HeroBanner';
import SortSelect from '../components/SortSelect';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import ErrorMessage from '../components/ErrorMessage';

type ParamChanges = Record<string, string | number | null>;

const HERO_LABELS: Record<SortValue, string> = {
  'popularity.desc': '🔥 Now trending',
  'vote_average.desc': '⭐ Top rated',
  'primary_release_date.desc': '🆕 New release',
  'primary_release_date.asc': '🎞 Classic',
  'revenue.desc': '💰 Box office hit',
};

/**
 * Головна сторінка. Увесь стан "що показувати" живе в URL:
 *   /                        — усі фільми
 *   /?page=3&sort=...        — сторінка та сортування
 *   /genre/28                — фільми жанру
 *   /?query=batman           — пошук за назвою
 * Тому посилання можна копіювати, а кнопка "назад" працює як очікується.
 */
export default function MoviesPage() {
  const dispatch = useAppDispatch();
  const { genreId } = useParams<{ genreId: string }>();
  const [searchParams, setSearchParams] = useSearchParams();

  const rawPage = Number(searchParams.get('page'));
  const page = Number.isInteger(rawPage) && rawPage >= 1 ? Math.min(rawPage, MAX_PAGES) : 1;
  const rawSort = searchParams.get('sort');
  const sortBy: SortValue = isSortValue(rawSort) ? rawSort : DEFAULT_SORT;
  const query = (searchParams.get('query') ?? '').trim();
  const isSearch = query.length > 0;

  const { items, totalPages, status, error } = useAppSelector(selectMovies);
  const genres = useAppSelector(selectGenres);
  const genresMap = useAppSelector(selectGenresMap);

  const [attempt, setAttempt] = useState(0); // збільшуємо для "Спробувати ще раз"

  useEffect(() => {
    const request = dispatch(fetchMovies({ page, sortBy, genreId, query }));
    window.scrollTo({ top: 0 });
    // якщо параметри змінились до завершення запиту — скасовуємо старий
    return () => request.abort();
  }, [dispatch, page, sortBy, genreId, query, attempt]);

  const updateParams = useCallback(
      (changes: ParamChanges) => {
        setSearchParams((prev) => {
          const next = new URLSearchParams(prev);
          Object.entries(changes).forEach(([key, value]) => {
            if (value === null) next.delete(key);
            else next.set(key, String(value));
          });
          return next;
        });
      },
      [setSearchParams]
  );

  const handlePageChange = (newPage: number) =>
      updateParams({ page: newPage === 1 ? null : newPage });

  // зміна сортування повертає на першу сторінку
  const handleSortChange = (value: SortValue) =>
      updateParams({ sort: value === DEFAULT_SORT ? null : value, page: null });

  const activeGenre = genres.find((g) => String(g.id) === genreId);
  let title = 'All movies';
  if (isSearch) title = `Search results for “${query}”`;
  else if (genreId) title = activeGenre ? activeGenre.name : 'Genre';

  // банер показуємо на першій сторінці звичайної видачі (не в пошуку)
  const showHero = status === 'succeeded' && !isSearch && page === 1 && items.length > 0;
  const heroMovie = showHero ? items[0] : null;
  const heroGenres = heroMovie ? mapGenreIds(heroMovie.genre_ids, genresMap) : [];
  const listMovies = showHero ? items.slice(1) : items;

  return (
      <section>
        {heroMovie && (
            <HeroBanner movie={heroMovie} genres={heroGenres} label={HERO_LABELS[sortBy]} />
        )}

        <div className="toolbar">
          <h1 className="toolbar__title">{title}</h1>
          {/* пошуковий endpoint TMDB не вміє сортувати, тому в режимі пошуку вимикаємо */}
          <SortSelect value={sortBy} onChange={handleSortChange} disabled={isSearch} />
        </div>

        {status === 'failed' && (
            <ErrorMessage message={error} onRetry={() => setAttempt((n) => n + 1)} />
        )}

        {(status === 'loading' || status === 'idle') && <Loader />}

        {status === 'succeeded' && (
            <>
              <MoviesList movies={listMovies} genresMap={genresMap} />
              <Pagination page={page} totalPages={totalPages} onChange={handlePageChange} />
            </>
        )}
      </section>
  );
}