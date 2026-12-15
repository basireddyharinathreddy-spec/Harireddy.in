import { NextResponse } from "next/server";
import { recordPageView } from "@/lib/analytics";

interface TrackPayload {
  sessionId?: unknown;
  path?: unknown;
  collegeSlug?: unknown;
  courseName?: unknown;
  deviceType?: unknown;
  trafficSource?: unknown;
}

function clean(value: unknown, max = 200): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as TrackPayload;
    const sessionId = clean(body.sessionId, 80);
    const reqPath = clean(body.path, 200);
    if (!sessionId || !reqPath) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const collegeSlug = clean(body.collegeSlug, 120) || undefined;
    const courseName = clean(body.courseName, 160) || undefined;
    const deviceType = body.deviceType === "mobile" ? "mobile" : "desktop";
    const trafficSource = clean(body.trafficSource, 120) || "Direct";

    await recordPageView({
      sessionId,
      path: reqPath,
      collegeSlug,
      courseName,
      deviceType,
      trafficSource,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
