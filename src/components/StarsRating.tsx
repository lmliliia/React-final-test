const STARS = '★★★★★';

interface StarsRatingProps {
  /** Рейтинг TMDB від 0 до 10 */
  value?: number;
  showValue?: boolean;
}

/**
 * Рейтинг TMDB (0–10) у вигляді 5 зірок з дробовим заповненням.
 * Власна реалізація, без сторонніх бібліотек.
 */
export default function StarsRating({ value = 0, showValue = true }: StarsRatingProps) {
  const rating = Math.min(10, Math.max(0, Number(value) || 0));
  const percent = (rating / 10) * 100;

  return (
    <div className="stars" role="img" aria-label={`Rating ${rating.toFixed(1)} out of 10`}>
      <span className="stars__track" aria-hidden="true">
        <span className="stars__row">{STARS}</span>
        <span className="stars__row stars__row--filled" style={{ width: `${percent}%` }}>
          {STARS}
        </span>
      </span>
      {showValue && <span className="stars__value">{rating.toFixed(1)}</span>}
    </div>
  );
}
