import { createHmac, randomBytes, scryptSync, timingSafeEqual } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import { cookies } from "next/headers";
import path from "path";

export type AdminRole = "SUPER_ADMIN" | "CONTENT_MANAGER" | "ENQUIRY_MANAGER";

export interface AdminUserRecord {
  id: string;
  email: string;
  name: string;
  role: AdminRole;
  passwordHash: string;
  active: boolean;
  createdAt: string;
  lastLoginAt?: string;
}

export interface AdminActivityLog {
  id: string;
  timestamp: string;
  adminEmail: string;
  adminRole: AdminRole;
  action: string;
  target: string;
  details?: string;
}

interface AdminStore {
  users: AdminUserRecord[];
  logs: AdminActivityLog[];
}

export interface AdminSession {
  userId: string;
  email: string;
  name: string;
  role: AdminRole;
  exp: number;
}

const IS_SERVERLESS = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
);
const ADMIN_COOKIE_NAME = "myra_admin_session";
const ADMIN_STORE_PATH = IS_SERVERLESS
  ? path.join("/tmp", ".myra_data", "myra_admin.json")
  : path.join(process.cwd(), ".data", "myra_admin.json");

// In-memory rate limiter for login attempts (per IP)
const loginAttempts = new Map<string, { count: number; resetAt: number }>();
const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

export function checkLoginRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    return { allowed: true };
  }
  if (entry.count >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSec: Math.ceil((entry.resetAt - now) / 1000) };
  }
  return { allowed: true };
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const entry = loginAttempts.get(ip);
  if (!entry || now > entry.resetAt) {
    loginAttempts.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

export function clearLoginRateLimit(ip: string): void {
  loginAttempts.delete(ip);
}

export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString("hex");
  const derived = scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const keyBuf = Buffer.from(keyHex, "hex");
  const derivedBuf = scryptSync(password, salt, 64);
  if (keyBuf.length !== derivedBuf.length) return false;
  return timingSafeEqual(keyBuf, derivedBuf);
}

function getSessionSecret(): string {
  const raw = process.env.ADMIN_SESSION_SECRET || process.env.STAFF_SESSION_SECRET;
  const secret = raw?.trim();
  if (!secret || secret.length < 16) {
    console.error("[AdminAuth] Session secret check failed", {
      hasAdminSessionSecret: Boolean(process.env.ADMIN_SESSION_SECRET),
      hasStaffSessionSecret: Boolean(process.env.STAFF_SESSION_SECRET),
      meetsMinLength: Boolean(secret && secret.length >= 16),
      vercelEnv: process.env.VERCEL_ENV || "local",
    });
    throw new Error("ADMIN_SESSION_SECRET is not configured.");
  }
  return secret;
}

export function signAdminToken(session: AdminSession): string {
  const payload = Buffer.from(JSON.stringify(session), "utf8").toString("base64url");
  const sig = createHmac("sha256", getSessionSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}

export function verifyAdminToken(token: string): AdminSession | null {
  try {
    const [payload, sig] = token.split(".");
    if (!payload || !sig) return null;
    const expectedSig = createHmac("sha256", getSessionSecret())
      .update(payload)
      .digest("base64url");
    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length || !timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AdminSession;
    if (!parsed.exp || Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function getAdminCookieName(): string {
  return ADMIN_COOKIE_NAME;
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

export async function readAdminStore(): Promise<AdminStore> {
  try {
    const raw = await readFile(ADMIN_STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as AdminStore;
    return {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      logs: Array.isArray(parsed.logs) ? parsed.logs : [],
    };
  } catch {
    return { users: [], logs: [] };
  }
}

export async function writeAdminStore(store: AdminStore): Promise<void> {
  await mkdir(path.dirname(ADMIN_STORE_PATH), { recursive: true });
  await writeFile(ADMIN_STORE_PATH, JSON.stringify(store, null, 2), "utf8");
}

export async function ensureBootstrapSuperAdmin(): Promise<AdminStore> {
  const store = await readAdminStore();
  const envEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD;

  if (!envEmail || !envPassword) {
    return store;
  }

  const existingSuperAdmin = store.users.find((u) => u.role === "SUPER_ADMIN");

  if (!existingSuperAdmin) {
    const superAdmin: AdminUserRecord = {
      id: `adm_${randomBytes(6).toString("hex")}`,
      email: envEmail,
      name: "MYRA Super Admin",
      role: "SUPER_ADMIN",
      passwordHash: hashPassword(envPassword),
      active: true,
      createdAt: new Date().toISOString(),
    };
    const updated: AdminStore = {
      users: [superAdmin, ...store.users],
      logs: store.logs,
    };
    try {
      await writeAdminStore(updated);
    } catch {
      // Allow in-memory auth if filesystem is read-only (e.g., serverless)
    }
    return updated;
  }

  const emailChanged = existingSuperAdmin.email.toLowerCase() !== envEmail;
  const passwordChanged = !verifyPassword(envPassword, existingSuperAdmin.passwordHash);

  if (emailChanged || passwordChanged) {
    existingSuperAdmin.email = envEmail;
    existingSuperAdmin.passwordHash = hashPassword(envPassword);
    existingSuperAdmin.active = true;
    try {
      await writeAdminStore(store);
    } catch {
      // Allow in-memory auth if filesystem is read-only (e.g., serverless)
    }
  }

  return store;
}

export async function appendAdminLog(
  session: Pick<AdminSession, "email" | "role">,
  action: string,
  target: string,
  details?: string
): Promise<void> {
  const store = await readAdminStore();
  const entry: AdminActivityLog = {
    id: `log_${randomBytes(6).toString("hex")}`,
    timestamp: new Date().toISOString(),
    adminEmail: session.email,
    adminRole: session.role,
    action,
    target,
    details,
  };
  store.logs = [entry, ...store.logs].slice(0, 200);
  await writeAdminStore(store);
}

export function hasRole(session: AdminSession | null, allowed: AdminRole[]): boolean {
  if (!session) return false;
  return allowed.includes(session.role);
}
