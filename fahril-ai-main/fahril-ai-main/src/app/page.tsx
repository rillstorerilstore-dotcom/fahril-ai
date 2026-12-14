import { Suspense } from "react";
import { connection } from "next/server";
import { checkSupabase, type SupabaseStatus } from "@/lib/supabase/health";

const STATUS: Record<SupabaseStatus, { label: string; dot: string }> = {
  connected: { label: "Database tersambung", dot: "bg-emerald-400" },
  error: { label: "Database tidak bisa dihubungi", dot: "bg-red-400" },
  not_configured: { label: "Database belum dikonfigurasi", dot: "bg-amber-400" },
};

const PLAN = [
  { title: "AI Chat & Playground", text: "Banyak model, jawaban mengalir langsung, dan perbandingan antar model." },
  { title: "API untuk Developer", text: "API key sendiri, batas pemakaian yang jelas, dan riwayat request." },
  { title: "Paket & Kuota", text: "Batas token dan request harian serta bulanan, diperiksa di server." },
];

async function DatabaseStatus() {
  await connection(); // status dicek setiap kali halaman dibuka
  const status = STATUS[await checkSupabase()];

  return (
    <>
      <span className={`h-2 w-2 rounded-full ${status.dot}`} aria-hidden />
      {status.label}
    </>
  );
}

export default function Home() {

  return (
    <main className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-5 py-8">
      <div className="aurora" aria-hidden />
      <header className="relative flex items-center justify-between gap-4">
        <span className="text-lg font-semibold tracking-[0.25em]">
          FAHRIL <span className="text-gold">AI</span>
        </span>
        <span className="rounded-full border border-line px-3 py-1 text-xs text-muted">
          Dalam pembangunan
        </span>
      </header>

      <section className="rise relative flex flex-1 flex-col justify-center py-20">
        <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-6xl">
          Kecerdasan buatan dengan{" "}
          <span className="bg-gradient-to-r from-gold via-foreground to-violet bg-clip-text text-transparent">
            sentuhan premium.
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">
          Fahril AI sedang dibangun tahap demi tahap. Fitur di bawah ini adalah rencana dan belum bisa dipakai.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-3">
          {PLAN.map((item) => (
            <li key={item.title} className="rounded-2xl border border-line bg-white/[0.03] p-5 backdrop-blur">
              <p className="text-xs uppercase tracking-widest text-gold">Rencana</p>
              <h2 className="mt-3 font-medium">{item.title}</h2>
              <p className="mt-2 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer className="relative flex items-center gap-2 text-sm text-muted">
        <Suspense fallback="Memeriksa database...">
          <DatabaseStatus />
        </Suspense>
      </footer>
    </main>
  );
}
