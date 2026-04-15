import { olympicsService } from "@/services/olympics/olympics.service";
import { NextResponse } from "next/server";

// Note: not really used, but technically could be useful for fetching all matches at once through API
export async function GET() {
  const matches = await olympicsService.getFootballMatches();
  return NextResponse.json(matches);
}
