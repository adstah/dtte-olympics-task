import { ScheduleListResponse } from "@/services/olympics/types/stacy-football-match.type";

export function extractMatchCodes(response: ScheduleListResponse): string[] {
  return response.schedules
    .filter(
      (s) =>
        s.code &&
        !s.code.includes("VICT") &&
        Array.isArray(s.start) &&
        s.start.length > 0
    )
    .map((s) => s.code);
}
