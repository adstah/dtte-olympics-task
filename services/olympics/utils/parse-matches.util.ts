import {
  EventUnitEntry,
  ResultItem,
  ResultPeriod,
  PlayByPlayPeriod,
  MatchResultResponse,
} from "@/services/olympics/types/stacy-football-match.type";
import {
  FootyScoresScorer,
  FootyScoresLineup,
  FootyScoresPlayer,
  FootyScoresMatch,
} from "@/services/olympics/types/footy-score-match.type";

const STATUS_MAP: Record<string, string> = {
  FINISHED: "FT",
  RUNNING: "LIVE",
  SCHEDULED: "NS",
  CANCELLED: "CAN",
  POSTPONED: "PST",
};

function getEueValue(entries: EventUnitEntry[], code: string): string | null {
  return entries.find((e) => e.eue_code === code)?.eue_value ?? null;
}

function extractCity(locationDescription: string): string {
  const parts = locationDescription.split(",");
  return parts.length > 1
    ? parts[parts.length - 1].trim()
    : locationDescription;
}

function resolveHomeAway(
  items: ResultItem[]
): { home: ResultItem; away: ResultItem } | null {
  let home: ResultItem | undefined;
  let away: ResultItem | undefined;

  for (const item of items) {
    const side = getEueValue(item.eventUnitEntries, "HOME_AWAY");
    if (side === "HOME") home = item;
    if (side === "AWAY") away = item;
  }

  if (!home || !away) return null;
  return { home, away };
}

function getPeriodScore(
  periods: ResultPeriod[],
  pCode: string
): { home: number; away: number } {
  const period = periods.find((p) => p.p_code === pCode);
  return {
    home: period ? parseInt(period.home.score, 10) : 0,
    away: period ? parseInt(period.away.score, 10) : 0,
  };
}

function buildAthleteNameMap(
  items: ResultItem[]
): Map<string, { name: string; teamCode: string }> {
  const map = new Map<string, { name: string; teamCode: string }>();
  for (const item of items) {
    for (const athlete of item.teamAthletes ?? []) {
      map.set(athlete.participantCode, {
        name: athlete.athlete.TVName,
        teamCode: item.teamCode,
      });
    }
  }
  return map;
}

function parseMinute(when: string): number | string {
  const clean = when?.replace("'", "").trim();
  const match = clean?.match(/^(\d+)\s*\+(\d+)$/);
  if (match) return `${match[1]}+${match[2]}`;
  const num = parseInt(clean, 10);
  return isNaN(num) ? when : num;
}

function extractScorers(
  playByPlay: PlayByPlayPeriod[],
  athleteMap: Map<string, { name: string; teamCode: string }>,
  teamCodeToName: Map<string, string>
): FootyScoresScorer[] {
  const scorers: FootyScoresScorer[] = [];

  for (const period of playByPlay) {
    for (const action of period.actions) {
      const isGoal =
        (action.pbpa_Action === "SHOT" && action.pbpa_Result === "GOAL") ||
        (action.pbpa_Action === "PEN" && action.pbpa_Result === "GOAL");

      if (!isGoal || !action.competitors) continue;

      let scorerName: string | null = null;
      let assistName: string | undefined = undefined;
      let teamName: string | null = null;

      for (const competitor of action.competitors) {
        for (const athlete of competitor.athletes ?? []) {
          const info = athleteMap.get(athlete.pbpat_code);
          if (athlete.pbpat_role === "SCR" && info) {
            scorerName = info.name;
            teamName = teamCodeToName.get(info.teamCode) ?? info.teamCode;
          }
          if (athlete.pbpat_role === "ASSIST" && info) {
            assistName = info.name || undefined;
          }
        }
      }

      if (scorerName && teamName) {
        scorers.push({
          team: teamName,
          player: scorerName,
          minute: parseMinute(action.pbpa_When),
          assist: assistName || undefined,
          type: action.pbpa_Action === "PEN" ? "penalty" : "open_play",
        });
      }
    }
  }

  return scorers.sort((a, b) => {
    const minuteA =
      typeof a.minute === "number" ? a.minute : parseInt(String(a.minute), 10);
    const minuteB =
      typeof b.minute === "number" ? b.minute : parseInt(String(b.minute), 10);
    return minuteA - minuteB;
  });
}

function buildLineup(item: ResultItem): FootyScoresLineup {
  const formation = getEueValue(item.eventUnitEntries, "FORMATION");
  const headCoach = item.teamCoaches?.find(
    (c) => c.function.functionCode === "COACH"
  );

  const startingXI: FootyScoresPlayer[] = [];
  const bench: FootyScoresPlayer[] = [];

  for (const athlete of item.teamAthletes ?? []) {
    const isStarter = athlete.eventUnitEntries.some(
      (e) => e.eue_code === "STARTER" && e.eue_value === "Y"
    );
    const position =
      athlete.eventUnitEntries.find(
        (e) => e.eue_code === "POSITION" && e.eue_pos === "1"
      )?.eue_value ?? "??";

    const player: FootyScoresPlayer = {
      name: athlete.athlete.TVName,
      number: parseInt(athlete.bib, 10),
      position,
    };

    if (isStarter) {
      startingXI.push(player);
    } else {
      bench.push(player);
    }
  }

  return {
    team: item.participant.name,
    formation,
    coach: headCoach ? headCoach.coach.name : null,
    startingXI: startingXI.sort((a, b) => a.number - b.number),
    bench: bench.sort((a, b) => a.number - b.number),
  };
}

export function parseMatchResult(
  res: MatchResultResponse
): FootyScoresMatch | null {
  const { results } = res;
  const sides = resolveHomeAway(results.items);
  if (!sides) return null;

  const totalScore = getPeriodScore(results.periods, "TOT");
  const halfTimeScore = getPeriodScore(results.periods, "H1");

  const athleteMap = buildAthleteNameMap(results.items);
  const teamCodeToName = new Map<string, string>();
  for (const item of results.items) {
    teamCodeToName.set(item.teamCode, item.participant.name);
  }

  return {
    _id: results.eventUnitCode,
    competition: {
      name: "Olympic Games Football",
      season: "Paris 2024",
      round: results.eventUnit.longDescription,
    },
    venue: {
      name: results.schedule.venue.description,
      city: extractCity(results.schedule.location.description),
    },
    kickoff: results.schedule.startDate,
    status:
      STATUS_MAP[results.schedule.status.code] ?? results.schedule.status.code,
    teams: {
      home: sides.home.participant.name,
      away: sides.away.participant.name,
    },
    score: {
      home: totalScore.home,
      away: totalScore.away,
      halfTime: {
        home: halfTimeScore.home,
        away: halfTimeScore.away,
      },
    },
    scorers: extractScorers(results.playByPlay, athleteMap, teamCodeToName),
    lineups: {
      home: buildLineup(sides.home),
      away: buildLineup(sides.away),
    },
  };
}
