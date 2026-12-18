/** Shown while a filtered directory page streams in on first load */
export default function Loading() {
  return (
    <div className="page-container pt-40 pb-28" aria-busy="true">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="h-80 animate-pulse rounded-2xl border border-sand-200 bg-white shadow-card" />
        ))}
      </div>
    </div>
  );
}
