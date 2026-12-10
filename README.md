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
- Redux Toolkit + React Redux (`createAsyncThunk`, селектори, типізовані хуки `useAppDispatch` / `useAppSelector`)
- Типи моделей (`src/models`) замість PropTypes, `React.lazy` + `Suspense`, `memo`, `useMemo`, `useCallback`, власний хук `useDebounce`, `ErrorBoundary`

## Redux

Redux (Redux Toolkit) використовується для всього стану даних із API:

| Slice (`src/store/`) | Що зберігає | Асинхронна дія (thunk) |
| --- | --- | --- |
| `moviesSlice.ts` | список фільмів, поточна сторінка, кількість сторінок, `status`, `error` | `fetchMovies` (усі фільми, пошук, сортування, фільтр по жанру) |
| `genresSlice.ts` | список жанрів, `status`, `error` | `fetchGenres` |
| `movieDetailsSlice.ts` | окремий фільм з акторами | `fetchMovieDetails` |

- Store створюється в `src/store/index.ts` (`configureStore`) і підключається в `main.tsx` через `<Provider>`.
- Контейнери `MoviesPage` та `MovieDetailsPage` відправляють дії через `useAppDispatch` і читають дані через `useAppSelector` (типізовані хуки з `src/store/hooks.ts`; типи `RootState` / `AppDispatch` беруться зі store).
- Кожен запит має стани `loading` / `succeeded` / `failed`, за якими показуються лоадер, список або помилка.

## Запуск проєкту

Потрібен Node.js 18+.

```bash
git clone https://github.com/lmliliia/React-final-test.git
cd React-final-test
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
- **Помилка завантаження жанрів** показується в лівому меню разом із кнопкою «Try again», яка повторює