import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Loader from './components/Loader';
import ErrorBoundary from './components/ErrorBoundary';
import MoviesPage from './containers/MoviesPage';
import NotFoundPage from './containers/NotFoundPage';

// сторінка фільму вантажиться окремим чанком (code splitting)
const MovieDetailsPage = lazy(() => import('./containers/MovieDetailsPage'));

export default function App() {
  return (
    <div className="app">
      <Sidebar />

      <div className="content">
        <Header />
        <main className="main">
          <ErrorBoundary>
            <Suspense fallback={<Loader />}>
              <Routes>
                <Route path="/" element={<MoviesPage />} />
                <Route path="/genre/:genreId" element={<MoviesPage />} />
                <Route path="/movie/:movieId" element={<MovieDetailsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>
      </div>
    </div>
  );
}
