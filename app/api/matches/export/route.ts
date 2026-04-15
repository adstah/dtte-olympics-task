import { olympicsService } from "@/services/olympics/olympics.service";

export async function GET() {
  const matches = await olympicsService.getFootballMatches();
  const body = JSON.stringify(
    matches.map((match) => ({ ...match, _id: undefined })),
    null,
    2
  );

  return new Response(body, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": 'attachment; filename="matches.json"',
      "Cache-Control": "no-store",
    },
  });
}
