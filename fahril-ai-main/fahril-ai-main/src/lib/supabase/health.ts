import { getSupabaseEnv } from "./env";

export type SupabaseStatus = "connected" | "error" | "not_configured";

// Benar-benar menghubungi Supabase Auth, bukan status hiasan.
export async function checkSupabase(): Promise<SupabaseStatus> {
  const env = getSupabaseEnv();
  if (!env) return "not_configured";
  try {
    const res = await fetch(`${env.url}/auth/v1/settings`, {
      headers: { apikey: env.key },
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? "connected" : "error";
  } catch {
    return "error";
  }
}
