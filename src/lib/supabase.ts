export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

function getSupabaseHeaders(): { url: string; headers: Record<string, string> } | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/$/, "");
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !serviceKey) return null;
  return {
    url,
    headers: {
      apikey: serviceKey,
      Authorization: `Bearer ${serviceKey}`,
      "Content-Type": "application/json",
    },
  };
}

export async function supabaseFetchEnquiries(): Promise<Record<string, unknown>[] | null> {
  const cfg = getSupabaseHeaders();
  if (!cfg) return null;
  const res = await fetch(`${cfg.url}/rest/v1/enquiries?select=*&order=created_at.desc`, {
    headers: cfg.headers,
    cache: "no-store",
  });
  if (!res.ok) {
    console.error("[Supabase] Failed to fetch enquiries:", res.status);
    return null;
  }
  return (await res.json()) as Record<string, unknown>[];
}

export async function supabaseInsertEnquiry(row: Record<string, unknown>): Promise<void> {
  const cfg = getSupabaseHeaders();
  if (!cfg) return;
  const res = await fetch(`${cfg.url}/rest/v1/enquiries`, {
    method: "POST",
    headers: { ...cfg.headers, Prefer: "return=minimal" },
    body: JSON.stringify(row),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error("[Supabase] Failed to insert enquiry:", res.status, errText.slice(0, 200));
    throw new Error("Database insertion failed.");
  }
}

export async function supabaseUpdateEnquiryStatus(id: string, status: string): Promise<void> {
  const cfg = getSupabaseHeaders();
  if (!cfg) return;
  const res = await fetch(`${cfg.url}/rest/v1/enquiries?id=eq.${encodeURIComponent(id)}`, {
    method: "PATCH",
    headers: { ...cfg.headers, Prefer: "return=minimal" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error("[Supabase] Failed to update enquiry:", res.status, errText.slice(0, 200));
    throw new Error("Database update failed.");
  }
}

export async function supabaseDeleteEnquiry(id: string): Promise<void> {
  const cfg = getSupabaseHeaders();
  if (!cfg) return;
  const res = await fetch(`${cfg.url}/rest/v1/enquiries?id=eq.${encodeURIComponent(id)}`, {
    method: "DELETE",
    headers: { ...cfg.headers, Prefer: "return=minimal" },
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    console.error("[Supabase] Failed to delete enquiry:", res.status, errText.slice(0, 200));
    throw new Error("Database delete failed.");
  }
}
