export function PageSkeleton() {
  return (
    <div className="animate-pulse" aria-busy="true" aria-label="Loading">
      <div className="bg-gradient-to-b from-lavender to-white">
        <div className="container-x space-y-5 pb-20 pt-14">
          <div className="h-4 w-40 rounded bg-brand-100" />
          <div className="h-12 w-3/4 max-w-2xl rounded-xl bg-brand-100" />
          <div className="h-5 w-2/3 max-w-xl rounded bg-brand-100/70" />
          <div className="h-5 w-1/2 max-w-md rounded bg-brand-100/70" />
        </div>
      </div>
      <div className="container-x grid gap-6 py-16 sm:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-48 rounded-2xl bg-brand-50" />
        ))}
      </div>
    </div>
  );
}
