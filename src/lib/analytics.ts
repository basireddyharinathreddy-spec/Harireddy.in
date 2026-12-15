import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export interface PageViewEvent {
  id: string;
  sessionId: string;
  path: string;
  collegeSlug?: string;
  courseName?: string;
  deviceType: "mobile" | "desktop";
  trafficSource: string;
  timestamp: string;
}

export interface AnalyticsSummary {
  totalPageViews: number;
  uniqueSessions: number;
  mobileViews: number;
  desktopViews: number;
  topPages: Array<{ path: string; views: number }>;
  topColleges: Array<{ slug: string; views: number }>;
  topCourses: Array<{ course: string; views: number }>;
  trafficSources: Array<{ source: string; views: number }>;
  recentViews: PageViewEvent[];
}

const IS_SERVERLESS = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
);
const DATA_DIR = IS_SERVERLESS
  ? path.join("/tmp", ".myra_data")
  : path.join(process.cwd(), ".data");
const ANALYTICS_FILE = path.join(DATA_DIR, "myra_analytics.json");

async function readEvents(): Promise<PageViewEvent[]> {
  try {
    const raw = await readFile(ANALYTICS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PageViewEvent[]) : [];
  } catch {
    return [];
  }
}

async function writeEvents(events: PageViewEvent[]): Promise<void> {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(
      ANALYTICS_FILE,
      JSON.stringify(events.slice(-2000), null, 2),
      "utf8"
    );
  } catch (err) {
    console.error("Analytics write skipped:", err);
  }
}

export async function recordPageView(
  input: Omit<PageViewEvent, "id" | "timestamp">
): Promise<void> {
  const events = await readEvents();
  events.push({
    ...input,
    id: `pv-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
  });
  await writeEvents(events);
}

export async function getAnalyticsSummary(
  fromDate?: string,
  toDate?: string
): Promise<AnalyticsSummary> {
  const all = await readEvents();
  const filtered = all.filter((e) => {
    const day = e.timestamp.slice(0, 10);
    if (fromDate && day < fromDate) return false;
    if (toDate && day > toDate) return false;
    return true;
  });

  const sessions = new Set<string>();
  const pageMap = new Map<string, number>();
  const collegeMap = new Map<string, number>();
  const courseMap = new Map<string, number>();
  const sourceMap = new Map<string, number>();
  let mobileViews = 0;
  let desktopViews = 0;

  for (const ev of filtered) {
    sessions.add(ev.sessionId);
    if (ev.deviceType === "mobile") mobileViews++;
    else desktopViews++;

    pageMap.set(ev.path, (pageMap.get(ev.path) || 0) + 1);
    if (ev.collegeSlug) {
      collegeMap.set(ev.collegeSlug, (collegeMap.get(ev.collegeSlug) || 0) + 1);
    }
    if (ev.courseName) {
      courseMap.set(ev.courseName, (courseMap.get(ev.courseName) || 0) + 1);
    }
    const src = ev.trafficSource || "Direct";
    sourceMap.set(src, (sourceMap.get(src) || 0) + 1);
  }

  const sortDesc = <T extends { views: number }>(arr: T[]) =>
    arr.sort((a, b) => b.views - a.views);

  return {
    totalPageViews: filtered.length,
    uniqueSessions: sessions.size,
    mobileViews,
    desktopViews,
    topPages: sortDesc(
      Array.from(pageMap.entries()).map(([p, views]) => ({ path: p, views }))
    ).slice(0, 10),
    topColleges: sortDesc(
      Array.from(collegeMap.entries()).map(([slug, views]) => ({
        slug,
        views,
      }))
    ).slice(0, 10),
    topCourses: sortDesc(
      Array.from(courseMap.entries()).map(([course, views]) => ({
        course,
        views,
      }))
    ).slice(0, 10),
    trafficSources: sortDesc(
      Array.from(sourceMap.entries()).map(([source, views]) => ({
        source,
        views,
      }))
    ).slice(0, 10),
    recentViews: filtered.slice(-25).reverse(),
  };
}
