import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getMovieDetails } from '../api/tmdb';
import type { MovieDetails, RequestStatus } from '../models';
import type { RootState } from './index';

interface MovieDetailsState {
  item: MovieDetails | null;
  status: RequestStatus;
  error: string | null;
}

export const fetchMovieDetails = createAsyncThunk<MovieDetails, string>(
  'movieDetails/fetchMovieDetails',
  (id, { signal }) => getMovieDetails(id, signal)
);

const initialState: MovieDetailsState = { item: null, status: 'idle', error: null };

const movieDetailsSlice = createSlice({
  name: 'movieDetails',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovieDetails.pending, (state) => {
        state.status = 'loading';
        state.error = null;
        state.item = null;
      })
      .addCase(fetchMovieDetails.fulfilled, (state, { payload }) => {
        state.status = 'succeeded';
        state.item = payload;
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.status = 'failed';
        state.error = action.error.message ?? 'Unknown error';
      });
  },
});

export default movieDetailsSlice.reducer;

export const selectMovieDetails = (state: RootState) => state.movieDetails;
