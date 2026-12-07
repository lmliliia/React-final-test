import { apiClient, IMAGE_BASE_URL } from './client';
import { DEFAULT_SORT } from '../constants';
import type { SortValue } from '../constants';
import type {
  GenresResponse,
  Movie,
  MovieDetails,
  PaginatedResponse,
} from '../models';

// Service layer: усі запити до TMDB в одному місці.

type Params = Record<string, string | number | boolean | undefined>;

export interface GetMoviesParams {
  page?: number;
  sortBy?: SortValue;
  genreId?: string;
}

/** Усі фільми (discover) + сортування + фільтр по жанру */
export async function getMovies(
  { page = 1, sortBy = DEFAULT_SORT, genreId }: GetMoviesParams = {},
  signal?: AbortSignal
): Promise<PaginatedResponse<Movie>> {
  const params: Params = {
    page,
    sort_by: sortBy,
    include_adult: false,
    with_genres: genreId,
  };

  // без цього в топ рейтингу потрапляють фільми з одним голосом
  if (sortBy === 'vote_average.desc') params['vote_count.gte'] = 300;
  // без цього "найновіші" — це ще не вийшли фільми
  if (sortBy === 'primary_release_date.desc') {
    params['primary_release_date.lte'] = new Date().toISOString().slice(0, 10);
  }
  // без цього "найстаріші" — це фільми без дати/голосів
  if (sortBy === 'primary_release_date.asc') params['vote_count.gte'] = 50;

  const { data } = await apiClient.get<PaginatedResponse<Movie>>('/discover/movie', {
    params,
    signal,
  });
  return data;
}

/** Пошук фільмів за назвою чи її частиною (/search/movie, а не /search/keyword) */
export async function searchMovies(
  { query, page = 1 }: { query: string; page?: number },
  signal?: AbortSignal
): Promise<PaginatedResponse<Movie>> {
  const { data } = await apiClient.get<PaginatedResponse<Movie>>('/search/movie', {
    params: { query, page, include_adult: false },
    signal,
  });
  return data;
}

export async function getGenres(signal?: AbortSignal): Promise<GenresResponse> {
  const { data } = await apiClient.get<GenresResponse>('/genre/movie/list', { signal });
  return data;
}

/** Окремий фільм + акторський склад */
export async function getMovieDetails(id: string, signal?: AbortSignal): Promise<MovieDetails> {
  const { data } = await apiClient.get<MovieDetails>(`/movie/${id}`, {
    params: { append_to_response: 'credits' },
    signal,
  });
  return data;
}

export function imageUrl(path: string | null, size = 'w342'): string | null {
  return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}
