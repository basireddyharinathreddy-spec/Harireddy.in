import { NextResponse } from "next/server";
import {
  getStaffCookieName,
  getStaffSession,
  signStaffToken,
  validateStaffCredentials,
} from "@/lib/staffAuth";

export async function GET() {
  const session = await getStaffSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, email: session.email });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      email?: string;
      password?: string;
    };
    const email = typeof body.email === "string" ? body.email : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!validateStaffCredentials(email, password)) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Invalid credentials or staff authentication environment variables are not configured.",
        },
        { status: 401 }
      );
    }

    const token = signStaffToken({
      email: email.trim(),
      exp: Date.now() + 1000 * 60 * 60 * 12,
    });

    const response = NextResponse.json({ ok: true, email: email.trim() });
    response.cookies.set(getStaffCookieName(), token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return response;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process login." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(getStaffCookieName(), "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
