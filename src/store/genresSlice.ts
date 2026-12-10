import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { getGenres } from '../api/tmdb';
import type { Genre, RequestStatus } from '../models';
import type { RootState } from './index';

interface GenresState {
  items: Genre[];
  status: RequestStatus;
  error: string | null;
}

export const fetchGenres = createAsyncThunk<Genre[], void, { state: { genres: GenresState } }>(
  'genres/fetchGenres',
  async (_, { signal }) => {
    const data = await getGenres(signal);
    return data.genres;
  },
  {
    // жанри не змінюються — вантажимо один раз
    condition: (_, { getState }) => {
      const { status } = getState().genres;
      return status === 'idle' || status === 'failed';
    },
  }
);

const initialState: GenresState = { items: [], status: 'idle', error: null };

const genresSlice = createSlice({
  name: 'genres',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGenres.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchGenres.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.items = payload;
      })
      .addCase(fetchGenres.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Unknown error';
      });
  },
});

export default genresSlice.reducer;

export const selectGenres = (state: RootState) => state.genres.items;
export const selectGenresStatus = (state: RootState) => state.genres.status;
export const selectGenresError = (state: RootState) => state.genres.error;
/** { [id]: name } для швидкого пошуку назви жанру за id */
export const selectGenresMap = createSelector([selectGenres], (genres) =>
  Object.fromEntries(genres.map((g) => [g.id, g.name])) as Record<number, string>
);
