import { randomBytes } from "crypto";
import { NextResponse } from "next/server";
import {
  appendAdminLog,
  getAdminSession,
  hashPassword,
  hasRole,
  readAdminStore,
  writeAdminStore,
  type AdminRole,
} from "@/lib/adminAuth";

const VALID_ROLES: AdminRole[] = ["SUPER_ADMIN", "CONTENT_MANAGER", "ENQUIRY_MANAGER"];

export async function GET() {
  const session = await getAdminSession();
  if (!hasRole(session, ["SUPER_ADMIN"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const store = await readAdminStore();
  const safeUsers = store.users.map(({ passwordHash: _omit, ...rest }) => rest);
  return NextResponse.json({ users: safeUsers });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["SUPER_ADMIN"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = (await request.json()) as {
      email?: string;
      name?: string;
      role?: AdminRole;
      password?: string;
    };

    const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";
    const role = body.role;

    if (!email || !name || !password || password.length < 8 || !role || !VALID_ROLES.includes(role)) {
      return NextResponse.json(
        { error: "Valid name, email, role, and password (min 8 chars) are required." },
        { status: 400 }
      );
    }

    const store = await readAdminStore();
    if (store.users.some((u) => u.email.toLowerCase() === email)) {
      return NextResponse.json({ error: "An admin with this email already exists." }, { status: 409 });
    }

    const newUser = {
      id: `adm_${randomBytes(6).toString("hex")}`,
      email,
      name,
      role,
      passwordHash: hashPassword(password),
      active: true,
      createdAt: new Date().toISOString(),
    };

    store.users.push(newUser);
    await writeAdminStore(store);
    await appendAdminLog(session!, "ADMIN_USER_CREATE", email, `Role: ${role}`);

    const { passwordHash: _omit, ...safeUser } = newUser;
    return NextResponse.json({ ok: true, user: safeUser }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to create admin user." }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!hasRole(session, ["SUPER_ADMIN"])) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const body = (await request.json()) as { id?: string; active?: boolean };
    if (!body.id || typeof body.active !== "boolean") {
      return NextResponse.json({ error: "Invalid payload." }, { status: 400 });
    }

    const store = await readAdminStore();
    const user = store.users.find((u) => u.id === body.id);
    if (!user) {
      return NextResponse.json({ error: "Admin user not found." }, { status: 404 });
    }
    if (user.id === session!.userId && !body.active) {
      return NextResponse.json({ error: "You cannot deactivate your own account." }, { status: 400 });
    }

    user.active = body.active;
    await writeAdminStore(store);
    await appendAdminLog(
      session!,
      "ADMIN_USER_UPDATE",
      user.email,
      `Active set to ${body.active}`
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to update admin user." }, { status: 500 });
  }
}
