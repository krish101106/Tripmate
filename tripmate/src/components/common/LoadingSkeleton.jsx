export default function LoadingSkeleton() {
  return (
    <div
      role="status"
      className="wrap-page my-12 h-72 rounded-2xl bg-mist motion-safe:animate-pulse"
    >
      <span className="sr-only">Loading</span>
    </div>
  );
}
