/**
 * Loading skeleton — shown while a page's data is on its way.
 * Never a frozen screen: every route has a loading.tsx that renders this.
 */
export default function LoadingState({ label = "Loading…" }: { label?: string }) {
  return (
    <div aria-busy="true" aria-live="polite" className="animate-pulse">
      <div className="h-4 w-48 rounded bg-stone-200" />
      <div className="mt-6 h-10 w-3/4 rounded bg-stone-200" />
      <div className="mt-3 h-4 w-1/2 rounded bg-stone-200" />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-40 rounded-2xl border-2 border-stone-200 bg-white" />
        ))}
      </div>
      <p className="sr-only">{label}</p>
    </div>
  );
}
