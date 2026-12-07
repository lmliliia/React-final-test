export default function Loader() {
  return (
    <div className="loader" role="status" aria-live="polite">
      <span className="loader__spinner" />
      <span>Loading…</span>
    </div>
  );
}
