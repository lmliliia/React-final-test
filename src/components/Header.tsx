import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import UserInfo from './UserInfo';
import useDebounce from '../hooks/useDebounce';

const searchUrl = (query: string) => (query ? `/?query=${encodeURIComponent(query)}` : '/');

/** Верхня панель: пошук за назвою та інформація про користувача. */
export default function Header() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const urlQuery = searchParams.get('query') ?? '';

  const [value, setValue] = useState<string>(urlQuery);
  const debounced = useDebounce(value.trim(), 500);

  // останнє значення, яке ми самі поклали в URL, — щоб не було циклів
  const pushedRef = useRef<string>(urlQuery);

  // ввід -> URL
  useEffect(() => {
    if (debounced === pushedRef.current) return;
    pushedRef.current = debounced;
    navigate(searchUrl(debounced));
  }, [debounced, navigate]);

  // URL -> ввід (кнопки "назад/вперед", клік по логотипу)
  useEffect(() => {
    if (urlQuery === pushedRef.current) return;
    pushedRef.current = urlQuery;
    setValue(urlQuery);
  }, [urlQuery]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = value.trim();
    pushedRef.current = trimmed;
    navigate(searchUrl(trimmed));
  };

  return (
    <header className="topbar">
      <form className="search" role="search" onSubmit={handleSubmit}>
        <svg className="search__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="16.5" y1="16.5" x2="21" y2="21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          className="search__input"
          placeholder="Search for films by title…"
          aria-label="Search movies by title"
          value={value}
          onChange={(e: ChangeEvent<HTMLInputElement>) => setValue(e.target.value)}
        />
      </form>

      <UserInfo />
    </header>
  );
}
