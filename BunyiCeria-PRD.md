# PRD, Mini GDD & Engineering Spec — BunyiCeria

> **Status:** v1.2 — Siap Eksekusi (Product + Mini GDD + Engineering Contracts + Tech Stack)  
> **Nama Kerja:** BunyiCeria  
> **Platform:** Web App / Progressive Web App (PWA) — Mobile & Tablet First, Offline-First  
> **Tech Stack MVP:** Vite + React + TypeScript + Tailwind CSS + `vite-plugin-pwa` (Workbox)  
> **Target Pengguna:** Balita usia 2–4 tahun (didampingi orang tua)  
> **Bahasa:** Bilingual — Bahasa Indonesia (`id`) & Bahasa Inggris (`en`)  
> **Model Produk:** Gratis, publik, tanpa akun, tanpa iklan, tanpa pelacakan pihak ketiga, tanpa backend wajib

---

## Daftar Isi

1. [Overview & Tujuan MVP](#1-overview--tujuan-mvp)
2. [Target Pengguna & Prinsip Desain Anak](#2-target-pengguna--prinsip-desain-anak)
3. [Core Features (MVP)](#3-core-features-mvp)
4. [Mini GDD — Core Game Loop, Aturan & Konstanta](#4-mini-gdd--core-game-loop-aturan--konstanta)
5. [UX, Tata Letak & Aksesibilitas](#5-ux-tata-letak--aksesibilitas)
6. [Spesifikasi Konten MVP (15 Item / 3 Kategori)](#6-spesifikasi-konten-mvp-15-item--3-kategori)
7. [Technical Specifications & Engineering Contracts](#7-technical-specifications--engineering-contracts)
8. [Skema Data, Konfigurasi & Validasi Aset](#8-skema-data-konfigurasi--validasi-aset)
9. [PWA, Offline, Security & Error Handling](#9-pwa-offline-security--error-handling)
10. [Non-Goals (Di Luar Ruang Lingkup MVP)](#10-non-goals-di-luar-ruang-lingkup-mvp)
11. [Testing, Device QA Matrix & Acceptance Criteria](#11-testing-device-qa-matrix--acceptance-criteria)
12. [Agent / Worker Execution Playbook](#12-agent--worker-execution-playbook)

---

## 1. Overview & Tujuan MVP

**BunyiCeria** adalah game audio-visual interaktif untuk balita usia 2–4 tahun yang melatih **pendengaran aktif, asosiasi suara-benda, dan kosakata dasar** dalam Bahasa Indonesia dan Bahasa Inggris. Game memutar satu suara yang akrab (misalnya kucing, mobil, hujan, atau bel pintu), lalu anak mengetuk 1 dari 2–3 kartu gambar yang cocok.

### Masalah yang Diselesaikan
- Banyak game edukasi anak dipenuhi teks, iklan, timer, atau efek hukuman yang membingungkan dan membuat balita frustrasi.
- Aplikasi pengenalan suara sering bergantung pada koneksi internet stabil atau request audio *real-time*. Di BunyiCeria, seluruh audio (SFX dan VO *neural TTS* / rekaman suara yang di-*generate* secara *offline* saat build) **dibundel statis lokal** agar konsisten dan 100% offline.

### Tujuan MVP
1. Pengalaman bermain **bebas teks (*zero-text UI*)** yang dapat dipahami langsung oleh balita 2–4 tahun.
2. Pembelajaran **bilingual (`id`/`en`)** dengan kualitas audio konsisten dan **100% offline-ready** setelah pemuatan pertama.
3. Pendekatan **tanpa hukuman (*no-fail UX*)** agar anak percaya diri dan senang mengulang suara.
4. Ringan, aman, privat (tanpa login/iklan/analitik PII/CDN pihak ketiga), serta responsif di portrait maupun landscape.

---

## 2. Target Pengguna & Prinsip Desain Anak

| Aspek | Ketentuan |
| :--- | :--- |
| **Pengguna Utama** | Balita usia 2–4 tahun (belum membaca, motorik halus berkembang, rentang perhatian pendek). |
| **Pengguna Pendamping** | Orang tua / pengasuh (mengatur bahasa, audio, dan tingkat pilihan melalui *Parent Area*). |
| **Zero-Text untuk Anak** | Seluruh layar anak memakai ikon besar, ilustrasi jelas, warna kontras, dan panduan suara. Teks hanya muncul di *Parent Area* (dan label kecil opsional pada kartu hasil saat benar untuk membantu orang tua). |
| **No-Fail UX** | Tidak ada nyawa (*lives*), tidak ada skor kalah, tidak ada timer hitung mundur, dan tidak ada bunyi negatif keras (*buzzer*). |
| **Anti-Mashing & Palm Rejection** | Menangani ketukan beruntun/acak (*double-tap*, *multi-touch*, telapak tangan di tepi tablet) agar transisi tidak rusak dan suara tidak bertumpuk. |
| **Privasi Penuh** | Tanpa akun, tanpa backend wajib, tanpa iklan, tanpa pengumpulan PII, dan tanpa request pihak ketiga (font/audio/skrip di-*bundle* lokal). |

---

## 3. Core Features (MVP)

1. **Layar Utama (*Home Screen*) Berbasis Ikon**
   - Tombol **Play / Campur Semua** besar dan menonjol (mengacak 5 soal dari 15 item).
   - 3 tombol kartu kategori besar berbasis ilustrasi: **Hewan**, **Kendaraan**, dan **Rumah & Alam**.
   - Ikon **Parent Area** kecil di sudut layar dengan mekanisme **tahan 3 detik (*Parent Gate*)**.
   - Ketukan pertama pengguna di layar ini sekaligus membuka kunci audio browser (*Web Audio unlock*).

2. **Sesi Bermain Pendek (5 Soal per Ronde)**
   - Setiap ronde terdiri dari **5 soal** sesuai rentang perhatian balita.
   - Indikator progres visual berupa **5 bintang** di header (outline/abu → kuning bersinar tiap soal selesai).

3. **Progresi Jumlah Pilihan (2 → 3 Kartu)**
   - **Mode `auto` (default):** Soal ke-1 dan ke-2 menampilkan **2 pilihan**; soal ke-3 sampai ke-5 naik menjadi **3 pilihan**.
   - Orang tua dapat mengunci ke **`2` saja** atau **`3` saja**.

4. **Pemutaran Audio & Tombol Ulang Besar**
   - Urutan audio awal soal: `[Prompt VO opsional singkat] → [SFX Soal]`.
   - Tombol **Speaker Besar** (berdenyut lembut saat menunggu ketukan) selalu tersedia untuk mengulang suara soal kapan saja tanpa penalti.
   - **Pengingat otomatis:** jika tidak ada aksi selama `9 detik` setelah SFX soal selesai, SFX soal diputar ulang lembut (maksimal `3×` per soal agar tidak terus berbunyi bila perangkat ditinggal anak).

5. **Feedback Benar & Salah (*Gentle Scaffolding*)**
   - **Saat benar:** Kartu membesar & memantul (*bounce*), konfeti/sparkle lembut, `feedback_correct_sfx` (bila aktif), lalu VO nama benda + ekspresi bunyi sesuai bahasa aktif (bila aktif). Bintang progres +1, lalu lanjut otomatis ke soal berikutnya.
   - **Saat salah:** Kartu bergoyang lembut (*gentle wiggle*), `feedback_wrong_sfx` lembut (bukan buzzer), opsional VO *"Yuk coba lagi!"* / *"Try again!"*, lalu SFX soal diputar ulang otomatis.
   - **Setelah 2× salah pada soal yang sama:** Semua kartu yang sudah pernah salah pada soal tersebut masuk state **`dimmed`** (meredup, sedikit mengecil, dan dinonaktifkan sementara untuk soal ini) agar perhatian anak terarah ke pilihan yang tersisa. *(Aturan deterministik lengkap di Section 4.)*

6. **Layar Perayaan Akhir Ronde**
   - 5 bintang bersinar + animasi konfeti lembut + `round_complete_sfx` + `round_complete_vo`.
   - 2 tombol ikon besar: **Main Lagi** (ronde baru dari kategori yang sama) dan **Beranda**.

7. **Parent Area (Dilindungi *Parent Gate* Tahan-3-Detik)**
   - Indikator progres melingkar saat ikon ditahan selama 3 detik. Lepas/batal sebelum 3 detik langsung mereset progres.
   - Pengaturan MVP:
     - **Bahasa:** `ID` (*Bahasa Indonesia*) / `EN` (*English*)
     - **Efek Suara UI & Perayaan (`feedbackSfxEnabled`):** `On` / `Off`  
       *(Catatan tegas: **SFX Soal** pada ronde bermain **selalu aktif** dan tidak bisa dimatikan dari sini, agar mekanik inti menebak suara tidak pernah rusak. Untuk membisukan seluruh suara, orang tua memakai tombol volume perangkat.)*
     - **Suara Pengucapan (`voEnabled`):** `On` / `Off`
     - **Jumlah Pilihan (`choiceMode`):** `auto` (`2 → 3`) / `2` / `3`
   - Info singkat privasi (offline, tanpa iklan, tanpa akun) dan tombol tutup.

8. **Dukungan PWA & Offline-First**
   - Dapat dipasang ke *Home Screen* (`display: standalone`).
   - Seluruh shell, font, ilustrasi, SFX, dan VO di-*cache* lokal agar 100% dapat dimainkan tanpa internet setelah pemuatan pertama.

---

## 4. Mini GDD — Core Game Loop, Aturan & Konstanta

### Konstanta Perilaku (`GAME_CONFIG`)

Seluruh modul/worker wajib membaca nilai dari satu konfigurasi terpusat (bukan angka *hardcoded* tersebar):

| Konstanta | Nilai | Keterangan |
| :--- | :--- | :--- |
| `ROUND_LENGTH` | `5` | Jumlah soal per ronde |
| `AUTO_CHOICE_TWO_UNTIL_INDEX` | `1` | Indeks `0–1` = 2 kartu; indeks `2–4` = 3 kartu (saat `choiceMode = "auto"`) |
| `AUTO_REPLAY_DELAY_MS` | `9000` | Jeda setelah **SFX soal selesai** sebelum pengingat otomatis |
| `MAX_AUTO_REPLAYS_PER_QUESTION` | `3` | Batas replay otomatis per soal (reset bila anak mengetuk speaker/kartu) |
| `SPEAKER_DEBOUNCE_MS` | `300` | Debounce tombol speaker agar tidak spam restart |
| `AUDIO_PLAY_TIMEOUT_MS` | `5000` | Batas tunggu maksimum 1 klip audio (anti-deadlock bila event selesai gagal) |
| `WRONG_WIGGLE_MS` | `450` | Durasi animasi goyang lembut kartu salah |
| `CORRECT_MIN_HOLD_MS` | `1600` | Jeda minimal perayaan benar (atau hingga VO selesai + `400 ms`) |
| `PARENT_GATE_HOLD_MS` | `3000` | Durasi tahan ikon untuk membuka Parent Area |
| `MIN_TAP_TARGET_PX` | `96` | Ukuran area ketuk minimum tombol navigasi/kontrol |
| `DIMMED_OPACITY` | `0.35` | Opacity kartu yang sudah di-*scaffold* setelah ≥ 2× salah |
| `DIMMED_SCALE` | `0.90` | Skala kartu yang sudah di-*scaffold* |
| `ASSET_BUNDLE_BUDGET_MB` | `5` | Target ukuran total seluruh aset MVP |

### Diagram Core Game Loop

```mermaid
flowchart TD
    A["Beranda (Pilih Kategori / Campur)"] --> B["Mulai Ronde (5 Soal, Bintang 0/5)"]
    B --> C["Muat Soal (2 atau 3 Pilihan Unik)"]
    C --> D["Putar Audio: Prompt (opsional) → SFX Soal"]
    D --> E{"Menunggu Ketukan"}
    E -- "Ketuk Tombol Speaker" --> D
    E -- "Diam 9 dtk (maks 3x)" --> D
    E -- "Ketuk Kartu Salah (ke-1)" --> F["Wiggle 450ms + SFX Ramah → Ulang SFX Soal"]
    F --> E
    E -- "Ketuk Kartu Salah (ke-2+)" --> G["Kartu di wrongCardIds Meredup/Mengecil & Nonaktif → Ulang SFX Soal"]
    G --> E
    E -- "Ketuk Kartu Benar" --> H["Kunci Input + Perayaan + VO Nama Benda + Bintang +1"]
    H --> I{"Sudah 5 Soal?"}
    I -- "Belum" --> C
    I -- "Sudah" --> J["Layar Akhir Ronde (Konfeti + Pujian)"]
    J --> K{"Pilihan Akhir"}
    K -- "Main Lagi" --> B
    K -- "Beranda" --> A
```

### Aturan Penentuan Soal & Pengecoh (*Deterministic Rules*)
1. **Kategori tunggal (`animals` / `vehicles` / `home_nature`):** 5 item dalam kategori tersebut muncul tepat 1 kali per ronde dengan urutan diacak.
2. **Mode `mix` (Campur Semua):** pilih 5 item unik dari 15 item. Usahakan meminimalkan tumpang tindih dengan 5 item dari ronde tepat sebelumnya (`lastRoundItemIds`), namun tetap fallback ke pool penuh bila pool tersisa `< 5`.
3. **Pengecoh (*Distractors*):**
   - Harus unik dan `!== target.id`.
   - Prioritaskan item yang **tidak** ada di `target.confusableWith`.
   - **Fallback wajib:** bila pool kategori tunggal setelah menyaring `confusableWith` menyisakan kurang dari jumlah pengecoh yang dibutuhkan, ambil pengecoh dari kategori lain (bukan menyebabkan infinite loop atau error).
   - Posisi kartu (urutan array `options`) selalu diacak ulang (Fisher–Yates shuffle).

### Aturan Deterministik `wrongAttempts` & Kartu `dimmed`
Variabel state per soal: `wrongAttempts: number` (mulai `0`) dan `wrongCardIds: string[]` (unik).

- Saat anak mengetuk kartu **salah** (`cardId !== target.id`) yang belum `dimmed`:
  1. `wrongAttempts += 1`.
  2. Tambahkan `cardId` ke `wrongCardIds` (bila belum ada).
  3. **Jika `wrongAttempts < 2`:** kartu `cardId` memainkan animasi `wiggle`, tetap aktif (masih bisa diketuk), putar feedback salah + ulang SFX soal.
  4. **Jika `wrongAttempts >= 2`:** **semua** kartu yang ID-nya berada di `wrongCardIds` masuk state `dimmed` (`opacity: 0.35`, `scale: 0.90`, `disabled: true`, `aria-disabled="true"`), sehingga:
     - Pada **2 kartu** (`A` benar, `B` salah): salah ke-1 ketuk `B` → goyang; salah ke-2 ketuk `B` → `B` meredup & nonaktif, menyisakan `A`.
     - Pada **3 kartu** (`A` benar, `B` & `C` salah): salah ke-1 ketuk `B` → goyang; salah ke-2 ketuk `C` → **`B` dan `C`** meredup & nonaktif, menyisakan `A`. Bila salah ke-2 kembali ketuk `B` → `B` meredup & nonaktif, `C` tetap aktif hingga diketuk salah.
- Ketukan pada kartu `disabled` / `dimmed` langsung diabaikan tanpa penalti maupun suara.

### State Machine Ronde

```mermaid
stateDiagram-v2
    [*] --> Loading
    Loading --> Home: Preload minimal siap
    Loading --> ErrorFallback: Gagal muat katalog/aset kritis
    ErrorFallback --> Loading: Tombol Coba Lagi

    Home --> ParentGateHold: pointerdown ikon Parent
    ParentGateHold --> ParentSettings: Tahan >= 3000ms
    ParentGateHold --> Home: pointerup / cancel / leave / visibilitychange
    ParentSettings --> Home: Tutup

    Home --> PlayingIntro: Pilih Kategori / Campur
    PlayingIntro --> WaitingTap: SFX soal selesai atau AUDIO_PLAY_TIMEOUT_MS
    WaitingTap --> PlayingIntro: Ketuk Speaker (debounce) / Auto-replay (< 3x)
    WaitingTap --> WrongFeedback: Ketuk kartu salah (aktif)
    WrongFeedback --> PlayingIntro: Wiggle selesai → replay SFX soal
    WaitingTap --> CorrectCelebration: Ketuk kartu benar (input dikunci)
    CorrectCelebration --> PlayingIntro: Jeda selesai & Soal < 5
    CorrectCelebration --> RoundComplete: Jeda selesai & Soal == 5
    RoundComplete --> PlayingIntro: Main Lagi
    RoundComplete --> Home: Beranda
```

### Aturan Orkestrasi & Pembatalan Audio (*Concurrency Rules*)
- **Cancellation Token (`sessionToken` / `questionToken`):** Setiap transisi soal atau penekanan tombol Home/Speaker/Benar menaikkan `audioSeqId`. Semua callback audio (`onEnded`) atau timer `setTimeout` (`autoReplay`, `advanceDelay`) wajib memeriksa `capturedSeqId === currentSeqId`; jika tidak cocok, langsung **no-op**.
- **Single-channel teratur:** SFX soal dan VO pengucapan tidak boleh saling bertumpuk.
- **Prioritas gangguan (*interruption*):**
  1. Ketuk **Home** → hentikan seluruh audio & timer segera.
  2. Ketuk **kartu benar** → hentikan SFX/replay aktif, kunci input, jalankan `[feedback_correct_sfx (bila aktif)] → [vo[lang] (bila aktif)]` → lanjut otomatis setelah `max(CORRECT_MIN_HOLD_MS, voDuration + 400ms)`.
  3. Ketuk **Speaker** saat `WaitingTap` atau `PlayingIntro` (lewat debounce `300 ms`) → batalkan audio aktif, reset `autoReplayCount = 0`, putar ulang SFX soal.
  4. `visibilitychange` (`hidden`) → hentikan seluruh audio & timer auto-replay; saat kembali (`visible`), resume `AudioContext` pada interaksi berikutnya atau tampilkan tombol Speaker berdenyut (jangan auto-play mengejutkan di tengah perpindahan aplikasi).

---

## 5. UX, Tata Letak & Aksesibilitas

### Gaya Visual
- **Ilustrasi 2D flat/kartun ramah anak** dengan **garis tepi tebal (*bold outline*)**, warna hangat/cerah, dan **kontras tinggi** terhadap latar kartu polos.
- Format aset utama: **SVG** (vektor tajam, ukuran kecil) atau **WebP/PNG transparan** maks. `512×512 px`.

### Layout Responsif (Portrait & Landscape)

| Orientasi / Perangkat | Susunan Elemen |
| :--- | :--- |
| **HP Portrait** | Header tipis (Home, 5 bintang progres, ikon Parent) → area tengah-atas tombol Speaker besar → area bawah: **2 kartu** ditumpuk vertikal atau 2 kolom besar; **3 kartu** disusun 2 di atas + 1 di tengah bawah. |
| **Tablet / Landscape** | Header tipis → tombol Speaker besar di tengah atas → **2 atau 3 kartu sejajar horizontal** dengan jarak (*gap*) lega agar salah ketuk minim. |

### Ergonomi Balita & Proteksi Browser Sentuh
- **Area ketuk minimal:** ≥ `96×96 px` untuk kontrol (Home, Speaker, Parent); kartu jawaban selebar ~38–44% (2 pilihan) atau ~28–31% (3 pilihan) dengan `gap` minimal `16–24 px`.
- **Proteksi default browser wajib (CSS global pada area game):**
  ```css
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;   /* Cegah menu long-press iOS saat tahan Parent Gate */
  touch-action: manipulation;    /* Cegah double-tap zoom */
  overscroll-behavior: none;     /* Cegah pull-to-refresh */
  ```
- **Tipografi (Parent Area & label opsional):** Font *rounded sans-serif* **self-hosted lokal** (mis. `Nunito`, `Fredoka`, atau `Quicksand`, dengan fallback system sans-serif) — **dilarang memakai Google Fonts CDN** agar benar-benar offline & bebas pelacakan.
- **Aksesibilitas & Reduced Motion:**
  - Setiap tombol/kartu interaktif memiliki `aria-label` deskriptif dan mendukung fokus keyboard (`Tab`, `Enter`, `Space`) untuk kemudahan aksesibilitas dan pengujian E2E.
  - Hormati `prefers-reduced-motion`: kurangi amplitudo `wiggle` dan matikan partikel konfeti berlebih, namun pertahankan perubahan warna/border/skala yang jelas.

---

## 6. Spesifikasi Konten MVP (15 Item / 3 Kategori)

Seluruh item dirancang memiliki bunyi ikonik, ramah balita (tidak mengagetkan), dan akrab bagi anak di Indonesia.

### Kategori 1: Hewan (`animals`)
| ID | Nama (`id`) | Name (`en`) | Karakter SFX | Skrip VO (`id`) | Skrip VO (`en`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `cat` | Kucing | Cat | Mengeong jelas 2× | "Ini kucing! Meong!" | "It's a cat! Meow!" |
| `dog` | Anjing | Dog | Menggonggong ramah 2× | "Ini anjing! Guk guk!" | "It's a dog! Woof woof!" |
| `rooster` | Ayam | Rooster | Berkokok ceria | "Ini ayam! Kukuruyuk!" | "It's a rooster! Cock-a-doodle-doo!" |
| `cow` | Sapi | Cow | Melenguh panjang lembut | "Ini sapi! Mooo!" | "It's a cow! Moo!" |
| `duck` | Bebek | Duck | Mengwek 3× | "Ini bebek! Kwek kwek!" | "It's a duck! Quack quack!" |

### Kategori 2: Kendaraan (`vehicles`)
| ID | Nama (`id`) | Name (`en`) | Karakter SFX | Skrip VO (`id`) | Skrip VO (`en`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `car` | Mobil | Car | Klakson *tin-tin* + mesin halus | "Ini mobil! Tin tin!" | "It's a car! Beep beep!" |
| `train` | Kereta Api | Train | Peluit *tut-tut* + ritme rel | "Ini kereta api! Tut tut!" | "It's a train! Choo choo!" |
| `airplane` | Pesawat | Airplane | Deru pesawat melintas lembut | "Ini pesawat! Wuuush!" | "It's an airplane! Zoom!" |
| `motorcycle` | Motor | Motorcycle | Mesin motor *brmm* ramah | "Ini motor! Brmm brmm!" | "It's a motorcycle! Vroom vroom!" |
| `ambulance` | Ambulans | Ambulance | Sirene pendek tidak memekakkan | "Ini ambulans! Ninu ninu!" | "It's an ambulance! Wee-woo!" |

### Kategori 3: Rumah & Alam (`home_nature`)
| ID | Nama (`id`) | Name (`en`) | Karakter SFX | Skrip VO (`id`) | Skrip VO (`en`) |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `rain` | Hujan | Rain | Rintik hujan hangat & merata | "Ini hujan! Tik tik!" | "It's rain! Pitter-patter!" |
| `doorbell` | Bel Pintu | Doorbell | Bunyi *ding-dong* jernih | "Ini bel pintu! Ding dong!" | "It's a doorbell! Ding dong!" |
| `alarm_clock` | Jam Beker | Alarm Clock | Dering klasik *kring-kring* | "Ini jam beker! Kring kring!" | "It's an alarm clock! Ring ring!" |
| `telephone` | Telepon | Telephone | Dering telepon rumah ramah | "Ini telepon! Halo!" | "It's a telephone! Ring, hello!" |
| `ocean_waves` | Ombak Pantai | Ocean Waves | Debur ombak pantai tenang | "Ini ombak pantai! Syuuur!" | "It's ocean waves! Whoosh!" |

### Aset Audio Sistem
| ID (`systemAudio`) | Fungsi | Bahasa |
| :--- | :--- | :--- |
| `promptGuess` | "Suara apa ini?" / "What sound is this?" | `id` & `en` |
| `feedbackTryAgain` | "Yuk coba lagi!" / "Try again!" | `id` & `en` |
| `feedbackCorrectSfx` | Chime/sorak lembut saat benar | Universal |
| `feedbackWrongSfx` | Bunyi *boing* pendek & lembut saat salah | Universal |
| `roundCompleteSfx` | Fanfare pendek ceria akhir ronde | Universal |
| `roundCompleteVo` | "Hebat! Semua bintang penuh!" / "Yay! All stars complete!" | `id` & `en` |
| `uiTapSfx` | Klik lembut tombol navigasi (opsional) | Universal |

### Budget & Standar File Aset
| Jenis Aset | Format Rekomendasi | Batas Ukuran | Standar Kualitas |
| :--- | :--- | :--- | :--- |
| Ilustrasi item & kategori | `SVG` (utama) atau `WebP` | `≤ 25 KB` (SVG) / `≤ 60 KB` (WebP) | Rasio 1:1, kanvas aman dengan *padding* 10% |
| SFX soal (1,5–3,0 dtk) | `MP3` (mono, 64–96 kbps) | `≤ 80 KB` / file | Normalisasi loudness sekitar `-16 LUFS`, tanpa *clipping* |
| VO item/sistem (1,5–2,5 dtk) | `MP3` (mono, 64–96 kbps) | `≤ 60 KB` / file | Jelas, hangat, tempo agak pelan ramah balita |
| Total paket MVP | — | **`≤ 5 MB`** | Memastikan instalasi & caching offline cepat |

---

## 7. Technical Specifications & Engineering Contracts

### 7.0 Tech Stack Terkunci (MVP)

| Lapisan | Pilihan Terkunci | Catatan Implementasi |
| :--- | :--- | :--- |
| **Build & UI** | **Vite + React + TypeScript** | Strict TS; bundle ringan, build cepat, tanpa overhead SSR. |
| **Styling & Animasi** | **Tailwind CSS + CSS Keyframes** | Utility classes responsif portrait/landscape + animasi `wiggle`/`bounce`/`pulse` + `prefers-reduced-motion`. |
| **Audio** | **Web Audio API native** | Modul tunggal `audioController.ts` (nol dependency tambahan). |
| **PWA & Offline** | **`vite-plugin-pwa` (Workbox)** | Generate `manifest.json`, content-hashed precache, dan kontrol update aman di layar `Home`. |
| **Font Lokal** | **`@fontsource/nunito`** (atau `@fontsource/fredoka`) | Di-bundle lokal saat build; nol request ke Google Fonts CDN. |
| **Validasi Skema** | **Zod** | Digunakan oleh `catalogValidator` (build-time) dan `prefsStore` (runtime). |
| **Unit & E2E Test** | **Vitest + Playwright** | Vitest untuk logika murni; Playwright untuk E2E menggunakan `data-testid`. |
| **Hosting** | **Static Hosting HTTPS** (Cloudflare Pages / Vercel / Netlify) | Header `immutable` untuk aset hashed, `no-cache` untuk `index.html`, `manifest.json`, & `sw.js`. |

### Struktur Proyek yang Disarankan (Untuk Agent / Worker)

```text
public/
  assets/
    categories/*.svg
    items/*.svg
    audio/sfx/*.mp3
    audio/vo/{id,en}/*.mp3
    audio/system/{id,en}/*.mp3
  catalog.json
  icons/ (192, 512, maskable, apple-touch-icon-180)
scripts/
  validate-catalog.ts     # Build-time validator (exit non-zero bila gagal)
src/
  config/constants.ts     # GAME_CONFIG
  core/
    roundGenerator.ts     # Pure
    scaffolding.ts        # Pure
    gameMachine.ts        # Pure
  services/
    audioController.ts    # Web Audio API + audioSeqId + timeout safeguard
    prefsStore.ts         # localStorage + Zod + in-memory fallback
    inputGuard.ts         # Single pointerId + Parent Gate helper
  components/             # Home, Playing, RoundComplete, ParentGate, ParentSettings, ErrorFallback
  App.tsx
  main.tsx
tests/
  unit/                   # Vitest
  e2e/                    # Playwright
```

Seluruh implementasi wajib mematuhi batas modul dan kontrak arsitektur berikut:

```mermaid
flowchart LR
    subgraph Device["Perangkat Pengguna (Browser / PWA)"]
        UI["UI Layer (Screens, Layout, Animasi)"]
        SM["Game State Machine & Round Engine (Pure Logic)"]
        Audio["Audio Controller (Web Audio API + Seq Queue)"]
        Input["Input Guard (Single pointerId + Parent Gate)"]
        Prefs["Prefs Store (localStorage + In-Memory Fallback)"]
        Catalog["Content Catalog (Validated JSON)"]
        SW["Service Worker (Versioned Offline Cache)"]
    end

    Input --> UI
    UI --> SM
    SM --> Catalog
    SM --> Audio
    UI --> Prefs
    Prefs --> SM
    Prefs --> Audio
    SW -. "Cache shell, font, SVG, MP3" .-> Audio
    SW -. "Cache shell & ilustrasi" .-> UI
```

### 7.1 Kontrak Audio Controller (`Web Audio API`)
- **Wajib menggunakan `Web Audio API`** (pre-decoded `AudioBuffer` + per-asset `GainNode`), bukan `<audio>` HTML biasa, demi latensi rendah dan kontrol volume/interupsi stabil di mobile.
- **Audio Unlock:** `AudioContext.create()` & `resume()` dipicu langsung di dalam handler `pointerdown` pertama pengguna di layar Home.
- **Interupsi iOS/Safari:** Tangani state `AudioContext.state === "suspended" | "interrupted"`; panggil `resume()` saat interaksi pengguna berikutnya. Dokumentasikan pada QA bahwa *hardware mute switch* iOS dapat membisukan output Web Audio (perilaku platform).
- **Anti-Deadlock:** Metode `playClip(clip, seqId)` **selalu resolve** paling lambat pada `AUDIO_PLAY_TIMEOUT_MS` (5 dtk) walaupun file gagal di-decode, 404, atau browser tidak menembakkan event `ended`.
- **Loudness Gain:** Kalikan output dengan `clip.gain ?? 1.0` agar ketidakseimbangan kekerasan suara dapat disetel lewat JSON tanpa *re-export* MP3.

### 7.2 Kontrak Input & Parent Gate
- **Single-pointer tracking:** Simpan `activePointerId` pada `pointerdown`. Abaikan semua event `pointerdown`/`pointerup` dengan `pointerId !== activePointerId` sampai pointer utama dilepas/dibatalkan (mencegah *palm/multi-touch glitches*).
- **Parent Gate cancel paths:** Progres tahan-3-detik (`requestAnimationFrame` atau timer berbasis `performance.now()`) **wajib langsung reset ke `0`** pada salah satu event: `pointerup` sebelum `3000 ms`, `pointercancel`, `pointerleave`, atau `visibilitychange` (`hidden`).
- **Context menu suppression:** Panggil `preventDefault()` pada `contextmenu` di area kontrol & Parent Gate.

### 7.3 Batas Modul (Pure Logic vs Side Effects)

Pisahkan logika murni dari DOM/Audio agar mudah di-unit-test oleh agent maupun developer:

| Modul | Sifat | Tanggung Jawab / Fungsi Utama |
| :--- | :--- | :--- |
| `config` | Konstanta | `GAME_CONFIG` (seluruh angka timing, scaffolding, budget) |
| `catalogValidator` | Build-time script | Validasi skema JSON, ID unik, keberadaan file aset, dan batas ukuran file |
| `roundGenerator` | **Pure** | `createRound(catalog, categoryId, lastRoundItemIds, choiceMode, rng): RoundState` |
| `scaffolding` | **Pure** | `applyCardTap(question, cardId): { nextQuestion, outcome: "correct" \| "wrong_first" \| "wrong_dim" \| "ignored" }` |
| `gameMachine` | **Pure** | Transisi eksplisit antar state (`Loading`, `Home`, `PlayingIntro`, `WaitingTap`, `WrongFeedback`, `CorrectCelebration`, `RoundComplete`, `ParentGateHold`, `ParentSettings`, `ErrorFallback`) |
| `audioController` | Side effect | Wrapper Web Audio API, decoding cache, `GainNode`, `audioSeqId` cancellation, timeout safeguard |
| `prefsStore` | Side effect | `loadPrefs()` & `savePrefs(partial)` dengan `try/catch` + in-memory fallback + validasi schema |
| `ui` | Side effect | Render layar responsif, animasi, `data-testid` & `aria-label` |

### 7.4 Kontrak `data-testid` (Memudahkan Automated / E2E Test)
Gunakan identifier stabil berikut pada elemen kunci:
- Layar Home: `btn-play-mix`, `btn-category-animals`, `btn-category-vehicles`, `btn-category-home_nature`, `btn-parent-gate`
- Layar Bermain: `btn-home`, `progress-stars`, `btn-speaker`, `card-option-{itemId}` (dengan atribut `data-state="active|dimmed|correct|wrong"`)
- Layar Akhir Ronde: `screen-round-complete`, `btn-play-again`, `btn-back-home`
- Parent Area: `panel-parent-settings`, `toggle-lang-id`, `toggle-lang-en`, `toggle-feedback-sfx`, `toggle-vo`, `select-choice-auto`, `select-choice-2`, `select-choice-3`, `btn-parent-close`
- Fallback/Loading: `screen-loading`, `screen-error`, `btn-retry-load`

---

## 8. Skema Data, Konfigurasi & Validasi Aset

### 8.1 Contoh Lengkap Skema `catalog.json`

```json
{
  "schemaVersion": "1.0",
  "systemAudio": {
    "promptGuess": {
      "id": { "src": "/assets/audio/system/id/prompt_guess.mp3", "gain": 1.0 },
      "en": { "src": "/assets/audio/system/en/prompt_guess.mp3", "gain": 1.0 }
    },
    "feedbackTryAgain": {
      "id": { "src": "/assets/audio/system/id/try_again.mp3", "gain": 1.0 },
      "en": { "src": "/assets/audio/system/en/try_again.mp3", "gain": 1.0 }
    },
    "feedbackCorrectSfx": { "src": "/assets/audio/system/correct.mp3", "gain": 0.9 },
    "feedbackWrongSfx": { "src": "/assets/audio/system/wrong_soft.mp3", "gain": 0.8 },
    "roundCompleteSfx": { "src": "/assets/audio/system/round_complete.mp3", "gain": 0.95 },
    "roundCompleteVo": {
      "id": { "src": "/assets/audio/system/id/round_complete.mp3", "gain": 1.0 },
      "en": { "src": "/assets/audio/system/en/round_complete.mp3", "gain": 1.0 }
    },
    "uiTapSfx": { "src": "/assets/audio/system/ui_tap.mp3", "gain": 0.6 }
  },
  "categories": [
    {
      "id": "animals",
      "label": { "id": "Hewan", "en": "Animals" },
      "icon": "/assets/categories/animals.svg",
      "accentColor": "#F59E0B"
    }
  ],
  "items": [
    {
      "id": "cat",
      "categoryId": "animals",
      "label": { "id": "Kucing", "en": "Cat" },
      "image": "/assets/items/cat.svg",
      "sfx": { "src": "/assets/audio/sfx/cat.mp3", "gain": 1.0 },
      "vo": {
        "id": { "src": "/assets/audio/vo/id/cat.mp3", "gain": 1.0 },
        "en": { "src": "/assets/audio/vo/en/cat.mp3", "gain": 1.0 }
      },
      "confusableWith": []
    }
  ]
}
```

### 8.2 Skema Preferensi Lokal (`localStorage` key: `bunyiceria.prefs`)

```json
{
  "prefsVersion": 1,
  "language": "id",
  "feedbackSfxEnabled": true,
  "voEnabled": true,
  "choiceMode": "auto"
}
```

Aturan resiliensi `prefsStore`:
- Bungkus `localStorage.getItem` / `setItem` dalam `try/catch` (aman pada mode Private/Incognito atau kuota penuh).
- Jika JSON rusak atau `prefsVersion` tidak dikenal, reset ke nilai default tanpa crash.
- Gunakan store *in-memory* sebagai fallback transparan selama sesi berjalan.

### 8.3 Aturan Validasi Build-Time (`catalogValidator`)
Skrip validasi wajib gagal (*non-zero exit code*) bila menemukan:
1. `id` duplikat pada `categories` atau `items`.
2. `categoryId` pada item tidak ada di `categories`.
3. Ada ID di `confusableWith` yang tidak terdaftar atau merujuk ke dirinya sendiri.
4. Ada path file gambar/SFX/VO yang tidak eksis di direktori aset publik.
5. Ada field `gain` di luar rentang aman `0.0 – 1.5`.
6. Ukuran file individu melebihi budget (atau total aset `> 5 MB` memberi warning/error).

---

## 9. PWA, Offline, Security & Error Handling

### 9.1 Loading & Caching Strategy
- **Shell, font lokal, `catalog.json`, ikon kategori, dan aset sistem** di-*precache* saat Service Worker `install`.
- **Aset 15 item MVP** (total target `≤ 5 MB`) di-*precache* seluruhnya agar mode offline 100% langsung terjamin setelah kunjungan pertama selesai.
- Saat pemuatan pertama di jaringan lambat, tampilkan **layar loading visual ramah anak** (ilustrasi + bar progres animasi lembut, tanpa spinner teks teknis).

### 9.2 Service Worker Update & Cache Versioning
- Gunakan nama file ber-*content hash* untuk JS/CSS/aset produksi dengan header `Cache-Control: public, max-age=31536000, immutable`.
- File `index.html`, `manifest.json`, dan `sw.js` wajib menggunakan `Cache-Control: no-cache` agar update dapat terdeteksi.
- **Aturan update aman anak:** Unduh versi baru di belakang layar, **jangan pernah auto-reload di tengah ronde aktif**. Aktifkan versi baru hanya saat aplikasi berada di layar `Home` atau pada pembukaan aplikasi berikutnya.

### 9.3 Manifest & Metadata iOS
- Wajib sertakan `manifest.json`: `name`, `short_name` (`BunyiCeria`), `display: "standalone"`, `orientation: "any"`, `theme_color`, `background_color`, ikon `192×192`, `512×512`, dan varian `maskable`.
- Sertakan meta tag iOS terpisah: `apple-touch-icon` (`180×180`), `apple-mobile-web-app-capable`, dan `viewport-fit=cover` untuk perangkat ber-*notch*.
- Wajib dilayani melalui **HTTPS** (kecuali `localhost` untuk pengembangan).

### 9.4 Error Handling & Graceful Degradation
- **Error Boundary / Fallback UI:** Jika katalog gagal dimuat atau terjadi runtime error tak terduga, tampilkan `screen-error` ramah dengan ilustrasi sederhana dan tombol ikon `btn-retry-load` (jangan pernah *blank white screen*).
- **Gambar kartu gagal load:** Tampilkan SVG fallback sederhana dengan warna aksen kategori sehingga kartu tetap bisa diketuk dan permainan tidak macet.
- **Audio gagal decode:** `audioController` mencatat warning di console (dev) dan langsung resolve via safeguard agar state machine lanjut ke `WaitingTap` tanpa deadlock.
- **Security / CSP:** Siapkan konfigurasi CSP ketat yang mengizinkan `default-src 'self'`, `media-src 'self' blob:`, `img-src 'self' data:`, dan `connect-src 'self'` (tanpa domain pihak ketiga).

---

## 10. Non-Goals (Di Luar Ruang Lingkup MVP)

Fitur-fitur berikut sengaja **tidak dimasukkan** ke v1.0/v1.1 MVP:
- Akun pengguna, login, backend, database cloud, atau sinkronisasi antar perangkat.
- Leaderboard, skor angka kompetitif, timer hitung mundur, atau sistem nyawa.
- Iklan, *in-app purchase*, atau analitik/telemetry pihak ketiga.
- Mode **Papan Suara Bebas (*Soundboard*)** & buku stiker (*sticker book*).
- Upload/rekam suara kustom oleh orang tua.
- Bahasa selain Indonesia & Inggris.
- Remote config atau lebih dari 3 kategori / 15 suara di MVP.

---

## 11. Testing, Device QA Matrix & Acceptance Criteria

### 11.1 Unit Test Minimal (Logika Murni)
- `roundGenerator`:
  - Menghasilkan tepat `5` soal unik untuk setiap kategori tunggal dan `mix`.
  - Mode `auto` menghasilkan `2` pilihan pada indeks `0–1` dan `3` pilihan pada indeks `2–4`.
  - Mode terkunci `2` atau `3` selalu menghasilkan jumlah pilihan yang sesuai.
  - Tidak pernah menghasilkan duplikat dalam `options` atau `target` hilang dari `options`.
  - Mematuhi `confusableWith` dan tetap fallback aman bila pool kategori tunggal tidak cukup.
  - Mode `mix` menghindari pengulangan item dari ronde sebelumnya bila memungkinkan.
- `scaffolding`:
  - Salah ke-1 → `wrongAttempts === 1`, outcome `wrong_first`, kartu belum `dimmed`.
  - Salah ke-2 (pada kartu yang sama di soal 2 kartu) → `wrongAttempts === 2`, outcome `wrong_dim`, kartu salah menjadi `dimmed`.
  - Salah ke-2 (pada kartu **berbeda** di soal 3 kartu) → **kedua** kartu di `wrongCardIds` menjadi `dimmed`.
  - Ketukan pada kartu `dimmed` → outcome `ignored`, state tidak berubah.
  - Ketukan pada kartu benar → outcome `correct`.
- `prefsStore`:
  - Fallback aman ke default bila `localStorage` melempar exception atau berisi JSON rusak.
- `catalogValidator`:
  - Lolos pada `catalog.json` valid; gagal bila ada ID duplikat, `confusableWith` tak dikenal, atau file aset hilang.

### 11.2 E2E / Otomatisasi Browser
- Alur penuh ronde 5 soal (mulai dari Home → verifikasi 2→3 pilihan → ketuk salah 2× → verifikasi `data-state="dimmed"` → selesaikan 5 soal → verifikasi `screen-round-complete`).
- Parent Gate: ketukan singkat tidak membuka panel; tahan `>= 3000 ms` membuka `panel-parent-settings`.
- Persistensi preferensi bahasa (`id` ↔ `en`) & `choiceMode` setelah `reload()`.
- Uji spam ketukan (5× klik cepat pada kartu benar & speaker) tidak melompati soal atau merusak jumlah bintang.

### 11.3 Real-Device QA Matrix (Wajib Sebelum Rilis)
| Perangkat / Skenario | Checklist Wajib |
| :--- | :--- |
| **iPhone / iPad (Safari iOS)** | Web Audio unlock berjalan di ketukan pertama, Parent Gate tidak memicu popup *copy/save*, *Add to Home Screen* tampil rapi, cek perilaku *silent switch*, mode *airplane* berjalan penuh. |
| **Android (Chrome)** | Install PWA (`standalone`), *back button* / *pull-to-refresh* tidak merusak ronde, *multi-touch* (2 jari sekaligus) tidak memicu double transition. |
| **Rotasi Layar** | Transisi portrait ↔ landscape di tengah soal tidak mereset state soal maupun memotong kartu. |
| **Backgrounding** | Pindah aplikasi / kunci layar saat SFX berjalan → suara & auto-replay langsung berhenti. |

### 11.4 Acceptance Criteria (Definition of Done MVP)
- [ ] Balita dapat menyelesaikan 1 ronde 5 soal tanpa membaca teks.
- [ ] Seluruh 3 kategori + `mix` berjalan sesuai aturan unik, acak, dan `confusableWith`.
- [ ] `choiceMode = "auto"` menampilkan 2 kartu di soal 1–2 dan 3 kartu di soal 3–5.
- [ ] Aturan *no-fail* dan `dimmed` setelah `wrongAttempts >= 2` berjalan deterministik sesuai Section 4.
- [ ] Audio selalu teratur (tidak tumpang tindih), punya tombol replay dengan debounce, auto-replay maks 3×, dan fallback anti-deadlock `5000 ms`.
- [ ] Parent Gate tahan-3-detik aman dari ketukan singkat & context menu; preferensi tersimpan lintas reload dan tahan *storage error*.
- [ ] `catalogValidator` dan seluruh unit test lolos.
- [ ] PWA ter-install, font self-hosted, bebas request pihak ketiga, dan 100% berfungsi offline setelah muat pertama.

---

## 12. Agent / Worker Execution Playbook

Agar pengerjaan bisa dibagi rapi oleh developer maupun AI coding agent/worker tanpa salah interpretasi, eksekusi dalam milestone berurutan:

| Milestone | Scope Tugas | Output / DoD |
| :--- | :--- | :--- |
| **M0 — Scaffold & Asset Validator** | Setup proyek **Vite + React + TypeScript + Tailwind CSS + `vite-plugin-pwa`**, `@fontsource/nunito`, `Zod`, `Vitest`, `Playwright`, `GAME_CONFIG`, skema `catalog.json`, dan skrip `scripts/validate-catalog.ts`. | Build kosong jalan; `catalogValidator` lulus pada katalog *placeholder*. |
| **M1 — Pure Core Logic & Unit Tests** | Implementasi `roundGenerator`, `scaffolding`, `gameMachine`, dan `prefsStore` tanpa dependensi DOM. | Seluruh unit test Section 11.1 hijau. |
| **M2 — Audio Controller & Vertical Slice (4 Item)** | Implementasi `audioController` (Web Audio API + `audioSeqId` + timeout safeguard) + katalog awal 4 item (`cat`, `car`, `rain`, `doorbell`). | Bisa dimainkan penuh di browser dengan aset *placeholder*, termasuk unlock & anti-deadlock. |
| **M3 — UI Screens, Input Guard & Parent Gate** | Layar Home, Playing (portrait & landscape), Round Complete, Parent Gate tahan-3-detik, Parent Settings, proteksi CSS sentuh, `data-testid` lengkap. | E2E test Section 11.2 hijau; uji langsung ke balita bisa dilakukan di sini. |
| **M4 — PWA Offline & Hardening** | `manifest.json`, ikon maskable + `apple-touch-icon`, Service Worker cache-versioned (update aman di Home), Error Boundary, fallback gambar, CSP headers. | Mode *airplane* offline penuh lulus; tidak ada request eksternal. |
| **M5 — Konten Final 15 Item & Real-Device QA** | Masukkan 15 ilustrasi final + 15 SFX + 30 VO + audio sistem ternormalisasi, jalankan `catalogValidator`, uji matriks perangkat fisik Section 11.3. | Semua Acceptance Criteria Section 11.4 tercentang; siap rilis publik. |

### Kandidat Iterasi v1.1 (Setelah MVP Terbukti Disukai)
- Mode **Papan Suara Bebas (*Explore / Soundboard*)**.
- **Buku Stiker** sederhana (1 stiker terbuka tiap selesai ronde).
- Paket kategori tambahan (*Alat Musik*, *Burung & Serangga*, *Aktivitas Sehari-hari*).
