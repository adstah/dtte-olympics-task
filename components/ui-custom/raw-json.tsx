import { FootyScoresMatch } from "@/services/olympics/types/footy-score-match.type";

interface RawJsonProps {
  data: FootyScoresMatch;
}

export const RawJson = ({ data: { _id, ...data } }: RawJsonProps) => {
  const dataString = JSON.stringify(data, null, 2);
  return (
    <section>
      <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        Raw JSON
      </h4>
      <pre className="overflow-x-auto rounded-lg border bg-card p-4 font-mono text-xs leading-relaxed text-foreground">
        {dataString}
      </pre>
    </section>
  );
};
