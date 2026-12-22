import { LoaderCircle } from "lucide-react";
export default function Loading() {
  return (
    <p role="status" className="flex gap-3 items-center justify-center py-24">
      <LoaderCircle className="animate-spin text-lime" />
      Loading workouts…
    </p>
  );
}
