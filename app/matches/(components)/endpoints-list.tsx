import { Accordion } from "@/components/ui/accordion";
import { olympicsService } from "@/services/olympics/olympics.service";
import { EndpointsListItem } from "./endpoints-list-item";
import { Button } from "@/components/ui/button";
import { DownloadIcon } from "lucide-react";

export const EndpointsList = async () => {
  const matches = await olympicsService.getFootballMatches();

  if (!matches?.length) {
    return <div>No matches found</div>;
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div className="flex flex-row gap-4 items-center">
        Download all matches:
        <Button render={<a href="/api/matches/export" />} nativeButton={false}>
          <DownloadIcon className="w-4 h-4" />
          JSON
        </Button>
      </div>
      <Accordion className="w-full">
        {matches.map((match) => (
          <EndpointsListItem key={match._id} match={match} />
        ))}
      </Accordion>
    </div>
  );
};
