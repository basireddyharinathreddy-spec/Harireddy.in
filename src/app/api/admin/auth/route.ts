import { NextResponse } from "next/server";
import {
  getAdminCookieName,
  getAdminSession,
  signSessionToken,
  validateAdminCredentials,
} from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, user: session });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };

    const email = typeof body.email === "string" ? body.email : "";
    const password = typeof body.password === "string" ? body.password : "";

    const result = validateAdminCredentials(email, password);
    if (!result.ok) {
      return NextResponse.json(
        { ok: false, error: "Invalid administrator email or password." },
        { status: 401 }
      );
    }

    const token = signSessionToken({
      email: email.trim(),
      role: result.role,
      fullName: result.fullName,
      exp: Date.now() + 1000 * 60 * 60 * 12,
    });

    const response = NextResponse.json({
      ok: true,
      user: {
        email: email.trim(),
        role: result.role,
        fullName: result.fullName,
      },
    });

    response.cookies.set(getAdminCookieName(), token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });

    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Authentication error." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.delete(getAdminCookieName());
  return response;
}
