# Panduan Setup

## Online tanpa install apa pun
1. Sambungkan GitHub di https://claude.ai/customize/connectors/integration-github
2. Di github.com buat repository kosong bernama `fahril-ai` (Private), lalu minta Claude mengunggah kodenya.
3. Buka https://vercel.com/new, pilih repository `fahril-ai`.
4. Di Environment Variables, isi dua baris ini lalu klik Deploy:
   - `NEXT_PUBLIC_SUPABASE_URL` = `https://azwptidsehcxmzzwfqpu.supabase.co`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` = `sb_publishable_w5TAY-2sX_8zwwZgswRU5Q_frpgUhY2`
   (publishable key memang boleh dilihat publik; jangan pernah membagikan secret/service_role key)

## Menjalankan di laptop (opsional)
1. Install Node.js LTS (minimal 20.9) dari https://nodejs.org
2. Ekstrak zip, buka folder `fahril-ai` di terminal.
3. Salin `.env.example` menjadi `.env.local`, isi dua nilai di atas.
4. `npm install` lalu `npm run dev`, buka http://localhost:3000

## Cara menguji
Buka halaman utama. Di bawah harus tertulis "Database tersambung" (titik hijau).
Alamat `/api/health` harus menampilkan `{"app":"ok","supabase":"connected"}`.

## Jika error
- "Database belum dikonfigurasi": environment variable belum diisi. Isi, lalu Redeploy.
- "Database tidak bisa dihubungi": cek URL/key salah ketik, atau project Supabase sedang di-pause.
