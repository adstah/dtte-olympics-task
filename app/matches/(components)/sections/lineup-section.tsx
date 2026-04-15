import { FootyScoresLineup } from "@/services/olympics/types/footy-score-match.type";

export const LineupSection = ({
  lineup,
  side,
}: {
  lineup: FootyScoresLineup;
  side: string;
}) => {
  return (
    <section>
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {side} — {lineup.team}
        {lineup.formation && (
          <span className="ml-1 font-normal">({lineup.formation})</span>
        )}
      </h4>
      {lineup.coach && (
        <p className="mb-2 text-xs text-muted-foreground">
          Coach: {lineup.coach}
        </p>
      )}
      <div className="space-y-0.5 text-sm">
        {lineup.startingXI.map((p) => (
          <div key={p.number} className="flex items-baseline gap-2">
            <span className="w-6 shrink-0 text-right font-mono text-muted-foreground">
              {p.number}
            </span>
            <span>{p.name}</span>
            <span className="text-xs text-muted-foreground">{p.position}</span>
          </div>
        ))}
      </div>
      {lineup.bench.length > 0 && (
        <>
          <p className="mt-3 mb-1 text-xs font-medium text-muted-foreground">
            Bench
          </p>
          <div className="space-y-0.5 text-sm">
            {lineup.bench.map((p) => (
              <div key={p.number} className="flex items-baseline gap-2">
                <span className="w-6 shrink-0 text-right font-mono text-muted-foreground">
                  {p.number}
                </span>
                <span className="text-muted-foreground">{p.name}</span>
                <span className="text-xs text-muted-foreground">
                  {p.position}
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
};
