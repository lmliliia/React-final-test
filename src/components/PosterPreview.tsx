import { imageUrl } from '../api/tmdb';

interface PosterPreviewProps {
  path: string | null;
  title: string;
  size?: string;
}

export default function PosterPreview({ path, title, size = 'w342' }: PosterPreviewProps) {
  const src = imageUrl(path, size);

  return (
    <div className="poster">
      {src ? (
        <img className="poster__img" src={src} alt={`${title} poster`} loading="lazy" />
      ) : (
        <div className="poster__placeholder">No poster</div>
      )}
    </div>
  );
}
