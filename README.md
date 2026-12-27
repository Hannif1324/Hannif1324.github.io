<!-- [AGENT-GENERATED]
Description : Web portfolio repository overview for hannif1324.github.io
Created     : 2026-12-27
Modified    : 2026-12-28
Part of     : Hannif1324.github.io
-->

# hannif1324.github.io

Portofolio web interaktif milik **Hannif Risky Sutiyono Putra (`Hanns`)** — Full-Stack Software Engineer & Product Builder berbasis di Kediri, Jawa Timur.

- **Live URL**: [https://hannif1324.github.io](https://hannif1324.github.io)
- **GitHub**: [https://github.com/Hannif1324](https://github.com/Hannif1324)
- **Kontak**: `infohanns@gmail.com` · WA `0881-2125-819` · IG `@hanns.me`

## Fitur Utama
- Zero build step (HTML5 semantik, CSS3 modern, Vanilla ES6 + CDN ES Module) — langsung siap tayang di **GitHub Pages**.
- Dual theme instan: **Charcoal Warm Amber (Dark)** ↔ **Clean Swiss (Light)** dengan penyimpanan preferensi `localStorage` dan sinkronisasi penuh ke shader Three.js.
- **Tier 3 Motion Engine — GSAP `3.13.0` + Lenis `1.3.4` + Three.js `0.174.0`** ([webgl-stage.js](webgl-stage.js) & [motion.js](motion.js)):
  - **3-Act Scroll-Driven 3D Particle Morphing** (1 draw call GPU, `0 MB` `.glb`): **Orbital Ring** (Hero) → **Fibonacci Network Globe + Data Arcs** (Tentang & Layanan) → **Isometric 3-Tier Server Grid** (Arsitektur & Proyek).
  - **Lenis Smooth Momentum Scroll** tersinkron ke `gsap.ticker`, **GSAP `SplitText`** reveal judul editorial, **GSAP `Flip`** morphing filter proyek, dan **GSAP `quickTo()`** untuk *trailing amber cursor ring* & *magnetic CTAs*.
  - **Pinned Horizontal Project Gallery** di desktop (`>= 1024px`) dengan *velocity skew* halus (otomatis kembali ke grid vertikal di mobile & saat difilter `< 3` kartu).
  - **Mini 3D Interactive Architecture Viewer** di dalam modal studi kasus (kubus kaca 3D, paket cahaya amber bergerak, drag untuk putar, otomatis `dispose()` saat modal ditutup).
- **Mode Tenang (`⚡` / `prefers-reduced-motion`)**: mematikan animasi berat & WebGL dengan satu klik (tersimpan di `localStorage`) plus fallback canvas 2D otomatis bila offline.
- **Animated CLI Deploy Profile Card (`#tentang`)**: kartu profil bergaya terminal *one-shot* yang hanya berjalan 1 kali saat masuk viewport (~2,2 detik: ketik perintah → loading download `0%–100%` → tampil 5 baris profil satu per satu → `HTTP 200 OK`), nol-CLS (`0px` height shift), klik-salin langsung Email & WhatsApp, berhenti total setelah selesai (reset hanya saat *page reload*), serta langsung tampil penuh pada Mode Tenang / `prefers-reduced-motion`.
- **Interactive Service Blueprint (`#layanan`)**: 4 kartu layanan berfungsi sebagai tab interaktif dengan *hover focus dimming*, *domain micro-icon*, serta panel `#serviceBlueprint` (deliverables, pipeline 4 tahap, bukti proyek terkait ke modal 3D, dan CTA *auto-fill* `#kontak` tanpa menimpa ketikan manual).
- **Two-Way Stack Cross-Highlight & Constellation (`#keahlian`)**: klik/hover kartu Tier (kiri) menyorot tile teknologi terkait di kanan, klik/hover tile (kanan) menyorot Tier & token teknologi pemiliknya di kiri, badge jumlah sistem faktual di sudut tile, hover pill proyek menyalakan *Stack Constellation* hijau seluruh teknologi yang dipakai bersama, tombol Lab R&D (`Python` / `Node.js`) melompat & menyorot kartu di `#lab`, serta navigasi panah keyboard (`← ↑ → ↓`).
- **Tech Tile Inspector**: panel detail langsung yang menampilkan peran produksi, badge frekuensi, tombol studi kasus 3D, tombol Lab R&D, dan tombol `Reset Filter`.
- **Command Palette (`Ctrl+K`)** & **Mini Terminal Interaktif (`>_`)**: navigasi cepat, pencarian studi kasus, salin kontak, dan shell interaktif (`help`, `whoami`, `stack`, `projects`, `open 01..06`, `contact`, `theme`, `motion`, `clear`).
- Showcase 6 sistem produksi lengkap dengan **UI mini-mockup** dan **modal studi kasus** berisi tile ikon teknologi berwarna.
- Form brief kontak interaktif yang langsung mengarah ke WhatsApp & Email terformat.
