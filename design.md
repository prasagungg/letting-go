# Design Document: Perahu Kertas (Let It Flow)

## 1. Konsep Utama
Aplikasi web interaktif (*mobile-first*) untuk katarsis emosional. Pengguna menulis pesan untuk seseorang yang telah tiada, yang kemudian divisualisasikan menjadi perahu kertas yang mengalir di sungai. Fokus pada ketenangan, privasi (tanpa backend), dan transisi yang halus.

## 2. Tech Stack
- **Framework:** Svelte (Vite)
- **Styling:** Vanilla CSS (menggunakan CSS Variables & Modern CSS Features seperti Grid/Flexbox, `backdrop-filter`).
- **Animasi/Render:** Svelte Transitions (`svelte/transition`) & HTML5 Canvas API murni.

## 3. Arsitektur State Management
Menggunakan Svelte Store (`src/store.js`):
- `currentPhase` (Number): Mengontrol komponen mana yang dirender.
  - `0`: `InputPhase.svelte`
  - `1`: `FoldPhase.svelte`
  - `2`: `RiverPhase.svelte`
  - `3`: `EndingPhase.svelte`
- `message` (String): Menyimpan teks sementara. Dikosongkan/dihapus saat mencapai fase akhir.

## 4. Struktur Direktori
```text
src/
├── lib/
│   ├── components/
│   │   ├── InputPhase.svelte     # Form input minimalis
│   │   ├── FoldPhase.svelte      # Animasi CSS/SVG melipat perahu
│   │   ├── RiverPhase.svelte     # Logika HTML5 Canvas untuk air
│   │   └── EndingPhase.svelte    # Teks penutup & reset state
│   ├── stores/
│   │   └── journeyStore.js       # Svelte writable stores
│   └── utils/
│       └── canvasRipples.js      # Logika fisika riak air kanvas
├── styles/
│   └── global.css                # CSS Variables & Global Resets
├── App.svelte                    # Main orchestrator (mengatur perpindahan phase)
└── main.js

```

## 5. Panduan Styling (Vanilla CSS)

### 5.1. Palet Warna (Gaya Langit Atmosferik)

Variabel CSS didefinisikan di `:root` pada `global.css`. Warna dirancang untuk bertransisi secara dinamis (siang -> senja -> malam).

```css
:root {
  /* Phase 0 & 1: Sunset / Twilight */
  --sky-sunset-top: #ff7e5f;
  --sky-sunset-bottom: #feb47b;
  
  /* Phase 2: Night Sky (Anime Aesthetic) */
  --sky-night-top: #0f2027;
  --sky-night-mid: #203a43;
  --sky-night-bottom: #2c5364;

  /* UI Elements */
  --text-primary: rgba(255, 255, 255, 0.9);
  --glass-bg: rgba(255, 255, 255, 0.1);
  --glass-border: rgba(255, 255, 255, 0.2);
  
  /* Typography */
  --font-serif: 'Playfair Display', serif; /* Untuk teks pesan yang emosional */
  --font-sans: 'Inter', system-ui, sans-serif; /* Untuk UI elements */
}

```

### 5.2. Desain Komponen UI (Smart & Clean UI)

UI tidak boleh mengganggu pemandangan. Elemen form dan tombol menggunakan efek *glassmorphism* tipis.

* **Textarea:** Tanpa border tegas, latar belakang transparan, teks rata tengah. Saat di-*focus*, tidak ada *outline* biru bawaan *browser* (gunakan `outline: none`).
* **Tombol "Lepaskan":** Berada di bagian bawah layar. Teks tebal namun warna latar transparan dengan border putih tipis. Transisi `opacity` saat disentuh/di-*hover*.

### 5.3. Manajemen Transisi (Svelte)

Gunakan direktif `in:fade` dan `out:fade` bawaan Svelte di `App.svelte` dengan durasi yang dilambatkan (misal: `duration: 1500` ms) agar perpindahan antar fase terasa seperti menarik napas panjang.

## 6. Spesifikasi HTML5 Canvas (RiverPhase.svelte)

* **Viewport:** Canvas memenuhi 100% layar (`width: 100vw; height: 100vh; display: block;`).
* **Animasi (*Game Loop*):** Gunakan `requestAnimationFrame`.
* **Objek:**
1. *Particles/Stars:* Titik putih kecil dengan opacity acak yang meluncur lambat ke bawah untuk mensimulasikan pergerakan perahu ke depan.
2. *Ripples:* Lingkaran bergradasi transparan yang membesar dan memudar saat pengguna menyentuh layar (`touchstart`).
3. *Boat (Perahu):* Gambar SVG perahu kertas yang diletakkan di tengah agak ke bawah, berayun lembut kiri-kanan menggunakan fungsi matematika `Math.sin(Date.now() / 1000)`.
