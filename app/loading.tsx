export default function Loading() {
  return (
    <div className="gutter py-20" role="status" aria-label="Loading">
      <div className="h-16 w-2/3 max-w-lg animate-pulse bg-mist" />
      <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="aspect-4/5 animate-pulse bg-mist" />
        ))}
      </div>
    </div>
  );
}
