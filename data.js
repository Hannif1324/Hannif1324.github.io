/* [AGENT-GENERATED]
Description : Portfolio structured data (services, stack tiers, 15 colored tech tiles, 6 case studies with UI mini-mockups, 5 R&D labs)
Created     : 2026-12-27
Modified    : 2026-12-28
Part of     : Hannif1324.github.io
*/

/**
 * @description : Kumpulan data terstruktur untuk seluruh seksi portofolio Hannif Risky.
 * @author : Gemini Agent
 * @modified : 2026-12-28
 */
window.PORTFOLIO_DATA = {
  roles: [
    "Full-Stack Software Engineer",
    "Java Spring Boot Architect",
    "Self-Hosted DevOps Engineer",
    "Product Builder"
  ],

  marqueeItems: [
    "JAVA 21",
    "SPRING BOOT 3",
    "POSTGRESQL + POSTGIS",
    "TYPESCRIPT",
    "REACT 19",
    "ASTRO SSR",
    "SVELTEKIT 2",
    "DOCKER VPS",
    "GITHUB ACTIONS",
    "KEYCLOAK SSO",
    "MINIO S3",
    "REDIS",
    "FLYWAY",
    "TAILWIND CSS",
    "PYTHON FASTAPI",
    "REMOTION 3D"
  ],

  services: [
    {
      id: "saas",
      iconType: "layers",
      title: "Sistem Bisnis & SaaS",
      desc: "Membangun POS multi-tenant, manajemen layanan servis, dan panel operasional yang mengikuti alur bisnis nyata.",
      foot: "MULTI-TENANT · RBAC",
      deliverables: [
        "Isolasi data multi-tenant (Schema / RBAC)",
        "Panel operasional & autentikasi JWT / Keycloak SSO",
        "Cetak nota PDF resmi & pelacakan tiket/transaksi"
      ],
      pipeline: ["Discovery Alur", "Skema DB & API", "Dashboard UI", "Docker VPS"],
      projects: ["kedaimaster", "aneka", "takar"],
      briefTopic: "Proyek Klien / Sistem Web",
      briefTemplate: "Halo Hannif, saya ingin berdiskusi tentang pembangunan Sistem Bisnis / SaaS (POS, dashboard operasional, atau manajemen layanan).",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z"/><path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65"/><path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65"/></svg>'
    },
    {
      id: "ssr",
      iconType: "globe",
      title: "Portal Web & SEO SSR",
      desc: "Website publik berbasis Astro SSR & SvelteKit dengan HTML semantik cepat dan siap dirayapi Googlebot.",
      foot: "ASTRO SSR · SVELTEKIT",
      deliverables: [
        "HTML semantik Server-Side Rendering (Astro / SvelteKit)",
        "Struktur SEO, sitemap, OpenGraph & JSON-LD ramah Googlebot",
        "CMS redaksi cepat & integrasi peta interaktif (Leaflet/PostGIS)"
      ],
      pipeline: ["Arsitektur Konten", "SSR + Islands", "Audit Crawl SEO", "Deploy Produksi"],
      projects: ["kemplo", "suar", "yukstuku"],
      briefTopic: "Proyek Klien / Sistem Web",
      briefTemplate: "Halo Hannif, saya membutuhkan portal web / media / toko berbasis SSR yang cepat dan ramah SEO Googlebot.",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9"><circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>'
    },
    {
      id: "api",
      iconType: "database",
      title: "REST API & Data Layer",
      desc: "Arsitektur Java Spring Boot 3, keamanan JWT/Keycloak SSO, skema PostgreSQL/PostGIS, & migrasi Flyway.",
      foot: "JAVA 21 · SPRING BOOT",
      deliverables: [
        "REST API Java 21 / Spring Boot 3 berstandar OpenAPI",
        "Keamanan Spring Security, JWT refresh token & Keycloak SSO",
        "Skema PostgreSQL/PostGIS terversi dengan migrasi Flyway & Redis"
      ],
      pipeline: ["Domain Modeling", "Flyway Schema", "Spring REST API", "Test & Docs"],
      projects: ["kedaimaster", "takar", "suar"],
      briefTopic: "Rekrutmen Full-Stack / Backend",
      briefTemplate: "Halo Hannif, saya tertarik berdiskusi terkait arsitektur Backend / REST API Java Spring Boot & PostgreSQL.",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/></svg>'
    },
    {
      id: "devops",
      iconType: "terminal",
      title: "DevOps & Otomasi",
      desc: "Containerisasi Docker, pipeline GitHub Actions CI/CD, Linux VPS, Cloudflare Tunnel, dan otomasi bot WA.",
      foot: "DOCKER · CI/CD · VPS",
      deliverables: [
        "Multi-stage Dockerfile & orkestrasi Docker Compose di Linux VPS",
        "Pipeline CI/CD GitHub Actions otomatis + rollback aman",
        "Cloudflare Tunnel, MinIO S3 self-hosted, & otomasi bot WhatsApp"
      ],
      pipeline: ["Containerize", "GitHub Actions", "VPS & Tunnel", "Monitoring"],
      projects: ["kemplo", "yukstuku", "kedaimaster"],
      briefTopic: "Konsultasi Arsitektur & DevOps",
      briefTemplate: "Halo Hannif, saya butuh bantuan containerisasi Docker, pipeline CI/CD GitHub Actions, deployment Linux VPS, atau otomasi bot.",
      icon: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>'
    }
  ],

  tiers: [
    {
      id: "backend",
      title: "01 · Backend & Data Layer",
      badge: "CORE · PRODUKSI",
      core: true,
      summary: "Lapisan inti bisnis: isolasi data multi-tenant, keamanan JWT/SSO, query spasial PostGIS, migrasi Flyway terversi, dan caching Redis.",
      projects: ["kedaimaster", "kemplo", "suar", "aneka", "yukstuku", "takar"],
      labs: [],
      items: "Java 21 · Spring Boot 3 · Spring Security · JWT · JPA/Hibernate · PostgreSQL + PostGIS · Flyway · Redis · MinIO S3 · OpenAPI"
    },
    {
      id: "frontend",
      title: "02 · Frontend & Hybrid SSR",
      badge: "PRODUKSI",
      core: false,
      summary: "Antarmuka cepat ramah Googlebot (Astro SSR, SvelteKit 2), React Islands interaktif, dan disiplin 8-point grid Dark/Light.",
      projects: ["kedaimaster", "kemplo", "suar", "aneka", "yukstuku", "takar"],
      labs: ["LAB-03", "LAB-04"],
      items: "TypeScript · React 18/19 · Astro SSR + Islands · SvelteKit 2 · Next.js · Tailwind CSS · Vite · Leaflet GIS · Radix/Lucide"
    },
    {
      id: "devops",
      title: "03 · DevOps & Self-Hosted Infra",
      badge: "INFRASTRUKTUR",
      core: false,
      summary: "Deployment mandiri dari repositori ke server produksi: multi-stage Docker, otomatisasi GitHub Actions CI/CD, Linux VPS, dan Cloudflare Tunnel.",
      projects: ["kedaimaster", "kemplo", "suar", "aneka", "yukstuku", "takar"],
      labs: [],
      items: "Docker · Docker Compose · GitHub Actions CI/CD · Linux VPS · Cloudflare Tunnel · Keycloak SSO · Portainer · Git · Docsify"
    },
    {
      id: "rd",
      title: "04 · Otomasi, AI & Media",
      badge: "R&D LAB",
      core: false,
      summary: "Eksplorasi R&D & proyek komunitas: bot WhatsApp multi-device, computer vision tanpa hardware khusus, asisten AI lokal, dan rendering video 3D.",
      projects: [],
      labs: ["LAB-01", "LAB-02", "LAB-03", "LAB-04", "LAB-05"],
      items: "Node.js · Express · Python · FastAPI · whatsapp-web.js · Puppeteer · Gemini/Ollama · OpenCV + MediaPipe · Remotion + Three.js"
    }
  ],

  techTiles: [
    {
      name: "Java 21",
      tierIdx: 0,
      matchTokens: ["Java 21"],
      labs: [],
      role: "Runtime backend utama untuk REST API produksi, multi-tenant SaaS, dan layanan bisnis berskala menengah.",
      projects: ["kedaimaster", "kemplo", "suar", "aneka", "yukstuku", "takar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#ED8B00" d="M8.8 18.6s-1 .6.7.8c2 .2 3 .2 5.2-.2 0 0 .6.4 1.4.7-4.9 2.1-11.1-.1-7.3-1.3zM8.2 16s-1.1.8.6 1c2.2.2 3.9.2 6.8-.3 0 0 .4.4 1 .6-5.9 1.7-12.5.1-8.4-1.3z"/><path fill="#5382A1" d="M13.2 11.7c1.2 1.4-.3 2.7-.3 2.7s3.1-1.6 1.7-3.6c-1.3-1.9-2.4-2.8 3.2-6 0-.1-8.8 2.2-4.6 6.9zM18.6 20.6s.7.6-.8 1c-2.8.9-11.7 1.1-14.2 0-.9-.4.8-.9 1.3-1 .5-.1.8-.1.8-.1-1-.7-6.3 1.4-2.7 2 9.8 1.6 17.8-.7 15.6-1.9zM12.4 2.1s3.4 3.4-3.2 8.6c-5.3 4.2-1.2 6.5 0 9.2-3.1-2.8-5.4-5.2-3.8-7.5 2.2-3.3 8.4-4.9 7-10.3z"/></svg>'
    },
    {
      name: "Spring Boot",
      tierIdx: 0,
      matchTokens: ["Spring Boot 3", "Spring Security"],
      labs: [],
      role: "Framework inti untuk autentikasi JWT/SSO, validasi request, JPA/Hibernate, dan arsitektur service layer rapi.",
      projects: ["kedaimaster", "kemplo", "suar", "aneka", "yukstuku", "takar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#6DB33F" d="M21.9 3.6c-.8 2.4-2.1 4.2-3.9 5.5C15.8 10.7 13 11.4 9.7 12c-1.8.3-3.1.9-4.1 1.7-.4.3-.8.7-1.1 1.1-.4-1.4-.5-3-.1-4.8C5.4 5.9 9.2 3.1 14.3 2.9c2.7-.1 5.3.2 7.6.7zM4.7 16.9c1.2-1.2 2.8-1.9 5-2.3 3.4-.6 6.5-1.5 9-3.4.5-.4 1-.8 1.5-1.3-.3 4.8-3.4 9.2-8.2 10.8-3 .9-6 .4-8.4-1.3.4-.9.7-1.8 1.1-2.5z"/></svg>'
    },
    {
      name: "TypeScript",
      tierIdx: 1,
      matchTokens: ["TypeScript"],
      labs: ["LAB-03", "LAB-04"],
      role: "Penulisan frontend SSR, dashboard admin, dan real-time overlay dengan type safety ketat.",
      projects: ["kemplo", "suar", "yukstuku", "takar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6"/><text x="12" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif">TS</text></svg>'
    },
    {
      name: "React",
      tierIdx: 1,
      matchTokens: ["React 18/19"],
      labs: [],
      role: "Pembangunan antarmuka interaktif, CMS redaksi, PWA keuangan, dan Islands Architecture di Astro.",
      projects: ["kedaimaster", "kemplo", "aneka", "yukstuku", "takar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#61DAFB" stroke-width="1.5"><circle cx="12" cy="12" r="2.2" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>'
    },
    {
      name: "Astro SSR",
      tierIdx: 1,
      matchTokens: ["Astro SSR + Islands"],
      labs: [],
      role: "Hybrid Server-Side Rendering + React Islands untuk portal media dan e-commerce yang ramah Googlebot.",
      projects: ["kemplo", "yukstuku"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#FF5D01" d="M12 2L4.8 20h4.3l1.4-4h3l1.4 4h4.3L12 2zm-1 10.5 1-3.1 1 3.1h-2z"/></svg>'
    },
    {
      name: "SvelteKit",
      tierIdx: 1,
      matchTokens: ["SvelteKit 2"],
      labs: [],
      role: "Frontend SSR ringan berkinerja tinggi untuk monorepo portal berita dan panel admin Yayasan SuaR Indonesia.",
      projects: ["suar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#FF3E00" d="M19.2 5.4c-1.8-2.6-5.4-3.3-8-1.5L6.8 6.9c-1.8 1.2-2.7 3.4-2.2 5.5.2.8.6 1.5 1.1 2.1-.5.8-.7 1.7-.7 2.6 0 1.4.5 2.8 1.5 3.8 1.9 2 5 2.4 7.3.9l4.4-3c1.8-1.2 2.7-3.4 2.2-5.5-.2-.8-.6-1.5-1.1-2.1.9-1.8.8-4.1-.1-5.8zm-2.4 10.2-4.2 2.9c-1.2.8-2.8.5-3.6-.6-.4-.6-.5-1.3-.3-2 .1-.3.3-.6.5-.8l.7.5c.8.6 1.9.6 2.8 0l3-2c.6-.4.8-1.2.4-1.8-.4-.6-1.2-.8-1.8-.4l-1.9 1.3c-1.5 1-3.5.7-4.5-.8-.8-1.2-.6-2.9.5-3.9l4.3-2.9c1.2-.8 2.8-.5 3.6.6.4.6.5 1.3.3 2-.1.3-.3.6-.5.8l-.7-.5c-.8-.6-1.9-.6-2.8 0l-3 2c-.6.4-.8 1.2-.4 1.8.4.6 1.2.8 1.8.4l1.9-1.3c1.5-1 3.5-.7 4.5.8.8 1.2.6 2.9-.5 3.9z"/></svg>'
    },
    {
      name: "Next.js",
      tierIdx: 1,
      matchTokens: ["Next.js"],
      labs: [],
      role: "Eksplorasi & pembangunan aplikasi full-stack React berbasis Prisma + PostgreSQL seperti Aneka Eco awal.",
      projects: ["aneka"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><circle cx="12" cy="12" r="10" fill="#18181B" stroke="#9CA3AF" stroke-width="1"/><path d="M8.5 16V8l8.8 11.2M15.5 8v5.2" stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round"/></svg>'
    },
    {
      name: "Tailwind CSS",
      tierIdx: 1,
      matchTokens: ["Tailwind CSS"],
      labs: [],
      role: "Utility-first styling dengan disiplin 8-point grid dan token tema Dark/Light yang konsisten.",
      projects: ["kemplo", "suar", "aneka", "yukstuku", "takar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#06B6D4" d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4.9 1 2 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.7 7.1 14.6 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4.9 1 2 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4-.9-1-2-2.1-4.6-2.1z"/></svg>'
    },
    {
      name: "PostgreSQL",
      tierIdx: 0,
      matchTokens: ["PostgreSQL + PostGIS", "Flyway"],
      labs: [],
      role: "Database relasional utama + PostGIS spasial untuk direktori peta, schema-per-tenant, dan migrasi Flyway.",
      projects: ["kedaimaster", "kemplo", "suar", "aneka", "takar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#60A5FA" stroke-width="1.7"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/></svg>'
    },
    {
      name: "Redis",
      tierIdx: 0,
      matchTokens: ["Redis"],
      labs: [],
      role: "Layer caching berkecepatan tinggi, session/state pendukung, dan layanan self-hosted bersama Docker.",
      projects: ["takar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#DC382D" d="M12 3 2 8l10 5 10-5-10-5zm0 7.5L4.5 6.8 2 8l10 5 10-5-2.5-1.2L12 10.5zM2 12l10 5 10-5-2.5-1.2L12 14.5 4.5 10.8 2 12zm0 4 10 5 10-5-2.5-1.2L12 18.5 4.5 14.8 2 16z"/></svg>'
    },
    {
      name: "Docker",
      tierIdx: 2,
      matchTokens: ["Docker", "Docker Compose"],
      labs: [],
      role: "Containerisasi multi-stage dan orkestrasi Docker Compose lintas environment dev, staging, dan VPS produksi.",
      projects: ["kedaimaster", "kemplo", "suar", "aneka", "yukstuku", "takar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#2496ED" d="M13 6h2.2v2.2H13V6zm-3 0h2.2v2.2H10V6zm-3 0h2.2v2.2H7V6zm3 3h2.2v2.2H10V9zm3 0h2.2v2.2H13V9zm-6 0h2.2v2.2H7V9zm-3 0h2.2v2.2H4V9zm12 0h2.2v2.2H16V9zm4.8 2.6c-.4-.3-1.2-.4-1.8-.3-.1-.7-.5-1.4-1.1-1.8l-.4-.3-.3.4c-.3.5-.5 1.3-.3 2-.1.1-.3.2-.6.3H2.2c-.2 2.4.5 4.8 2.1 6.4 1.6 1.5 3.8 2.2 6.5 2.2 5.3 0 8.9-2.4 10.6-7 .6 0 1.9 0 2.5-1.3l.1-.2-.2-.4z"/></svg>'
    },
    {
      name: "GH Actions",
      tierIdx: 2,
      matchTokens: ["GitHub Actions CI/CD"],
      labs: [],
      role: "Pipeline CI/CD otomatis untuk build image Docker, tagging versi, dan deployment ke Linux VPS.",
      projects: ["kemplo", "suar", "aneka", "yukstuku", "takar"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#3B82F6" stroke-width="1.8"><circle cx="12" cy="12" r="9"/><path d="m10 8.5 5 3.5-5 3.5v-7z" fill="#3B82F6"/></svg>'
    },
    {
      name: "MinIO S3",
      tierIdx: 0,
      matchTokens: ["MinIO S3"],
      labs: [],
      role: "Object storage self-hosted kompatibel S3 untuk foto produk, arsip audio, dan dokumen lampiran servis.",
      projects: ["kedaimaster", "kemplo", "suar", "aneka"],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#C72E49" d="M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.5 8 12 11.7 5.5 8 12 4.3zM5 9.8l6 3.4v6.6l-6-3.3V9.8zm8 10v-6.6l6-3.4v6.7l-6 3.3z"/></svg>'
    },
    {
      name: "Python",
      tierIdx: 3,
      matchTokens: ["Python", "FastAPI", "OpenCV + MediaPipe"],
      labs: ["LAB-01", "LAB-02"],
      role: "Eksplorasi computer vision (OpenCV + MediaPipe), API asisten AI (FastAPI), dan skrip scraping/otomasi.",
      projects: [],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#3776AB" d="M12 2c-3 0-4.8 1.2-4.8 3v2h4.8v1H5c-1.8 0-3 1.8-3 4.5S3.2 17 5 17h2v-2.5c0-1.6 1.4-3 3-3h5c1.3 0 2.3-1 2.3-2.3V5c0-1.8-2.3-3-5.3-3zm-2 2a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"/><path fill="#FFD43B" d="M12 22c3 0 4.8-1.2 4.8-3v-2H12v-1h7c1.8 0 3-1.8 3-4.5S20.8 7 19 7h-2v2.5c0 1.6-1.4 3-3 3H9c-1.3 0-2.3 1-2.3 2.3V19c0 1.8 2.3 3 5.3 3zm2-2a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"/></svg>'
    },
    {
      name: "Node.js",
      tierIdx: 3,
      matchTokens: ["Node.js", "Express", "whatsapp-web.js"],
      labs: ["LAB-05"],
      role: "Engine bot WhatsApp multi-device (whatsapp-web.js), Express API, Socket.IO, dan overlay turnamen OBS.",
      projects: [],
      svg: '<svg viewBox="0 0 24 24" width="28" height="28"><path fill="#339933" d="M12 2 3 7.2v9.6L12 22l9-5.2V7.2L12 2zm0 2.3 6.8 3.9v7.6L12 19.7l-6.8-3.9V8.2L12 4.3zm-.8 4.4v5.7c0 .8-.5 1.2-1.2 1.2-.5 0-.9-.2-1.2-.6l-1.1.7c.5.8 1.3 1.2 2.4 1.2 1.4 0 2.5-.8 2.5-2.4V8.7h-1.4zm5.1-.1c-1.5 0-2.5.8-2.5 2s.8 1.7 2.2 2l.7.2c.7.1 1 .4 1 .8 0 .5-.5.9-1.3.9-.8 0-1.3-.3-1.6-.9l-1.1.7c.5.9 1.4 1.5 2.7 1.5 1.6 0 2.7-.8 2.7-2.1 0-1.2-.8-1.7-2.2-2l-.7-.2c-.6-.1-.9-.3-.9-.7 0-.5.4-.8 1.1-.8.7 0 1.1.3 1.4.8l1.1-.7c-.5-.8-1.3-1.5-2.6-1.5z"/></svg>'
    }
  ],

  projects: [
    {
      id: "kedaimaster",
      num: "01",
      category: "SaaS & Bisnis",
      status: "Privat · Produksi",
      isPublic: false,
      title: "KedaiMaster Multi-Tenant",
      summary: "Ekosistem POS & manajemen kafe multi-cabang dengan isolasi data aman per tenant dan autentikasi terpusat.",
      flow: "Browser (POS/Owner) → Control Plane API → Keycloak SSO → Schema-per-Tenant PostgreSQL + MinIO S3",
      problem: "Produk SaaS kafe sebelumnya rentan duplikasi manajemen user, autentikasi terpisah, dan risiko kebocoran data lintas tenant.",
      solution: "Merancang arsitektur control plane terpusat dengan Keycloak SSO serta isolasi PostgreSQL schema per tenant dan Docker Compose.",
      tags: ["Java 21", "Spring Boot 3", "PostgreSQL", "Keycloak SSO"],
      mockupType: "pos",
      nodes3d: [
        { label: "POS UI", sub: "React", color: "#F59E0B" },
        { label: "Control Plane", sub: "Spring 3", color: "#6DB33F" },
        { label: "Keycloak SSO", sub: "OIDC", color: "#38BDF8" },
        { label: "PG Tenant DB", sub: "Schema", color: "#60A5FA" },
        { label: "MinIO S3", sub: "Object", color: "#C72E49" }
      ]
    },
    {
      id: "kemplo",
      num: "02",
      category: "SSR & Media",
      status: "Privat · Produksi",
      isPublic: false,
      title: "Kemplo.co",
      summary: "Media budaya independen, arsip rekaman audio kota, dan direktori tempat makan murah berbasis peta presisi.",
      flow: "Astro 7 SSR + React Islands → Spring Boot 3.3 REST API → PostGIS Spatial + MinIO + GitHub Actions CI/CD",
      problem: "Konten direktori lokal & arsip suara sulit ditemukan mesin pencari jika dibangun sebagai SPA murni.",
      solution: "Menggabungkan Astro SSR untuk indeksabilitas penuh, PostGIS + Leaflet untuk query radius presisi, serta CI/CD Docker otomatis ke VPS.",
      tags: ["Astro SSR", "React Islands", "PostGIS", "Leaflet"],
      mockupType: "geo",
      nodes3d: [
        { label: "Astro SSR", sub: "Islands", color: "#FF5D01" },
        { label: "Spring API", sub: "v3.3", color: "#6DB33F" },
        { label: "PostGIS", sub: "Spatial", color: "#38BDF8" },
        { label: "MinIO Audio", sub: "S3", color: "#C72E49" }
      ]
    },
    {
      id: "suar",
      num: "03",
      category: "SSR & Media",
      status: "Privat · Produksi",
      isPublic: false,
      title: "Yayasan SuaR Indonesia",
      summary: "Monorepo portal berita publik dan CMS redaksi dengan fokus performa crawl Googlebot dan struktur semantik.",
      flow: "SvelteKit 2 SSR (Frontend) → Java 21 / Spring Boot 3 (/api/v1) → Flyway Migrations → PostgreSQL + MinIO",
      problem: "Portal organisasi sosial membutuhkan kecepatan indeksasi berita dan alur redaksi yang rapi tanpa merusak tampilan legacy.",
      solution: "Membangun monorepo decoupled SvelteKit 2 SSR + Spring Boot 3 dengan migrasi Flyway terkontrol dan paritas visual 100%.",
      tags: ["SvelteKit 2", "Spring Boot 3", "Flyway", "Docker"],
      mockupType: "news",
      nodes3d: [
        { label: "SvelteKit 2", sub: "SSR", color: "#FF3E00" },
        { label: "Spring Boot 3", sub: "REST", color: "#6DB33F" },
        { label: "Flyway + PG", sub: "Schema", color: "#60A5FA" },
        { label: "MinIO S3", sub: "Media", color: "#C72E49" }
      ]
    },
    {
      id: "aneka",
      num: "04",
      category: "SaaS & Bisnis",
      status: "Privat · Produksi",
      isPublic: false,
      title: "Aneka Eco Docs",
      summary: "Digitalisasi alur servis elektronik: antrean teknisi, form spesifikasi dinamis per merek, & cetak nota PDF resmi.",
      flow: "React 19 UI → Spring Boot 3 API → PostgreSQL 16 + MinIO S3 → Official PDF Receipt Generator",
      problem: "Pencatatan servis manual di buku rentan hilang, sulit dilacak historinya, dan kalkulasi biaya rawan salah hitung.",
      solution: "Mengembangkan sistem monitoring tiket servis berbasis web dengan standar penomoran otomatis, lampiran foto S3, dan cetak nota PDF.",
      tags: ["React 19", "Spring Boot 3", "PostgreSQL 16", "MinIO"],
      mockupType: "service",
      nodes3d: [
        { label: "React 19 UI", sub: "SPA", color: "#61DAFB" },
        { label: "Spring Boot 3", sub: "API", color: "#6DB33F" },
        { label: "PostgreSQL 16", sub: "Data", color: "#60A5FA" },
        { label: "PDF + MinIO", sub: "Receipt", color: "#F59E0B" }
      ]
    },
    {
      id: "yukstuku",
      num: "05",
      category: "E-Commerce",
      status: "Privat · Produksi",
      isPublic: false,
      title: "Yuks-Tuku & KOLAMIQ",
      summary: "Marketplace produk UMKM lokal & platform smart fisheries untuk perdagangan dan pemantauan budidaya ikan.",
      flow: "Headless Astro SSR + React → Shopizer Commerce Engine (Java/Spring Boot) → Dual DB (PostgreSQL / MySQL)",
      problem: "Katalog UMKM tradisional dan rantai pasok akuakultur memerlukan storefront SEO-friendly yang terhubung ke mesin commerce kuat.",
      solution: "Menerapkan pola hybrid headless: Astro SSR + React Islands di depan, serta mesin commerce Java/Spring Boot di belakang.",
      tags: ["Astro SSR", "Java", "Shopizer", "Docker CI/CD"],
      mockupType: "ecom",
      nodes3d: [
        { label: "Astro Islands", sub: "SSR", color: "#FF5D01" },
        { label: "Shopizer Core", sub: "Java", color: "#F59E0B" },
        { label: "Dual DB", sub: "PG/MySQL", color: "#60A5FA" },
        { label: "Docker CI/CD", sub: "VPS", color: "#2496ED" }
      ]
    },
    {
      id: "takar",
      num: "06",
      category: "FinTech",
      status: "Kandidat Publik",
      isPublic: true,
      title: "TAKAR Finance Copilot",
      summary: "Asisten keuangan pribadi berbasis zero-based budgeting dengan pengingat & analisis konsekuensi belanja.",
      flow: "React PWA + Tailwind → Java 21 / Spring Boot 3.3 → Redis Cache + PostgreSQL 16 → Docker CI/CD",
      problem: "Aplikasi pencatat uang biasa hanya merekam pengeluaran masa lalu tanpa memberi peringatan sebelum anggaran bocor.",
      solution: "Membangun copilot finansial proaktif dengan manajemen amplop zero-based, enkripsi token API, serta unit test service layer.",
      tags: ["Java 21", "Spring Boot 3.3", "Redis", "React PWA"],
      mockupType: "fin",
      nodes3d: [
        { label: "React PWA", sub: "Client", color: "#61DAFB" },
        { label: "Spring 3.3", sub: "Core", color: "#6DB33F" },
        { label: "Redis Cache", sub: "State", color: "#DC382D" },
        { label: "PostgreSQL 16", sub: "Ledger", color: "#60A5FA" }
      ]
    }
  ],

  labs: [
    {
      idx: "LAB-01",
      title: "Hand Mouse Gesture Suite",
      desc: "Kontrol kursor & klik webcam dengan anti-snapping tracking tanpa hardware tambahan.",
      tech: "Python · OpenCV · MediaPipe",
      url: "https://github.com/Hannif1324"
    },
    {
      idx: "LAB-02",
      title: "Aika AI VTuber Assistant",
      desc: "Asisten desktop VRM 3D dengan mode Ollama offline dan hybrid Gemini API + Edge-TTS.",
      tech: "FastAPI · Ollama · Three.js",
      url: "https://github.com/Hannif1324"
    },
    {
      idx: "LAB-03",
      title: "MLBB Tournament Overlay",
      desc: "Engine overlay siaran turnamen real-time ringan berbasis WebSocket untuk OBS Studio.",
      tech: "TypeScript · WebSocket · OBS",
      url: "https://github.com/Hannif1324"
    },
    {
      idx: "LAB-04",
      title: "Remotion 3D Video Engine",
      desc: "Produksi video vertikal 9:16 otomatis dengan scene 3D Three.js dan sinkronisasi audio.",
      tech: "Remotion · Three.js · TS",
      url: "https://github.com/Hannif1324"
    },
    {
      idx: "LAB-05",
      title: "WA Control (wa&#8209;bot&#8209;ku)",
      desc: "Otomasi & manajemen WhatsApp multi-device dengan Express, Socket.IO, dan PostgreSQL.",
      tech: "Node.js · whatsapp-web.js",
      url: "https://github.com/Hannif1324/wa-bot-ku"
    }
  ],

  techIcons: {
    java: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#ED8B00" d="M8.8 18.6s-1 .6.7.8c2 .2 3 .2 5.2-.2 0 0 .6.4 1.4.7-4.9 2.1-11.1-.1-7.3-1.3zM8.2 16s-1.1.8.6 1c2.2.2 3.9.2 6.8-.3 0 0 .4.4 1 .6-5.9 1.7-12.5.1-8.4-1.3z"/><path fill="#5382A1" d="M13.2 11.7c1.2 1.4-.3 2.7-.3 2.7s3.1-1.6 1.7-3.6c-1.3-1.9-2.4-2.8 3.2-6 0-.1-8.8 2.2-4.6 6.9zM18.6 20.6s.7.6-.8 1c-2.8.9-11.7 1.1-14.2 0-.9-.4.8-.9 1.3-1 .5-.1.8-.1.8-.1-1-.7-6.3 1.4-2.7 2 9.8 1.6 17.8-.7 15.6-1.9zM12.4 2.1s3.4 3.4-3.2 8.6c-5.3 4.2-1.2 6.5 0 9.2-3.1-2.8-5.4-5.2-3.8-7.5 2.2-3.3 8.4-4.9 7-10.3z"/></svg>',
    spring: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#6DB33F" d="M21.9 3.6c-.8 2.4-2.1 4.2-3.9 5.5C15.8 10.7 13 11.4 9.7 12c-1.8.3-3.1.9-4.1 1.7-.4.3-.8.7-1.1 1.1-.4-1.4-.5-3-.1-4.8C5.4 5.9 9.2 3.1 14.3 2.9c2.7-.1 5.3.2 7.6.7zM4.7 16.9c1.2-1.2 2.8-1.9 5-2.3 3.4-.6 6.5-1.5 9-3.4.5-.4 1-.8 1.5-1.3-.3 4.8-3.4 9.2-8.2 10.8-3 .9-6 .4-8.4-1.3.4-.9.7-1.8 1.1-2.5z"/></svg>',
    postgresql: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#60A5FA" stroke-width="1.8"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/></svg>',
    postgis: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="10" r="3"/><path d="M12 2a8 8 0 0 0-8 8c0 5.4 8 12 8 12s8-6.6 8-12a8 8 0 0 0-8-8Z"/><path d="M4.5 10h2.2M17.3 10h2.2"/></svg>',
    keycloak: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M12 2 4 5.5v6c0 5 3.4 9.4 8 10.5 4.6-1.1 8-5.5 8-10.5v-6L12 2Z" stroke="#38BDF8" stroke-width="1.8" stroke-linejoin="round" fill="rgba(56,189,248,0.14)"/><circle cx="12" cy="10.2" r="2.2" stroke="#E0F2FE" stroke-width="1.6"/><path d="M12 12.4v4.1M12 14.6h2.2" stroke="#E0F2FE" stroke-width="1.6" stroke-linecap="round"/></svg>',
    astro: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#FF5D01" d="M12 2L4.8 20h4.3l1.4-4h3l1.4 4h4.3L12 2zm-1 10.5 1-3.1 1 3.1h-2z"/></svg>',
    react: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#61DAFB" stroke-width="1.5"><circle cx="12" cy="12" r="2.2" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/></svg>',
    leaflet: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#199900" d="M19.5 3.5c-5.8.2-11.2 3.1-13.6 8.3-1.2 2.6-1.6 5.6-1.4 8.7l3.2-3.2c1.8-1.8 4.4-2.3 6.7-3.6 3.5-1.9 5.3-5.8 5.1-10.2Z"/><path fill="#B2E672" d="M6.8 18.8c1.4-3.7 4.2-6.8 7.7-8.7.6-.3 1.3.4.9 1-1.9 2.9-4.5 5.4-7.6 7.9-.4.3-1.2.2-1-.2Z"/></svg>',
    svelte: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#FF3E00" d="M19.2 5.4c-1.8-2.6-5.4-3.3-8-1.5L6.8 6.9c-1.8 1.2-2.7 3.4-2.2 5.5.2.8.6 1.5 1.1 2.1-.5.8-.7 1.7-.7 2.6 0 1.4.5 2.8 1.5 3.8 1.9 2 5 2.4 7.3.9l4.4-3c1.8-1.2 2.7-3.4 2.2-5.5-.2-.8-.6-1.5-1.1-2.1.9-1.8.8-4.1-.1-5.8zm-2.4 10.2-4.2 2.9c-1.2.8-2.8.5-3.6-.6-.4-.6-.5-1.3-.3-2 .1-.3.3-.6.5-.8l.7.5c.8.6 1.9.6 2.8 0l3-2c.6-.4.8-1.2.4-1.8-.4-.6-1.2-.8-1.8-.4l-1.9 1.3c-1.5 1-3.5.7-4.5-.8-.8-1.2-.6-2.9.5-3.9l4.3-2.9c1.2-.8 2.8-.5 3.6.6.4.6.5 1.3.3 2-.1.3-.3.6-.5.8l-.7-.5c-.8-.6-1.9-.6-2.8 0l-3 2c-.6.4-.8 1.2-.4 1.8.4.6 1.2.8 1.8.4l1.9-1.3c1.5-1 3.5-.7 4.5.8.8 1.2.6 2.9-.5 3.9z"/></svg>',
    flyway: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="M12 3 3 7.5 12 12l9-4.5L12 3Z" fill="#CC0200"/><path d="M3 12l9 4.5L21 12" stroke="#EF4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M3 16.5 12 21l9-4.5" stroke="#FCA5A5" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    docker: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#2496ED" d="M13 6h2.2v2.2H13V6zm-3 0h2.2v2.2H10V6zm-3 0h2.2v2.2H7V6zm3 3h2.2v2.2H10V9zm3 0h2.2v2.2H13V9zm-6 0h2.2v2.2H7V9zm-3 0h2.2v2.2H4V9zm12 0h2.2v2.2H16V9zm4.8 2.6c-.4-.3-1.2-.4-1.8-.3-.1-.7-.5-1.4-1.1-1.8l-.4-.3-.3.4c-.3.5-.5 1.3-.3 2-.1.1-.3.2-.6.3H2.2c-.2 2.4.5 4.8 2.1 6.4 1.6 1.5 3.8 2.2 6.5 2.2 5.3 0 8.9-2.4 10.6-7 .6 0 1.9 0 2.5-1.3l.1-.2-.2-.4z"/></svg>',
    minio: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#C72E49" d="M12 2 3 7v10l9 5 9-5V7l-9-5zm0 2.3L18.5 8 12 11.7 5.5 8 12 4.3zM5 9.8l6 3.4v6.6l-6-3.3V9.8zm8 10v-6.6l6-3.4v6.7l-6 3.3z"/></svg>',
    shopizer: '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 7h12l1.2 12.2a1.8 1.8 0 0 1-1.8 2H6.6a1.8 1.8 0 0 1-1.8-2L6 7Z" fill="rgba(245,158,11,0.16)"/><path d="M9 7V6a3 3 0 0 1 6 0v1"/></svg>',
    redis: '<svg viewBox="0 0 24 24" width="24" height="24"><path fill="#DC382D" d="M12 3 2 8l10 5 10-5-10-5zm0 7.5L4.5 6.8 2 8l10 5 10-5-2.5-1.2L12 10.5zM2 12l10 5 10-5-2.5-1.2L12 14.5 4.5 10.8 2 12zm0 4 10 5 10-5-2.5-1.2L12 18.5 4.5 14.8 2 16z"/></svg>'
  }
};
