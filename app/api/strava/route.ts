import { NextRequest, NextResponse } from "next/server";

const STRAVA_CLIENT_ID = process.env.STRAVA_CLIENT_ID;
const STRAVA_CLIENT_SECRET = process.env.STRAVA_CLIENT_SECRET;
const STRAVA_REFRESH_TOKEN = process.env.STRAVA_REFRESH_TOKEN;

async function getAccessToken(): Promise<string | null> {
  if (!STRAVA_CLIENT_ID || !STRAVA_CLIENT_SECRET || !STRAVA_REFRESH_TOKEN) {
    return null;
  }
  try {
    const res = await fetch("https://www.strava.com/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: STRAVA_CLIENT_ID,
        client_secret: STRAVA_CLIENT_SECRET,
        refresh_token: STRAVA_REFRESH_TOKEN,
        grant_type: "refresh_token",
      }),
    });
    const data = await res.json();
    return data.access_token ?? null;
  } catch {
    return null;
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") ?? "activities";

  const accessToken = await getAccessToken();
  if (!accessToken) {
    return NextResponse.json({ error: "Strava not configured", mock: true }, { status: 200 });
  }

  try {
    if (type === "athlete") {
      const res = await fetch("https://www.strava.com/api/v3/athlete", {
        headers: { Authorization: `Bearer ${accessToken}` },
        next: { revalidate: 3600 },
      });
      const data = await res.json();
      return NextResponse.json(data);
    }

    if (type === "stats") {
      const athleteRes = await fetch("https://www.strava.com/api/v3/athlete", {
        headers: { Authorization: `Bearer ${accessToken}` },
        next: { revalidate: 3600 },
      });
      const athlete = await athleteRes.json();
      const statsRes = await fetch(
        `https://www.strava.com/api/v3/athletes/${athlete.id}/stats`,
        {
          headers: { Authorization: `Bearer ${accessToken}` },
          next: { revalidate: 3600 },
        }
      );
      const stats = await statsRes.json();
      return NextResponse.json(stats);
    }

    // Default: recent activities
    const perPage = searchParams.get("per_page") ?? "20";
    const res = await fetch(
      `https://www.strava.com/api/v3/athlete/activities?per_page=${perPage}`,
      {
        headers: { Authorization: `Bearer ${accessToken}` },
        next: { revalidate: 1800 },
      }
    );
    const activities = await res.json();
    return NextResponse.json(activities);
  } catch (err) {
    return NextResponse.json({ error: "Strava fetch failed" }, { status: 500 });
  }
}
