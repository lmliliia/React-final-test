# 🎬 FILMINARIUM

Контрольна робота з React: застосунок **FILMINARIUM** — каталог фільмів на базі [TMDB API](https://developers.themoviedb.org/3).
Список фільмів, жанри, пошук за назвою, сортування, пагінація та окрема сторінка фільму.

## Скріншоти

Головна сторінка:

![Головна сторінка](appends/home.png)

Сторінка фільму:

![Сторінка фільму](appends/movie-details.png)

## Стек

- **TypeScript** (strict) + React 18 + Vite
- React Router 6 (роутинг, стан сторінки зберігається в URL)
- Axios (сервісний шар з interceptors: токен, мова, обробка помилок)
- Context API (`UserContext` + `useMemo`)
- Redux Toolkit + React Redux (`createAsyncThunk`, селектори, типізовані хуки `useAppDispatch` / `useAppSelector`)
- Типи моделей (`src/models`) замість PropTypes, `React.lazy` + `Suspense`, `memo`, `useMemo`, `useCallback`, власний хук `useDebounce`, `ErrorBoundary`

## Redux

Redux (Redux Toolkit) використовується для всього стану даних із API:

| Slice (`src/store/`) | Що зберігає | Асинхронна дія (thunk) |
| --- | --- | --- |
| `moviesSlice.ts` | список фільмів, поточна сторінка, кількість сторінок, `status`, `error` | `fetchMovies` (усі фільми, пошук, сортування, фільтр по жанру) |
| `genresSlice.ts` | список жанрів | `fetchGenres` |
| `movieDetailsSlice.ts` | окремий фільм з акторами | `fetchMovieDetails` |

- Store створюється в `src/store/index.ts` (`configureStore`) і підключається в `main.tsx` через `<Provider>`.
- Контейнери `MoviesPage` та `MovieDetailsPage` відправляють дії через `useAppDispatch` і читають дані через `useAppSelector` (типізовані хуки з `src/store/hooks.ts`; типи `RootState` / `AppDispatch` беруться зі store).
- Кожен запит має стани `loading` / `succeeded` / `failed`, за якими показуються лоадер, список або помилка.

## Запуск проєкту

Потрібен Node.js 18+.

```bash
git clone <https://github.com/lmliliia/React-final-test>
cd <React-final-test>
npm install
npm run dev
```

Відкрити в браузері адресу з консолі (зазвичай <http://localhost:5173>).

Інші команди:

```bash
npm run build     # перевірка типів (tsc) + продакшн-збірка в dist/
npm run preview   # локальний перегляд збірки
```

## API Key

Токен вже лежить у тестовому env-файлі **`.env`** у корені проєкту (він навмисно закомічений)

```env
VITE_TMDB_TOKEN=your_tmdb_read_access_token_here
VITE_TMDB_LANGUAGE=en-US
```

Це **API Read Access Token** (тільки читання), він передається в заголовку `Authorization: Bearer …` (див. `src/api/client.ts`).
Якщо потрібно використати інший токен — замініть значення в `.env` і перезапустіть `npm run dev`.

## Макет

Розташування елементів взято за концепцією макета з Dribbble
[Movie Streaming Platform Website](https://dribbble.com/shots/26845026-Movie-Streaming-Platform-Website-Next-Gen-Entertainment):
ліва панель з логотипом і навігацією по жанрах, зверху пошук і блок користувача, великий банер із головним фільмом
(«Now trending», жанри, опис, кнопка), нижче сітка карток фільмів у темно-фіолетовій темі.
Це реалізація концепції (власні стилі, без копіювання зображень макета), а не точна копія.

## Сторінки та URL

| URL | Що там |
| --- | --- |
| `/` | Головна: усі фільми (`/discover/movie`), картки, пагінація, сортування, список жанрів |
| `/?page=3` | Третя сторінка списку |
| `/?sort=vote_average.desc` | Сортування (популярність, рейтинг, новіші, старіші, збори) |
| `/genre/:genreId` (напр. `/genre/28`) | Фільми обраного жанру. Працюють також `?page=` і `?sort=` |
| `/?query=batman` | Результати пошуку за назвою або її частиною (`/search/movie`) |
| `/movie/:movieId` (напр. `/movie/550`) | Сторінка фільму: постер, фон, рейтинг, жанри, опис, дата виходу, тривалість, бюджет, збори, акторський склад |
| будь-який інший | Сторінка 404 |

### Як це працює для користувача

- **Банер** на першій сторінці показує перший фільм видачі; кнопка «View details» відкриває його сторінку.
- **Клік по картці фільму** відкриває `/movie/:id`. Через `Link state` (state forward) передається адреса списку, тому кнопка «Back to list» повертає саме на ту сторінку / пошук / жанр, звідки користувач прийшов.
- **Клік по бейджу жанру** (на картці чи на сторінці фільму) або по жанру в лівому меню відкриває `/genre/:id`.
- **Пошук** у шапці: результати з'являються через 0.5 с після введення (debounce) або по Enter. Очищення поля повертає на `/`.
- **Сортування** недоступне в режимі пошуку — пошуковий endpoint TMDB його не підтримує.
- **Пагінація** з вікном сторінок (`1 … 4 5 [6] 7 8 … 500`); TMDB віддає максимум 500 сторінок.
- Усе (сторінка, сортування, жанр, пошук) зберігається в URL, тому посилання можна копіювати, а кнопки «назад/вперед» працюють.

## Структура проєкту

```
src/
├── api/client.ts               # налаштований Axios: baseURL, interceptors (токен, мова, помилки)
├── api/tmdb.ts                 # service layer: getMovies, searchMovies, getGenres, getMovieDetails
├── models/                     # TypeScript-типи: Movie, MovieDetails, Genre, PaginatedResponse...
├── constants/index.ts          # MAX_PAGES, варіанти сортування, тип SortValue
├── store/                      # Redux: moviesSlice, genresSlice, movieDetailsSlice, hooks.ts
├── context/UserContext.tsx     # Context API: поточний користувач + хук useUser
├── hooks/useDebounce.ts
├── components/
│   ├── Sidebar.tsx             # ліва панель: логотип + меню жанрів (GenresList)
│   ├── Header.tsx              # верхня панель: пошук, UserInfo
│   ├── HeroBanner.tsx          # банер із головним фільмом видачі
│   ├── UserInfo.tsx            # захардкоджене коло з ініціалами та ім'я
│   ├── MoviesList.tsx          # рендерить MoviesListCard
│   ├── MoviesListCard.tsx      # картка з усією інформацією про фільм
│   ├── PosterPreview.tsx       # зображення фільму
│   ├── StarsRating.tsx         # власні зірки (рейтинг 0–10 -> 5 зірок з дробовим заповненням)
│   ├── MovieInfo.tsx           # назва, опис, бейджі
│   ├── GenreBadge.tsx          # бейдж жанру (посилання)
│   ├── GenresList.tsx          # меню жанрів
│   ├── SortSelect.tsx, Pagination.tsx
│   └── Loader.tsx, ErrorMessage.tsx, ErrorBoundary.tsx
├── containers/
│   ├── MoviesPage.tsx          # основний контейнер
│   ├── MovieDetailsPage.tsx    # розширений опис (lazy-завантаження)
│   └── NotFoundPage.tsx
├── App.tsx, main.tsx, styles.css, vite-env.d.ts
```

## Що з курсу використано

| Тема | Де |
| --- | --- |
| Компоненти, `children`, `map` | `components/`, `ErrorBoundary`, списки карток/жанрів |
| `useState`, `useEffect`, State lift | `MoviesPage`, `Header` |
| Service layer, Axios, `.env` | `api/client.ts`, `api/tmdb.ts`, `.env` |
| Router: basic, dynamic routes, state forward | `App.tsx`, `MovieInfo.tsx`, `MovieDetailsPage.tsx` |
| Pagination | `components/Pagination.tsx` |
| `memo`, `useCallback`, `useMemo` | `MoviesListCard`, `MoviesPage`, `Pagination`, `UserContext` |
| Custom hooks | `useDebounce`, `useUser`, `useAppDispatch` / `useAppSelector` |
| Context API (+ `useMemo`) | `context/UserContext.tsx` |
| Redux Toolkit, `createAsyncThunk` | `store/` |
| TypeScript | весь проєкт |

## Нотатки про API

- У Postman-колекції пошук ішов на `/search/keyword`, але він повертає **ключові слова**, а не фільми.
  Для пошуку за назвою використано `/search/movie?query=…`.
- Для «Top rated» додається `vote_count.gte=300`, інакше нагорі опиняються фільми з одним голосом;
  для «Newest first» — `primary_release_date.lte=сьогодні`, щоб не показувати ще не випущені фільми.
- Застарілі запити скасовуються (`AbortController` через `createAsyncThunk`), тому швидке перемикання сторінок/жанрів не дає «гонки» відповідей.
