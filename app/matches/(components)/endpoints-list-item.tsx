import { RawJson } from "@/components/ui-custom/raw-json";
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FootyScoresMatch } from "@/services/olympics/types/footy-score-match.type";
import { ScorersSection } from "./sections/scorers-section";
import { LineupSection } from "./sections/lineup-section";
import { MatchDetailsSection } from "./sections/match-details-section";
import { Separator } from "@base-ui/react";
import { Button } from "@/components/ui/button";
import { DownloadIcon } from "lucide-react";
import { EndpointsLiveCompare } from "./endpoints-live-compare";

interface EndpointsListItemProps {
  match: FootyScoresMatch;
}

export const EndpointsListItem = ({ match }: EndpointsListItemProps) => {
  return (
    <AccordionItem value={match._id} className={"odd:bg-muted"}>
      <AccordionTrigger className="px-3 font-mono text-sm">
        <span className="flex items-center gap-3">
          <span className="text-muted-foreground">{match.status}</span>
          <span>/api/matches/{match._id}</span>
          <span className="text-muted-foreground font-sans text-xs">
            {match.teams.home} {match.score.home}–{match.score.away}{" "}
            {match.teams.away}
          </span>
        </span>
      </AccordionTrigger>
      <AccordionContent className="px-3 pl-6 border-l-2 border-l-muted">
        <div className="grid gap-6 py-2">
          <MatchDetailsSection match={match} />
          {match.scorers.length > 0 && (
            <ScorersSection scorers={match.scorers} />
          )}
          <div className="grid gap-6 md:grid-cols-2">
            <LineupSection lineup={match.lineups.home} side="Home" />
            <LineupSection lineup={match.lineups.away} side="Away" />
          </div>
          <Separator className="w-full h-1 bg-muted" />
          <div className="flex flex-row gap-4 items-center">
            Download match:
            <Button
              render={<a href={`/api/matches/${match._id}/export`} />}
              nativeButton={false}
            >
              <DownloadIcon className="w-4 h-4" />
              JSON
            </Button>
          </div>
          <EndpointsLiveCompare match={match} />
          <RawJson data={match} />
        </div>
      </AccordionContent>
    </AccordionItem>
  );
};
