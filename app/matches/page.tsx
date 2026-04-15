import { Suspense } from "react";
import { EndpointsList } from "./(components)/endpoints-list";
import { EndpointsListSkeleton } from "./(components)/endpoints-list-skeleton";

export default function MatchesPage() {
  return (
    <div className="flex flex-1 flex-col">
      <h1 className="mb-6 text-2xl font-bold">Football Matches</h1>
      <Suspense fallback={<EndpointsListSkeleton />}>
        <EndpointsList />
      </Suspense>
    </div>
  );
}
