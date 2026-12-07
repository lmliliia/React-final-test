export interface Genre {
  id: number;
  name: string;
}

/** Фільм зі списку (discover / search). Жанри тут лише як id. */
export interface Movie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  vote_count: number;
  genre_ids: number[];
}

export interface CastMember {
  cast_id?: number;
  credit_id: string;
  name: string;
  character: string;
}

/** Окремий фільм (/movie/:id) — жанри вже як об'єкти, є деталі й актори. */
export interface MovieDetails extends Omit<Movie, 'genre_ids'> {
  genres: Genre[];
  tagline: string;
  runtime: number | null;
  status: string;
  budget: number;
  revenue: number;
  homepage: string | null;
  credits?: { cast: CastMember[] };
}

export interface PaginatedResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface GenresResponse {
  genres: Genre[];
}
