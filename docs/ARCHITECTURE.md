# Arsitektur Final — AI Creative Prompt Studio

Dokumen ini merangkum arsitektur modular, dependensi, keamanan, dan urutan pengembangan untuk **AI Creative Prompt Studio** (Monorepo Web + Android Capacitor + Node.js Backend).

## 1. Struktur Monorepo

- `packages/shared`: Tipe TypeScript bersama (`types.ts`), mesin pembangun & evaluator heuristik prompt (`promptEngine.ts`), dan pustaka konstanta font Arab/Latin, 15 style desain, serta standar keilmuan Islam & ilmiah (`constants.ts`).
- `apps/server`: Proxy REST API berbasis Node.js + Express + TypeScript dengan adapter terpisah untuk **Google Gemini**, **OpenAI**, **Anthropic Claude**, dan **ElevenLabs**. Seluruh API Key disimpan hanya di environment variables server (`.env`).
- `apps/web`: Aplikasi React 18 + TypeScript + Vite + CSS Design System (Dark Emerald/Gold & Light Warm Ivory) + IndexedDB (Dexie.js) + konfigurasi **Capacitor Android**.

## 2. Ketergantungan Antar-Modul

1. `design-system` (`styles/tokens.css`, `global.css`) menjadi fondasi visual bagi seluruh 15 tampilan.
2. `packages/shared` (`promptEngine.ts` + `constants.ts`) dipakai bersama oleh seluruh 12 modul studio dan backend.
3. `apps/web/src/db/localDb.ts` (IndexedDB/Dexie) menjadi sumber kebenaran lokal (offline-first) untuk prompt, versi, proyek, style kustom, riwayat, dan pengaturan.
4. `apps/web/src/services/apiClient.ts` menghubungi `apps/server` secara opsional. Apabila server/API Key belum aktif, seluruh modul pembuatan prompt terstruktur tetap berjalan penuh secara offline.

## 3. Catatan Keamanan

- API Key **tidak pernah** dikirim, disimpan, atau ditanam di kode frontend.
- Backend menerapkan `helmet`, pembatasan origin `cors`, `express-rate-limit`, serta validasi skema `zod`.
- Dokumen pribadi tidak dikirim ke penyedia AI eksternal tanpa konfirmasi eksplisit dari pengguna.
- Evaluasi kualitas prompt (7 kategori) diberi label eksplisit sebagai **evaluasi heuristik**, bukan pengukuran ilmiah pasti.

## 4. Kompatibilitas Android WebView (Capacitor)

Karena `<a download>` pada WebView Android terkadang gagal diam-diam, `exportService.ts` selalu menyediakan dua jalur: unduhan file (`.txt`, `.md`, `.json`) **dan** tombol salin langsung ke clipboard untuk backup/restore yang andal di Android.

## 5. Urutan Implementasi (Phase 1–6)

- **Phase 1 (Core Application — Selesai pada rilis ini):** Monorepo, design system Dark/Light, dashboard, navigasi desktop + Android, 12 modul inti, IndexedDB lokal.
- **Phase 2 (Prompt Engine):** Prompt Architect (Basic/Advanced/Expert), Prompt Analyzer heuristik, Prompt Library dengan versi & backup/restore.
- **Phase 3 (Creative Studios):** Scientific, Education (Pemula/Menengah/Lanjutan), Video (+ Storyboard Generator), Image, Infographic, Audio (Arab makhraj/harakat), Typography (bilingual RTL/LTR), Design Studio (15 style + custom), Presentation Studio.
- **Phase 4 (AI Integration):** Backend adapter Google Gemini, OpenAI, Anthropic Claude, ElevenLabs + status koneksi nyata.
- **Phase 5 (Project Management):** Project Workflow terpadu (contoh: *Video Pembelajaran Zakat Emas Berdasarkan Fathul Qarib*).
- **Phase 6 (Web & Android Release):** Instalasi dependensi lokal, pengujian build Vite & TypeScript, `npx cap add android`, `npx cap sync`, serta pengujian APK di Android Studio.
