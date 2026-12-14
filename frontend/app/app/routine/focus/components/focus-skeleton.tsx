import { Skeleton } from "@/components/ui/skeleton";

export function FocusSkeleton() {
  return (
    <div className="flex flex-col items-center justify-center h-full">
      <Skeleton className="w-[260px] h-[260px] rounded-full" />
      <Skeleton className="w-[200px] h-6 mt-4 rounded" />
      <Skeleton className="w-[150px] h-4 mt-2 rounded" />
    </div>
  );
}
