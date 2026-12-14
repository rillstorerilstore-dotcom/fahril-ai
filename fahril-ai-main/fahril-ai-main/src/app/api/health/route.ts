import { connection } from "next/server";
import { checkSupabase } from "@/lib/supabase/health";

export async function GET() {
  await connection(); // selalu cek saat diminta
  const supabase = await checkSupabase();
  return Response.json(
    { app: "ok", supabase },
    { status: supabase === "connected" ? 200 : 503 },
  );
}
