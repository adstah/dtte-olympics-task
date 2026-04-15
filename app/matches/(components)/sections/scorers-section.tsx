import { FootyScoresScorer } from "@/services/olympics/types/footy-score-match.type";

export const ScorersSection = ({
  scorers,
}: {
  scorers: FootyScoresScorer[];
}) => {
  return (
    <section>
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Goals
      </h4>
      <ul className="space-y-1 text-sm">
        {scorers.map((s, i) => (
          <li key={i} className="flex items-baseline gap-2">
            <span className="w-10 shrink-0 text-right font-mono text-muted-foreground">
              {s.minute}&apos;
            </span>
            <span>
              {s.player}
              {s.type === "penalty" && (
                <span className="ml-1 text-muted-foreground">(pen)</span>
              )}
            </span>
            {s.assist && (
              <span className="text-muted-foreground">ast. {s.assist}</span>
            )}
            <span className="text-xs text-muted-foreground">{s.team}</span>
          </li>
        ))}
      </ul>
    </section>
  );
};
