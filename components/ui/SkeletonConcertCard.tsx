export default function SkeletonConcertCard() {
  return (
    <div className="rounded-2xl border border-base-300/80 bg-base-100 p-4 md:p-6 shadow-lg space-y-4">
      <div className="skeleton h-6 w-3/4" />
      <div className="skeleton h-4 w-1/2" />
      <div className="skeleton h-3 w-full" />
      <div className="grid grid-cols-2 gap-3">
        <div className="skeleton h-12 w-full rounded-lg" />
        <div className="skeleton h-12 w-full rounded-lg" />
        <div className="skeleton h-12 w-full rounded-lg" />
        <div className="skeleton h-12 w-full rounded-lg" />
      </div>
    </div>
  );
}
