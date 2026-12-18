import { NextResponse } from "next/server";
import { appendAdminLog, getAdminSession, hasRole } from "@/lib/adminAuth";
import { readDatabase, writeDatabase } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const db = await readDatabase();
  return NextResponse.json({
    colleges: db.colleges || [],
    courses: db.courses || [],
  });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["SUPER_ADMIN", "CONTENT_MANAGER"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      id?: string;
      short_description?: string;
      location?: string;
      status?: "published" | "draft";
    };

    if (!body.id) {
      return NextResponse.json({ error: "College ID is required." }, { status: 400 });
    }

    const db = await readDatabase();
    const idx = db.colleges.findIndex((c) => c.id === body.id);
    if (idx === -1) {
      return NextResponse.json({ error: "College not found." }, { status: 404 });
    }

    const current = db.colleges[idx];
    db.colleges[idx] = {
      ...current,
      ...(typeof body.short_description === "string"
        ? { short_description: body.short_description.trim() }
        : {}),
      ...(typeof body.location === "string" ? { location: body.location.trim() } : {}),
      ...(body.status === "published" || body.status === "draft"
        ? { status: body.status }
        : {}),
      updated_at: new Date().toISOString(),
    };

    await writeDatabase(db);
    await appendAdminLog(
      session!,
      "COLLEGE_UPDATE",
      current.name,
      `Updated college record (${body.id})`
    );

    return NextResponse.json({ ok: true, college: db.colleges[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update college." }, { status: 500 });
  }
}
