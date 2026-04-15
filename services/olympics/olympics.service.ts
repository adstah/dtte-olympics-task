import { FootyScoresMatch } from "@/services/olympics/types/footy-score-match.type";
import { buildMatchDetailsUrl } from "@/services/olympics/utils/build-match-details-url.util";
import { extractMatchCodes } from "@/services/olympics/utils/extract-match-codes.util";
import { parseMatchResult } from "@/services/olympics/utils/parse-matches.util";
import { sortMatchesByKickoff } from "@/services/olympics/utils/sort-matches.util";

const BASE_API_URL = "https://stacy.olympics.com";
const FOOTBALL_MATCHES_JSON_URL = `${BASE_API_URL}/OG2024/data/SCH_StartList~comp=OG2024~disc=FBL~lang=ENG.json`;

let cachedMatches: FootyScoresMatch[] | null = null;

async function getFootballMatches(): Promise<FootyScoresMatch[]> {
  if (cachedMatches) {
    return cachedMatches;
  }

  const response = await fetch(FOOTBALL_MATCHES_JSON_URL).then((res) =>
    res.json()
  );

  const matchCodes = extractMatchCodes(response);
  const matchDetailsUrls = matchCodes.map((code) => buildMatchDetailsUrl(code));

  const matchDetailsResponses = await Promise.all(
    matchDetailsUrls.map((url) =>
      fetch(`${BASE_API_URL}${url}`).then((res) => res.json())
    )
  );

  const matches = sortMatchesByKickoff(
    matchDetailsResponses
      .map((res) => parseMatchResult(res))
      .filter((match) => match !== null)
  );

  cachedMatches = matches;
  return matches;
}

export const olympicsService = {
  getFootballMatches,
};
