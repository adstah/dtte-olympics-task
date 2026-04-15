import { FootyScoresMatch } from "@/services/olympics/types/footy-score-match.type";

export function sortMatchesByKickoff(
  matches: FootyScoresMatch[]
): FootyScoresMatch[] {
  return [...matches].sort((a, b) => {
    const timeDiff =
      new Date(a.kickoff).getTime() - new Date(b.kickoff).getTime();
    if (timeDiff !== 0) return timeDiff;
    return a._id.localeCompare(b._id);
  });
}
