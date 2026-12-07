import { Link } from 'react-router-dom';
import type { Genre } from '../models';

/** Бейдж жанру; клік відкриває видачу фільмів цього жанру. */
export default function GenreBadge({ id, name }: Genre) {
  return (
    <Link to={`/genre/${id}`} className="badge">
      {name}
    </Link>
  );
}
