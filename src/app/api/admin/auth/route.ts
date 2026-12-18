import { NextResponse } from "next/server";
import {
  appendAdminLog,
  checkLoginRateLimit,
  clearLoginRateLimit,
  ensureBootstrapSuperAdmin,
  getAdminCookieName,
  getAdminSession,
  recordFailedLogin,
  signAdminToken,
  verifyPassword,
  writeAdminStore,
} from "@/lib/adminAuth";

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({
    authenticated: true,
    user: {
      userId: session.userId,
      email: session.email,
      name: session.name,
      role: session.role,
    },
  });
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  const rate = checkLoginRateLimit(ip);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: `Too many login attempts. Please try again in ${rate.retryAfterSec ?? 60} seconds.`,
      },
      { status: 429 }
    );
  }

  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { ok: false, error: "Email and password are required." },
        { status: 400 }
      );
    }

    const store = await ensureBootstrapSuperAdmin();
    const user = store.users.find((u) => u.email.toLowerCase() === email);

    if (!user || !user.active || !verifyPassword(password, user.passwordHash)) {
      console.warn("[AdminAuth] 401 login rejected", {
        hasEnvEmail: Boolean(process.env.ADMIN_EMAIL?.trim()),
        hasEnvPassword: Boolean(process.env.ADMIN_PASSWORD),
        userFound: Boolean(user),
        userActive: user?.active ?? false,
        passwordMatched: user ? verifyPassword(password, user.passwordHash) : false,
      });
      recordFailedLogin(ip);
      return NextResponse.json(
        { ok: false, error: "Invalid administrator credentials." },
        { status: 401 }
      );
    }

    clearLoginRateLimit(ip);
    user.lastLoginAt = new Date().toISOString();
    try {
      await writeAdminStore(store);
    } catch {
      // Ignore write errors on read-only serverless filesystems
    }

    const session = {
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      exp: Date.now() + 1000 * 60 * 60 * 8, // 8 hours
    };

    const token = signAdminToken(session);
    try {
      await appendAdminLog(session, "LOGIN", "Admin Portal", "Administrator signed in");
    } catch {
      // Ignore log write errors on read-only serverless filesystems
    }

    const response = NextResponse.json({
      ok: true,
      user: {
        userId: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    });

    response.cookies.set(getAdminCookieName(), token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });

    return response;
  } catch (err) {
    console.error("Admin login error:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to process login. Check server configuration." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  const session = await getAdminSession();
  if (session) {
    try {
      await appendAdminLog(session, "LOGOUT", "Admin Portal", "Administrator signed out");
    } catch {
      // Ignore log write errors on read-only serverless filesystems
    }
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(getAdminCookieName(), "", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  });
  return response;
}
