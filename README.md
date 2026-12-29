<div align="center">
  <img src="public/icons/icon-192.png" alt="BunyiCeria Logo" width="96" height="96" />

  <h1>BunyiCeria</h1>

  <p>
    <strong>Game edukasi audio-visual bilingual ramah balita (usia 2–4 tahun) — offline-first, bebas iklan, dan tanpa pelacakan.</strong>
    <br />
    <em>A gentle, zero-text, offline-first bilingual (ID/EN) sound-matching PWA built for toddlers ages 2–4.</em>
  </p>

  <p>
    <a href="https://bunyiceria.rvang.space/"><strong>🚀 Coba Live Demo → bunyiceria.rvang.space</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript Strict" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
    <img src="https://img.shields.io/badge/PWA-Offline--First-10B981?style=flat-square" alt="Offline-First PWA" />
    <img src="https://img.shields.io/badge/Bahasa-ID_%2F_EN-F59E0B?style=flat-square" alt="Bilingual ID/EN" />
  </p>
</div>

---

## Tampilan / Screenshots

| Beranda (Portrait) | Bermain (Tablet / Landscape) | Area Orang Tua (*Parent Gate* 3 dtk) |
| :---: | :---: | :---: |
| <img src="docs/screenshots/home-portrait.png" alt="Beranda BunyiCeria" width="220" /> | <img src="docs/screenshots/playing-landscape.png" alt="Layar Bermain BunyiCeria" width="380" /> | <img src="docs/screenshots/parent-settings.png" alt="Area Orang Tua BunyiCeria" width="380" /> |

---

## Tentang BunyiCeria

**BunyiCeria** membantu balita usia 2–4 tahun melatih **pendengaran aktif**, **asosiasi suara-benda**, dan **kosakata dasar** dalam **Bahasa Indonesia (`id`)** dan **Bahasa Inggris (`en`)**. Game memutar satu suara yang akrab — seperti kucing mengeong, kereta api, rintik hujan, atau bel pintu — lalu anak mengetuk 1 dari 2–3 kartu gambar yang cocok.

Dirancang tanpa elemen yang membingungkan atau membuat anak frustrasi:

- **Zero-Text UI untuk Anak** — Seluruh layar bermain mengandalkan ilustrasi besar, warna hangat kontras tinggi, tombol ikon, dan panduan suara. Teks hanya muncul di *Parent Area* dan label kecil opsional pada kartu pemenang saat jawaban benar.
- **No-Fail UX (*Gentle Scaffolding*)** — Tanpa nyawa, tanpa timer hitung mundur, dan tanpa *buzzer* keras. Jika salah 1× kartu bergoyang lembut; jika salah ≥ 2× seluruh kartu yang pernah salah meredup dan dinonaktifkan sementara untuk mengarahkan fokus ke pilihan tersisa.
- **Sesi Pendek Ramah Balita** — 5 soal per ronde dengan indikator 5 bintang. Mode `auto` menampilkan **2 kartu** di soal 1–2 lalu naik ke **3 kartu** di soal 3–5.
- **Anti-Mashing & Palm Rejection** — Menangani ketukan cepat (*double-tap*), *multi-touch* dengan *single `pointerId`*, debounce tombol speaker, proteksi `user-select` / `touch-callout`, dan *backgrounding* aman.
- **Parent Gate Tahan 3 Detik** — Pengaturan bahasa (`ID`/`EN`), efek suara UI, pengucapan (`VO`), dan jumlah pilihan kartu (`Auto 2 → 3` / `2` / `3`) terlindungi oleh tombol tahan 3 detik dengan progres melingkar.
- **100% Offline & Privat** — Font (`@fontsource/nunito`), ilustrasi, dan seluruh audio dibundel lokal dan di-*precache* via Service Worker (Workbox). Tanpa akun, tanpa backend wajib, tanpa iklan, dan tanpa request pihak ketiga.

---

## Konten MVP (3 Kategori · 15 Suara)

| Kategori | Item |
| :--- | :--- |
| **Hewan (`animals`)** | Kucing, Anjing, Ayam, Sapi, Bebek |
| **Kendaraan (`vehicles`)** | Mobil, Kereta Api, Pesawat, Motor, Ambulans |
| **Rumah & Alam (`home_nature`)** | Hujan, Bel Pintu, Jam Beker, Telepon, Ombak Pantai |

- Mode **Campur Semua (`mix`)** memilih 5 soal unik dari seluruh 15 item dengan menghindari pengulangan item dari ronde sebelumnya bila memungkinkan.
- Relasi `confusableWith` memastikan pengecoh (*distractors*) tetap adil bagi balita, dilengkapi *fallback* aman lintas kategori.
- **15 SFX item + 4 SFX sistem** sudah menggunakan rekaman asli ternormalisasi **`-16 LUFS`** (`96 kbps`, mono, `44100 Hz`), dilengkapi **36 file VO bilingual (`id`/`en`)** hasil *offline neural TTS* (`edge-tts`: `id-ID-GadisNeural` & `en-US-AnaNeural`) yang dibundel statis lokal agar 100% offline.
- **Mode Tambahan (v1.1 & v1.2):** **Papan Suara Bebas (*Soundboard / Explore*)** untuk mengetuk 15 suara secara bebas, **Tebak Urutan 2 Suara (*Sequence Mode*)** untuk anak usia 3–4 tahun, serta **Buku Stiker** yang membuka 1 stiker baru tiap selesai 1 ronde (tersimpan lokal di `localStorage`, dilengkapi perayaan saat 15/15 lengkap dan tombol reset 2 langkah di *Parent Area*).
- **Pengaturan Parent Area:** Bahasa (`ID`/`EN`), efek suara UI, pengucapan (`VO`), jumlah pilihan kartu (`Auto 2 → 3` / `2` / `3`), toggle **Auto-Replay** + pilihan jeda (`6 / 9 / 12 dtk`), dan **Reset Buku Stiker**.

---

## Arsitektur & Struktur Proyek

Logika inti dipisahkan tegas dari DOM dan Web Audio API agar mudah diuji dengan unit test:

```text
public/
  assets/
    categories/        # 3 ilustrasi ikon kategori (SVG)
    items/             # 15 ilustrasi item (12 WebP storybook + 3 SVG)
    audio/
      sfx/             # 15 rekaman suara benda (MP3)
      system/          # SFX sistem + prompt/feedback VO (id/en)
      vo/{id,en}/      # 30 slot VO pengucapan (id/en)
  icons/               # Ikon PWA (192, 512, maskable, apple-touch-icon)
  catalog.json         # Skema konten, path aset & kalibrasi gain
  _headers             # Header caching & CSP untuk static hosting
scripts/
  validate-catalog.ts  # Validator build-time (skema, relasi, file, budget <= 5 MB)
  process-raw-audio.ts # Normalisasi otomatis ffmpeg (-16 LUFS, mono MP3)
  generate-illustrations.py
  generate-icons.py
  generate-placeholder-audio.ts
src/
  config/constants.ts  # Konstanta GAME_CONFIG terpusat
  core/                # Logika murni (catalogSchema + sfxVariants, prefsSchema, roundGenerator, sequenceGenerator, scaffolding, gameMachine)
  services/            # Efek samping (audioController Web Audio API + nextSeqId terpusat, prefsStore, stickerStore, inputGuard)
  components/          # HomeScreen, PlayingScreen, SequenceModeScreen, SoundboardScreen, StickerBookScreen, RoundCompleteScreen, ParentGateButton, ParentSettingsModal, StorybookBackdrop, dll.
tests/
  unit/                # Unit test (Vitest)
  e2e/                 # 5 skenario E2E (Playwright)
```

---

## Tech Stack

- **UI & Build:** [Vite 8](https://vite.dev/) + [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) (`strict`)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) + CSS Keyframes (`prefers-reduced-motion` aware)
- **Audio:** Native **Web Audio API** (`AudioBuffer` cache, `GainNode`, `audioSeqId` cancellation token, anti-deadlock timeout `5000 ms`)
- **PWA & Offline:** [`vite-plugin-pwa`](https://vite-pwa-org.netlify.app/) (Workbox, `registerType: 'prompt'` agar tidak pernah auto-reload di tengah ronde)
- **Font Lokal:** [`@fontsource/nunito`](https://fontsource.org/fonts/nunito) (nol request CDN)
- **Validasi:** [Zod](https://zod.dev/) (build-time `validate-catalog` + runtime `catalog.json` & `prefsStore`)
- **Pengujian:** [Vitest](https://vitest.dev/) + [Playwright](https://playwright.dev/)

---

## Menjalankan Secara Lokal

Prasyarat: **Node.js ≥ 20**, **pnpm**, dan *(opsional, hanya untuk memproses ulang audio)* **`ffmpeg`**.

```bash
# 1. Install dependensi
pnpm install

# 2. Jalankan server pengembangan
pnpm dev

# 3. Validasi katalog & budget aset (<= 5 MB)
pnpm run validate:catalog

# 4. Type-check TypeScript strict
pnpm run typecheck

# 5. Jalankan unit test (Vitest)
pnpm run test:unit

# 6. Build produksi + generate Service Worker PWA
pnpm run build

# 7. Jalankan E2E test (Playwright) terhadap build preview
pnpm run test:e2e
```

---

## Pipeline Penggantian Audio (M5)

Kode aplikasi tidak perlu diubah untuk mengganti suara. Cukup letakkan file mentah (`.wav`, `.mp3`, `.ogg`, `.m4a`, `.flac`, dll.) di folder `raw-audio/` (di-gitignore) dengan nama file sesuai `public/catalog.json`, lalu jalankan:

```bash
pnpm run process:audio && pnpm run validate:catalog
```

Panduan sumber audio & daftar lengkap slot tersedia di [AUDIO-SOURCING.md](AUDIO-SOURCING.md).

---

## Alur Kontribusi & Rilis

- **Semua perubahan ke `main` wajib melalui Pull Request (PR)** dengan status check CI `verify` hijau (direct push & force push diblokir).
- **Deploy Production ke Vercel hanya berjalan melalui Tag Release (`v*.*.*`)** lewat GitHub Actions ([`.github/workflows/release.yml`](.github/workflows/release.yml)), yang juga otomatis membuat GitHub Release:
  ```bash
  git checkout main && git pull origin main
  git tag -a v1.0.0 -m "Release v1.0.0"
  git push origin v1.0.0
  ```

---

## Dokumentasi & Roadmap

- **Spesifikasi lengkap (PRD & Mini GDD):** [BunyiCeria-PRD.md](BunyiCeria-PRD.md)
- **Pengadaan & normalisasi audio:** [AUDIO-SOURCING.md](AUDIO-SOURCING.md)
- **Checklist Uji Matriks Perangkat Fisik:**
  - Safari iOS: *silent switch*, *Add to Home Screen*, pemulihan `AudioContext` setelah layar terkunci/telepon.
  - Android Chrome: *multi-touch*, rotasi portrait ↔ landscape, mode *airplane* setelah precache SW.
- **Berikutnya:**
  - Peningkatan 3 ilustrasi tersisa (`airplane`, `ambulance`, `motorcycle`) ke WebP.
  - Paket kategori tambahan (*Alat Musik*, *Burung & Serangga*, *Aktivitas Sehari-hari*).

---

## Lisensi & Catatan Aset Audio

- **Kode sumber aplikasi & ilustrasi SVG bawaan:** Bebas dipakai dan dikembangkan untuk proyek ini.
- **Aset audio SFX (`public/assets/audio/sfx/*` & `system/*.mp3`):**
  - 14 SFX item + 4 SFX sistem berasal dari [Mixkit](https://mixkit.co/free-sound-effects/) di bawah **Mixkit Sound Effects Free License** — **hanya diizinkan sebagai bagian dari aplikasi/game ini**, **tidak boleh** diambil atau didistribusikan ulang secara terpisah sebagai pack audio mentah.
  - `public/assets/audio/sfx/duck.mp3` berasal dari [BigSoundBank](https://bigsoundbank.com/) (`#0276 Ducks`) di bawah lisensi **CC0 (Public Domain)**.
- Rincian tiap klip tercatat di [AUDIO-SOURCING.md](AUDIO-SOURCING.md).
