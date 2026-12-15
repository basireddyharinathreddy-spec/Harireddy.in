import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type LeadStatus =
  | "New"
  | "Contacted"
  | "Interested"
  | "Follow-up"
  | "Converted";

export interface StudentLead {
  id: string;
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  interestedCollege: string;
  course: string;
  preferredContact: "WhatsApp" | "Phone Call" | "Email";
  message: string;
  consentGiven: boolean;
  status: LeadStatus;
  source: string;
  createdAt: string;
  updatedAt: string;
}

const IS_SERVERLESS = Boolean(
  process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME
);
const DATA_DIR = IS_SERVERLESS
  ? path.join("/tmp", ".myra_data")
  : path.join(process.cwd(), ".data");
const LEADS_FILE = path.join(DATA_DIR, "myra_leads.json");

export async function readLeads(): Promise<StudentLead[]> {
  try {
    const raw = await readFile(LEADS_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as StudentLead[]) : [];
  } catch {
    return [];
  }
}

async function writeLeads(leads: StudentLead[]): Promise<void> {
  try {
    await mkdir(DATA_DIR, { recursive: true });
    await writeFile(LEADS_FILE, JSON.stringify(leads, null, 2), "utf8");
  } catch (err) {
    console.error("Leads write skipped:", err);
  }
}

export async function createLead(
  input: Omit<
    StudentLead,
    "id" | "referenceId" | "status" | "createdAt" | "updatedAt"
  >
): Promise<{ lead: StudentLead; duplicate: boolean }> {
  const leads = await readLeads();
  const now = Date.now();

  const existing = leads.find(
    (l) =>
      l.email.toLowerCase() === input.email.toLowerCase() &&
      l.phone === input.phone &&
      l.interestedCollege === input.interestedCollege &&
      now - new Date(l.createdAt).getTime() < 60_000
  );

  if (existing) {
    return { lead: existing, duplicate: true };
  }

  const nowIso = new Date().toISOString();
  const datePart = nowIso.slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();

  const lead: StudentLead = {
    ...input,
    id: `lead-${now}-${rand}`,
    referenceId: `MYRA-LEAD-${datePart}-${rand}`,
    status: "New",
    createdAt: nowIso,
    updatedAt: nowIso,
  };

  leads.unshift(lead);
  await writeLeads(leads);
  return { lead, duplicate: false };
}

export async function updateLeadStatus(
  id: string,
  status: LeadStatus
): Promise<StudentLead | null> {
  const leads = await readLeads();
  const target = leads.find((l) => l.id === id);
  if (!target) return null;
  target.status = status;
  target.updatedAt = new Date().toISOString();
  await writeLeads(leads);
  return target;
}
