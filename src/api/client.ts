import axios from 'axios';

const TOKEN = import.meta.env.VITE_TMDB_TOKEN;
const LANGUAGE = import.meta.env.VITE_TMDB_LANGUAGE || 'en-US';

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

/** Єдиний налаштований екземпляр Axios для всіх запитів до TMDB. */
export const apiClient = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  headers: { accept: 'application/json' },
});

// Запит: додаємо токен авторизації та мову до кожного запиту
apiClient.interceptors.request.use((config) => {
  if (!TOKEN) {
    throw new Error('Не знайдено VITE_TMDB_TOKEN. Створіть файл .env з токеном (див. README).');
  }
  config.headers.set('Authorization', `Bearer ${TOKEN}`);
  config.params = { language: LANGUAGE, ...config.params };
  return config;
});

// Відповідь: перетворюємо помилки Axios на зрозумілі повідомлення
apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    // скасований запит (abort) — не помилка для користувача
    if (axios.isCancel(error)) return Promise.reject(error);

    if (axios.isAxiosError<{ status_message?: string }>(error)) {
      const message = error.response
        ? error.response.data?.status_message ?? `Помилка TMDB API (${error.response.status})`
        : 'Немає зв’язку із сервером. Перевірте інтернет.';
      return Promise.reject(new Error(message));
    }

    return Promise.reject(error);
  }
);
