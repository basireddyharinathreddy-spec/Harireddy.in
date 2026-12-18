import { NextResponse } from "next/server";
import { getAdminSession, readAdminStore } from "@/lib/adminAuth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const store = await readAdminStore();
  return NextResponse.json({ logs: store.logs });
}
