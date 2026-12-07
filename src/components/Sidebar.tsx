import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import GenresList from './GenresList';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchGenres, selectGenres } from '../store/genresSlice';

/** Ліва панель: логотип і навігація по жанрах (на всіх сторінках). */
export default function Sidebar() {
  const dispatch = useAppDispatch();
  const genres = useAppSelector(selectGenres);

  useEffect(() => {
    dispatch(fetchGenres());
  }, [dispatch]);

  return (
    <aside className="sidebar">
      <Link to="/" className="sidebar__logo">
        <span className="sidebar__logo-icon" aria-hidden="true">
          ▶
        </span>
        <span>FILMINARIUM</span>
      </Link>

      <GenresList genres={genres} />
    </aside>
  );
}
