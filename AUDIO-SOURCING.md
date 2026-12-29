# Panduan Pengadaan & Normalisasi Audio Asli — BunyiCeria (M5)

> [!TIP]
> **Status Saat Ini:** **Seluruh 36 SFX item + 4 SFX sistem (`correct`, `wrong_soft`, `round_complete`, `ui_tap`) sudah diganti dengan rekaman asli** (`64–96 kbps`, mono, `-16 LUFS`) menggunakan `pnpm run process:audio`.
>
> **10 slot VO sistem** (`system/{id,en}/{prompt_guess,correct_1,correct_2,try_again,round_complete}.mp3`) digenerate menggunakan **Gemini TTS** (`gemini-2.5-flash-preview-tts`, default voice `Aoede`) lewat `pnpm run generate:vo -- --force`. Soundboard & Sticker Book memutar SFX saja tanpa VO per-item.

### Sumber SFX yang Terpasang (40/40)
- **35 SFX item + 4 SFX sistem** dari [Mixkit](https://mixkit.co/free-sound-effects/) — *Mixkit Sound Effects Free License* (diizinkan gratis untuk aplikasi & game komersial/non-komersial tanpa atribusi wajib; tidak didistribusikan ulang sebagai pack mentah):
  - **Hewan (`animals`)**: `cat` (`93`, digandakan 2×), `dog` (`1`), `rooster` (`2470`), `cow` (`1747`), `goat` (`1763`)
  - **Hewan Liar (`wild_animals`)**: `lion` (`6`), `elephant` (`224`), `frog` (`1241`), `monkey` (`108`), `owl` (`2466`), `bird` (`17`)
  - **Kendaraan (`vehicles`)**: `car` (`719`), `train` (`1630`, `4.0–6.9s`), `airplane` (`1588`, `18.0–20.9s`), `motorcycle` (`2732`, `2.0–4.8s`), `ambulance` (`1644`, `6.0–8.8s`), `ship` (`715`)
  - **Rumah & Alam (`home_nature`)**: `rain` (`2393`, `7.0–9.8s`), `doorbell` (`333`), `alarm_clock` (`1003`, `3.0–5.6s`), `telephone` (`1356`, `0.0–2.8s`), `ocean_waves` (`1195`, `21.0–23.9s`), `thunder` (`2390`)
  - **Alat Musik (`instruments`)**: `drum` (`488`), `guitar` (`2320`), `piano` (`473`), `trumpet` (`2293`), `bell` (`933`), `maracas` (`599`)
  - **Tubuh & Ekspresi (`body_actions`)**: `laugh` (`2882`), `clap` (`478`), `sneeze` (`2209`), `whistle` (`616`), `footsteps` (`542`), `yawn` (`2268`)
  - **Sistem**: `system/correct` (`952`), `system/wrong_soft` (`2876`), `system/round_complete` (`600`), `system/ui_tap` (`2357`)
- **1 SFX item (`duck`)** dari [BigSoundBank](https://bigsoundbank.com/) (`#0276 Ducks`, `0.0–2.8s`) — lisensi **CC0 (Public Domain)**.

---

## Alternatif Sumber CC0 (Freesound & Kenney.nl)

> [!NOTE]
> Jika ingin mengganti salah satu SFX dengan pilihan lain dari Freesound, verifikasi ulang badge lisensi **Creative Commons 0 (CC0)** di setiap halaman. Untuk mengunduh file asli di Freesound, diperlukan akun gratis Freesound.

---

## 1. Sumber SFX Item (15 File — CC0 / Public Domain)

### Hewan (`raw-audio/sfx/`)
| File Target | Rekomendasi CC0 (Freesound) | Durasi ideal |
| :--- | :--- | :--- |
| `cat.mp3` | Cari: **"Cat Meow qubodup"** atau **"Cat Meow #2 huw2k8"** — [Cari CC0](https://freesound.org/search/?q=cat+meow&f=license%3A%22Creative+Commons+0%22) | 1,5–2,5 dtk |
| `dog.mp3` | [Single Dog Bark — kwahmah_02](https://freesound.org/people/kwahmah_02/sounds/276509/) · [Dog bark 2 — Sadiquecat](https://freesound.org/people/Sadiquecat/sounds/850823/) · [Dog_Barking.wav — ken788](https://freesound.org/people/ken788/sounds/386766/) | 1,5–2,5 dtk |
| `rooster.mp3` | [Rooster Crow 1 — BenjaminNelan](https://freesound.org/people/BenjaminNelan/sounds/434998/) · [Rooster Crowing [Processed] — cabled_mess](https://freesound.org/people/cabled_mess/sounds/385870/) · [Rooster - Crow 3 — JarredGibb](https://freesound.org/people/JarredGibb/sounds/234293/) | 2,0–3,0 dtk |
| `cow.mp3` | [Cow mooing — felix.blume](https://freesound.org/people/felix.blume/sounds/158652/) · [Cow moo #8 — spurioustransients](https://freesound.org/people/spurioustransients/sounds/513565/) | 2,0–3,0 dtk |
| `duck.mp3` | [single quack — Mikes-MultiMedia](https://freesound.org/people/Mikes-MultiMedia/sounds/418509/) · [Cartoon - Duck Quack — Breviceps](https://freesound.org/people/Breviceps/sounds/445960/) · [Loud Duck Quack — OwennewO](https://freesound.org/people/OwennewO/sounds/712507/) | 1,5–2,5 dtk |

### Kendaraan (`raw-audio/sfx/`)
| File Target | Rekomendasi CC0 (Freesound) | Durasi ideal |
| :--- | :--- | :--- |
| `car.mp3` | [Car horn beep beep — AmishRob](https://freesound.org/people/AmishRob/sounds/434199/) · [car horn.wav — keweldog](https://freesound.org/people/keweldog/sounds/186529/) · [Car Horn Honk.wav — DeVern](https://freesound.org/people/DeVern/sounds/352528/) | 1,5–2,5 dtk |
| `train.mp3` | Cari: **"Train whistle basoap"** atau **"train whistle kentspublicdomain"** — [Cari CC0](https://freesound.org/search/?q=train+whistle&f=license%3A%22Creative+Commons+0%22) | 2,0–3,0 dtk |
| `airplane.mp3` | Cari: **"Jet Flyby 2 unfa"**, **"airplane_flyby_08.wav Izmotion"**, atau **"Jet Plane Flyby.flac qubodup"** — [Cari CC0](https://freesound.org/search/?q=airplane+flyby&f=license%3A%22Creative+Commons+0%22) | 2,0–3,0 dtk |
| `motorcycle.mp3` | [Motorcycle Engine Revving — DataJuggler](https://freesound.org/people/DataJuggler/sounds/743849/) · [Motorcycle Kickstart and Rev — bone666138](https://freesound.org/people/bone666138/sounds/204278/) | 1,5–2,5 dtk |
| `ambulance.mp3` | [Ambulance Siren Passing By — Qvantor](https://freesound.org/s/807099/) · [Ambulance siren — matilde_camara](https://freesound.org/s/778644/) · [Ambulance Siren — LanDub](https://freesound.org/s/184429/) | 1,8–2,8 dtk *(atur volume lembut agar tidak mengagetkan)* |

### Rumah & Alam (`raw-audio/sfx/`)
| File Target | Rekomendasi CC0 (Freesound) | Durasi ideal |
| :--- | :--- | :--- |
| `rain.mp3` | [Rain_01.wav — Q.K.](https://freesound.org/people/Q.K./sounds/56230/) · [soft rain ambient — mariancrsz](https://freesound.org/people/mariancrsz/sounds/708681/) | 2,0–3,0 dtk |
| `doorbell.mp3` | [Doorbell Ding Dong — Qvantor](https://freesound.org/people/Qvantor/sounds/766782/) · [dingdong — jonahlpayne](https://freesound.org/people/jonahlpayne/sounds/787201/) · [DINGDONG.wav — 2887679652](https://freesound.org/people/2887679652/sounds/109015/) | 1,5–2,5 dtk |
| `alarm_clock.mp3` | [alarm clock.aif — hookhead](https://freesound.org/people/hookhead/sounds/24713/) · [Alarm clock ring — naturenotesuk](https://freesound.org/people/naturenotesuk/sounds/434237/) | 1,5–2,5 dtk |
| `telephone.mp3` | [old phone ringing — cvp1965](https://freesound.org/people/cvp1965/sounds/280456/) · [Old Phone Ring — CHallSmith](https://freesound.org/people/CHallSmith/sounds/783935/) | 1,5–2,5 dtk |
| `ocean_waves.mp3` | Cari: **"Gentle Waves - Quiet Beach amholma"**, **"Gentle small waves lapping Alex_hears_things"**, atau **"Ocean Waves.wav Noted451"** — [Cari CC0](https://freesound.org/search/?q=gentle+ocean+waves+beach&f=license%3A%22Creative+Commons+0%22) | 2,0–3,0 dtk |

---

## 2. Sumber SFX Sistem (`raw-audio/system/` — CC0)

Untuk `correct.mp3`, `wrong_soft.mp3`, `round_complete.mp3`, dan `ui_tap.mp3`, paket terbaik dan paling bersih adalah **[Kenney.nl Audio Packs](https://kenney.nl/assets/category:Audio)** (semua **CC0 1.0**, bebas komersial & tanpa atribusi wajib):
- **Interface Sounds** / **UI Audio** → pilih klik lembut untuk `ui_tap.mp3` dan nada konfirmasi lembut untuk `correct.mp3` / `wrong_soft.mp3`.
- **Music Jingles** (jika tersedia di halaman Audio Kenney) atau [Cari fanfare pendek CC0 di Freesound](https://freesound.org/search/?q=short+happy+chime+win&f=license%3A%22Creative+Commons+0%22) untuk `round_complete.mp3`.

---

## 3. Cara Proses & Validasi Otomatis (`ffmpeg`)

1. Buat struktur folder `raw-audio/`:
   ```bash
   pnpm run process:audio
   ```
2. Taruh file audio mentah (format apa pun: `.wav`, `.mp3`, `.ogg`, `.m4a`, `.flac`, `.webm`) dengan **nama dasar yang sama** seperti slot di `public/catalog.json`, misalnya:
   ```text
   raw-audio/
     sfx/
       cat.wav
       dog.wav
       train.mp3
       ...
     system/
       correct.ogg
       wrong_soft.ogg
       round_complete.wav
       ui_tap.ogg
     vo/
       id/cat.m4a
       en/cat.m4a
   ```
3. *(Opsional)* Preview daftar file yang akan diproses:
   ```bash
   pnpm exec tsx scripts/process-raw-audio.ts --dry-run
   ```
4. Jalankan normalisasi otomatis (`trim silence` → potong durasi aman → **`-16 LUFS`** `loudnorm` → fade-in/fade-out → mono **`64–96 kbps` MP3** → cek batas ukuran PRD):
   ```bash
   pnpm run process:audio
   ```
5. Verifikasi seluruh 73 aset & budget `≤ 5 MB`:
   ```bash
   pnpm run validate:catalog
   ```
6. Bila ada 1–2 suara yang terdengar sedikit terlalu keras/pelan dibanding yang lain, cukup setel nilai `gain` (`0.0 – 1.5`) di [public/catalog.json](public/catalog.json) tanpa perlu *re-export* MP3.
