"use client";

import { Button } from "@/components/ui/button";

export default function MatchesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div>
      <p>Failed to load matches: {error.message}</p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
