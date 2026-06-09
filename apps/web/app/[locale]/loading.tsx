export default function Loading() {
  return (
    <div
      className="flex min-h-[40vh] items-center justify-center px-6 py-24"
      aria-busy="true"
      aria-label="Loading"
    >
      <div className="h-10 w-10 animate-pulse rounded-full border-2 border-primary border-t-transparent" />
    </div>
  )
}
