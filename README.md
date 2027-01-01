# AI Creative Prompt Studio

Platform **Prompt Engineering & Creative Production** terpadu berbasis **monorepo** (Web React + TypeScript + Vite, Android Capacitor, dan Backend Proxy Node.js/Express).

## Struktur Monorepo

- `packages/shared` — Tipe TypeScript bersama, mesin pembangun & evaluator heuristik prompt, font Arab/Latin, 15 style desain bawaan, dan standar ilmiah/Keilmuan Islam.
- `apps/server` — REST API Node.js + Express + Zod + Rate Limiter dengan adapter terpisah untuk **Google Gemini**, **OpenAI**, **Anthropic Claude**, dan **ElevenLabs**.
- `apps/web` — Antarmuka React 18 + Vite + IndexedDB (Dexie.js) + 12 Modul Studio + Project Manager + Capacitor Android.
- `docs/ARCHITECTURE.md` — Arsitektur final, keamanan, dan roadmap Phase 1–6.
- `docs/DATABASE_SCHEMA.sql` — Skema PostgreSQL siap migrasi (15 entitas inti).

## Cara Menjalankan di Komputer Lokal

Pastikan **Node.js >= 18.18** sudah terpasang.

```bash
# 1. Instal dependensi seluruh workspace
npm install

# 2. Jalankan frontend (bisa langsung dipakai offline tanpa API Key)
npm run dev:web
```

### Mengaktifkan Backend Multi-AI (Opsional)

```bash
# 1. Salin contoh environment variables
cp apps/server/.env.example apps/server/.env

# 2. Isi hanya API Key yang ingin diaktifkan di apps/server/.env:
#    GEMINI_API_KEY, OPENAI_API_KEY, ANTHROPIC_API_KEY, ELEVENLABS_API_KEY

# 3. Jalankan backend
npm run dev:server
```

### Build Android dengan Capacitor

```bash
cd apps/web
npx cap add android
npm run cap:sync
npm run cap:open
```

## Prinsip Penting

- **Offline-first:** Seluruh fitur pembuatan prompt terstruktur, evaluasi heuristik, Tipografi Bilingual, Design Style Studio, Prompt Library, dan Project Manager bekerja tanpa perlu terhubung ke AI eksternal.
- **Tanpa API palsu:** Apabila server/API Key belum diisi, aplikasi menampilkan status `Belum Terhubung` dengan instruksi koneksi.
- **Keamanan:** API Key hanya berada di `apps/server/.env`, tidak pernah ditanam di frontend.
- **Android WebView safe backup:** Backup JSON selalu menyediakan opsi **Salin ke Clipboard** di samping unduhan file agar tidak gagal diam-diam di WebView Android.

### Deploy ke Vercel (Multi-HP & PWA)

Repositori sudah dilengkapi `vercel.json`, `manifest.webmanifest`, ikon aplikasi, dan service worker (`sw.js`).

1. Upload folder ini ke repositori GitHub Anda.
2. Buka [Vercel](https://vercel.com), pilih **Add New → Project**, lalu impor repositori tersebut.
3. `vercel.json` otomatis mengatur:
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build:web`
   - **Output Directory:** `apps/web/dist`
4. Setelah deploy selesai, buka URL `https://...vercel.app` di banyak HP sekaligus, lalu pilih **Tambahkan ke Layar Utama (Add to Home Screen)** agar tampil seperti aplikasi.
5. *Catatan multi-HP:* Data disimpan lokal di **IndexedDB** tiap perangkat. Untuk memindahkan data antar-HP, gunakan tombol **Backup Clipboard / .JSON** dan **Restore** di menu **Prompt Library**.
