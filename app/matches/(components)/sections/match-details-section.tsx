import { Label } from "@/components/ui-custom/label";
import { FootyScoresMatch } from "@/services/olympics/types/footy-score-match.type";

interface MatchDetailsSectionProps {
  match: FootyScoresMatch;
}

export const MatchDetailsSection = ({ match }: MatchDetailsSectionProps) => {
  const kickoff = new Date(match.kickoff);
  const dateLabel = kickoff.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
  const timeLabel = kickoff.toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <section className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm">
      <Label>Competition</Label>
      <span>
        {match.competition.name} — {match.competition.season}
      </span>
      <Label>Round</Label>
      <span>{match.competition.round}</span>
      <Label>Venue</Label>
      <span>
        {match.venue.name}, {match.venue.city}
      </span>
      <Label>Kickoff</Label>
      <span>
        {dateLabel} · {timeLabel}
      </span>
      <Label>Score</Label>
      <span>
        {match.score.home}–{match.score.away}
        <span className="ml-2 text-muted-foreground">
          (HT {match.score.halfTime.home}–{match.score.halfTime.away})
        </span>
      </span>
    </section>
  );
};
