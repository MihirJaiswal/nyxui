import { NextResponse } from "next/server";
import { ScanError } from "@/lib/site-score/fetch-site";
import { scanSite } from "@/lib/site-score/scan";

export const dynamic = "force-dynamic";

/** Scores a public website: GET /api/score?site=example.com */
export async function GET(request: Request): Promise<NextResponse> {
  const site = new URL(request.url).searchParams.get("site") ?? "";
  const headers = { "Cache-Control": "no-store" };
  if (site.length > 500)
    return NextResponse.json(
      { error: "That address is too long." },
      { status: 400, headers },
    );
  try {
    return NextResponse.json(await scanSite(site, request.headers), {
      headers,
    });
  } catch (error) {
    if (error instanceof ScanError)
      return NextResponse.json(
        { error: error.message },
        { status: 422, headers },
      );
    console.error("[score] scan failed", error);
    return NextResponse.json(
      { error: "Something went wrong while scoring that site." },
      { status: 500, headers },
    );
  }
}
