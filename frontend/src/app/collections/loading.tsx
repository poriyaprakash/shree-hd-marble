export default function Loading() {
  return (
    <main className="shop py-16" aria-busy="true">
      <p role="status">Loading materials…</p>
      <div className="stone-grid mt-8">
        {[1, 2, 3].map((k) => (
          <div
            className="aspect-square bg-beige motion-safe:animate-pulse"
            key={k}
          />
        ))}
      </div>
    </main>
  );
}
