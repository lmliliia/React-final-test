import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getMovies, searchMovies } from '../api/tmdb';
import { MAX_PAGES } from '../constants';
import type { SortValue } from '../constants';
import type { Movie, RequestStatus } from '../models';
import type { RootState } from './index';

interface MoviesState {
  items: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
  status: RequestStatus;
  error: string | null;
}

export interface FetchMoviesArgs {
  page: number;
  sortBy: SortValue;
  genreId?: string;
  query?: string;
}

interface MoviesPayload {
  items: Movie[];
  page: number;
  totalPages: number;
  totalResults: number;
}

/**
 * Завантажує список фільмів:
 *  - якщо є query — пошук за назвою,
 *  - інакше — discover (із сортуванням і необов'язковим жанром).
 */
export const fetchMovies = createAsyncThunk<MoviesPayload, FetchMoviesArgs>(
  'movies/fetchMovies',
  async ({ page, sortBy, genreId, query }, { signal }) => {
    const data = query
      ? await searchMovies({ query, page }, signal)
      : await getMovies({ page, sortBy, genreId }, signal);

    return {
      items: data.results,
      page: data.page,
      totalPages: Math.min(data.total_pages, MAX_PAGES),
      totalResults: data.total_results,
    };
  }
);

const initialState: MoviesState = {
  items: [],
  page: 1,
  totalPages: 0,
  totalResults: 0,
  status: 'idle',
  error: null,
};

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchMovies.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.items = payload.items;
        state.page = payload.page;
        state.totalPages = payload.totalPages;
        state.totalResults = payload.totalResults;
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        // скасований (застарілий) запит ігноруємо — вже йде новий
        if (action.meta.aborted) return;
        state.status = 'failed';
        state.error = action.error.message ?? 'Unknown error';
      });
  },
});

export default moviesSlice.reducer;

export const selectMovies = (state: RootState) => state.movies;
