export default function PostSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex flex-col gap-3 animate-pulse">
      {/* Book row */}
      <div className="flex items-center gap-3">
        <div className="w-20 h-28 rounded-lg bg-gray-200 flex-shrink-0" />
        <div className="flex flex-col gap-2 flex-1">
          <div className="h-4 w-3/4 rounded bg-gray-200" />
          <div className="h-5 w-16 rounded-full bg-gray-200" />
          <div className="h-4 w-20 rounded bg-gray-200" />
        </div>
      </div>

      {/* "สั่งโดย" */}
      <div className="h-3.5 w-36 rounded bg-gray-200" />

      {/* Status badge */}
      <div className="h-6 w-24 rounded-full bg-gray-200" />

      {/* Select + Save button */}
      <div className="flex items-center gap-2">
        <div className="h-9 w-36 rounded-lg bg-gray-200" />
        <div className="h-9 w-20 rounded-lg bg-gray-200" />
      </div>
    </div>
  );
}
