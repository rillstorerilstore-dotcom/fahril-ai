import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "./env";

// Dipakai di komponen browser. Hanya memakai publishable key (aman untuk publik).
export function createClient() {
  const env = getSupabaseEnv();
  if (!env) throw new Error("Environment Supabase belum diisi");
  return createBrowserClient(env.url, env.key);
}
