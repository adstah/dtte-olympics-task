import { olympicsService } from "@/services/olympics/olympics.service";
import { NextRequest } from "next/server";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const matches = await olympicsService.getFootballMatches();
  const match = matches.find((match) => match._id === id);
  if (!match) {
    return new Response("Match not found", { status: 404 });
  }
  const body = JSON.stringify({ ...match, _id: undefined }, null, 2);
  return new Response(body, {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${match._id}.json"`,
      "Cache-Control": "no-store",
    },
  });
}
