/* [AGENT-GENERATED]
Description : Interactive UI logic for Hannif1324.github.io (theme toggle, filters, UI mockups, modal, bottom sheet, brief composer)
Created     : 2026-12-27
Modified    : 2026-12-27
Part of     : Hannif1324.github.io
*/

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) {
    console.error("PORTFOLIO_DATA tidak tersedia.");
    return;
  }

  let toastTimer = null;

  /**
   * @description : Menampilkan notifikasi toast singkat di bagian bawah layar.
   * @param {string} message - Pesan status yang ditampilkan ke pengguna.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function showToast(message) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  /**
   * @description : Menyalin teks ke clipboard dengan fallback textarea untuk browser lama/non-HTTPS.
   * @param {string} text - Teks yang akan disalin.
   * @param {string} label - Label singkat item untuk umpan balik toast.
   * @returns {Promise<void>}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  async function copyToClipboard(text, label) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(`${label} disalin: ${text}`);
    } catch (err) {
      console.error("Gagal menyalin clipboard:", err);
      showToast(`Salin manual: ${text}`);
    }
  }

  /**
   * @description : Menghasilkan markup miniature UI mockup sesuai jenis sistem proyek.
   * @param {string} type - Jenis mockup ('pos' | 'geo' | 'news' | 'service' | 'ecom' | 'fin').
   * @param {string} id - Slug singkat untuk label URL bar mini.
   * @returns {string} - String HTML thumbnail mockup.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function buildMockupHTML(type, id) {
    const chrome = `
      <div class="mockup__chrome">
        <span class="mockup__dots"><i></i><i></i><i></i></span>
        <span class="mockup__url">${id}.app</span>
      </div>`;

    const bodies = {
      pos: `
        <div class="mockup__body mk-pos">
          <div class="mk-sidebar">
            <span class="mk-bar mk-bar--amber"></span>
            <span class="mk-bar"></span>
            <span class="mk-bar"></span>
            <span class="mk-bar"></span>
          </div>
          <div class="mk-main">
            <div class="mk-kpis">
              <div class="mk-kpi"><b>12</b><span>Tenant</span></div>
              <div class="mk-kpi"><b>SSO</b><span>Keycloak</span></div>
              <div class="mk-kpi"><b>POS</b><span>Aktif</span></div>
            </div>
            <div class="mk-chart">
              <i style="height:40%"></i><i style="height:68%"></i><i style="height:52%"></i>
              <i style="height:88%"></i><i style="height:74%"></i><i style="height:95%"></i>
            </div>
          </div>
        </div>`,
      geo: `
        <div class="mockup__body mk-geo">
          <div class="mk-map">
            <span class="mk-pin" style="left:28%;top:36%"></span>
            <span class="mk-pin" style="left:62%;top:58%"></span>
            <span class="mk-pin" style="left:48%;top:22%"></span>
          </div>
          <div class="mk-wave">
            <span class="mk-bar mk-bar--amber" style="width:65%"></span>
            <div class="mk-wave__bars">
              <i style="height:35%"></i><i style="height:80%"></i><i style="height:55%"></i>
              <i style="height:100%"></i><i style="height:65%"></i><i style="height:42%"></i><i style="height:88%"></i>
            </div>
            <span class="mk-bar" style="width:85%"></span>
          </div>
        </div>`,
      news: `
        <div class="mockup__body mk-news">
          <div class="mk-hero-img">
            <span class="mk-bar mk-bar--amber" style="width:36%"></span>
            <span class="mk-bar" style="width:88%;height:8px;background:rgba(255,255,255,0.8)"></span>
            <span class="mk-bar" style="width:64%"></span>
          </div>
          <div class="mk-list">
            <div class="mk-list-item"><span class="mk-bar mk-bar--green" style="width:45%"></span><span class="mk-bar"></span></div>
            <div class="mk-list-item"><span class="mk-bar mk-bar--amber" style="width:40%"></span><span class="mk-bar"></span></div>
            <div class="mk-list-item"><span class="mk-bar mk-bar--blue" style="width:52%"></span><span class="mk-bar"></span></div>
          </div>
        </div>`,
      service: `
        <div class="mockup__body mk-service">
          <div class="mk-queue">
            <div class="mk-qrow"><span>#SRV-104</span><span class="mk-pill mk-pill--ok">SELESAI</span></div>
            <div class="mk-qrow"><span>#SRV-105</span><span class="mk-pill mk-pill--warn">PROSES</span></div>
            <div class="mk-qrow"><span>#SRV-106</span><span class="mk-pill mk-pill--ok">SIAP</span></div>
          </div>
          <div class="mk-receipt">
            <strong style="font-size:9px">NOTA PDF</strong>
            <span class="mk-receipt__line" style="width:80%"></span>
            <span class="mk-receipt__line" style="width:60%"></span>
            <span class="mk-receipt__line" style="width:90%"></span>
            <span class="mk-receipt__line" style="background:#f59e0b;width:55%"></span>
          </div>
        </div>`,
      ecom: `
        <div class="mockup__body mk-ecom">
          <div class="mk-prod"><div class="mk-prod__img"></div><span class="mk-bar"></span><span class="mk-bar mk-bar--amber" style="width:60%"></span></div>
          <div class="mk-prod"><div class="mk-prod__img" style="background:linear-gradient(135deg,rgba(16,185,129,0.3),rgba(245,158,11,0.2))"></div><span class="mk-bar"></span><span class="mk-bar mk-bar--green" style="width:55%"></span></div>
          <div class="mk-prod"><div class="mk-prod__img" style="background:linear-gradient(135deg,rgba(56,189,248,0.32),rgba(16,185,129,0.2))"></div><span class="mk-bar"></span><span class="mk-bar mk-bar--blue" style="width:65%"></span></div>
        </div>`,
      fin: `
        <div class="mockup__body mk-fin">
          <div class="mk-fin__rows">
            <div class="mk-fin__card"><span style="font-size:8px;color:var(--text-muted)">SALDO AMAN</span><span class="mk-fin__num">Zero-Based</span></div>
            <div class="mk-fin__card"><span style="font-size:8px;color:var(--text-muted)">ENGINE</span><span class="mk-fin__num mk-fin__num--amber">Redis + PG</span></div>
          </div>
          <div class="mk-chart">
            <i style="height:82%;background:linear-gradient(180deg,#10b981,rgba(16,185,129,0.2))"></i>
            <i style="height:56%"></i>
            <i style="height:70%;background:linear-gradient(180deg,#10b981,rgba(16,185,129,0.2))"></i>
            <i style="height:38%"></i>
            <i style="height:90%;background:linear-gradient(180deg,#10b981,rgba(16,185,129,0.2))"></i>
          </div>
        </div>`
    };

    return `<div class="mockup"><div class="mockup__window">${chrome}${bodies[type] || bodies.pos}</div></div>`;
  }

  /**
   * @description : Merender daftar kartu Layanan (tab interaktif), Tier Stack (token sorotan), Grid 15 Teknologi (badge jumlah proyek), dan Lab Eksperimen.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function renderStaticSections() {
    const marqueeTrack = document.getElementById("marqueeTrack");
    if (marqueeTrack && Array.isArray(DATA.marqueeItems)) {
      const strip = DATA.marqueeItems
        .map((item) => `<span class="marquee-item">${item}</span>`)
        .join("");
      marqueeTrack.innerHTML = strip + strip;
    }

    const servicesGrid = document.getElementById("servicesGrid");
    if (servicesGrid) {
      servicesGrid.innerHTML = DATA.services
        .map(
          (s, idx) => `
          <button type="button" class="service-card spotlight-card tilt-card reveal ${idx === 0 ? "is-active" : ""}" data-service-idx="${idx}" data-icon-type="${s.iconType || ""}" role="tab" aria-selected="${idx === 0 ? "true" : "false"}" aria-controls="serviceBlueprint" style="--stagger:${idx}">
            <div class="service-card__top">
              <div class="service-card__icon" aria-hidden="true">${s.icon}</div>
              <span class="service-card__badge mono">AKTIF</span>
            </div>
            <h3 class="service-card__title">${s.title}</h3>
            <p class="service-card__desc">${s.desc}</p>
            <div class="service-card__bottom">
              <span class="service-card__foot">${s.foot}</span>
              <span class="service-card__cue mono" aria-hidden="true">Lihat alur →</span>
            </div>
          </button>`
        )
        .join("");
    }

    const tiersList = document.getElementById("tiersList");
    if (tiersList) {
      tiersList.innerHTML = DATA.tiers
        .map((t, idx) => {
          const tokensHTML = t.items
            .split(" · ")
            .map((tok) => `<span class="tier-token" data-token="${tok}">${tok}</span>`)
            .join('<span class="tier-sep" aria-hidden="true"> · </span>');
          return `
          <button type="button" class="tier-card spotlight-card ${t.core ? "is-core" : ""} reveal" data-tier-idx="${idx}" aria-pressed="false" style="--stagger:${idx}">
            <div class="tier-card__head">
              <h3 class="tier-card__title">${t.title}</h3>
              <span class="tier-badge">${t.badge}</span>
            </div>
            <p class="tier-card__items">${tokensHTML}</p>
          </button>`;
        })
        .join("");
    }

    const techTiles = document.getElementById("techTiles");
    if (techTiles) {
      techTiles.innerHTML = DATA.techTiles
        .map((t, idx) => {
          const countLabel = t.projects && t.projects.length > 0 ? String(t.projects.length) : "LAB";
          return `
          <button type="button" class="tech-tile spotlight-card reveal" data-tech-idx="${idx}" data-tier-idx="${t.tierIdx ?? 0}" style="--stagger:${idx % 5}" title="${t.name}" aria-label="Lihat peran ${t.name} (${countLabel === "LAB" ? "R&D Lab" : countLabel + " sistem"})">
            <span class="tech-tile__count mono" aria-hidden="true">${countLabel}</span>
            <span class="tech-tile__icon" aria-hidden="true">${t.svg}</span>
            <span class="tech-tile__name">${t.name}</span>
          </button>`;
        })
        .join("");
    }

    const labGrid = document.getElementById("labGrid");
    if (labGrid) {
      labGrid.innerHTML = DATA.labs
        .map(
          (l, idx) => `
          <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="lab-card spotlight-card tilt-card reveal" data-lab-idx="${l.idx}" style="--stagger:${idx}">
            <span class="lab-card__idx">${l.idx}</span>
            <h3 class="lab-card__title">${l.title}</h3>
            <p class="lab-card__desc">${l.desc}</p>
            <span class="lab-card__tech">${l.tech}</span>
          </a>`
        )
        .join("");
    }
  }

  /**
   * @description : Menginisialisasi dan memfilter kartu proyek menggunakan GSAP Flip layout morphing.
   * @param {string} activeCategory - Kategori yang sedang dipilih ('Semua' atau nama kategori).
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function renderProjects(activeCategory = "Semua") {
    const filterBar = document.getElementById("filterBar");
    const grid = document.getElementById("projectsGrid");
    if (!filterBar || !grid) return;

    const categories = ["Semua", ...new Set(DATA.projects.map((p) => p.category))];
    if (!filterBar.dataset.initialized) {
      filterBar.innerHTML = categories
        .map((cat) => {
          const count = cat === "Semua" ? DATA.projects.length : DATA.projects.filter((p) => p.category === cat).length;
          return `<button type="button" class="filter-pill" role="tab" aria-selected="false" data-filter="${cat}">${cat} (${count})</button>`;
        })
        .join("");
      filterBar.querySelectorAll("[data-filter]").forEach((btn) => {
        btn.addEventListener("click", () => renderProjects(btn.dataset.filter));
      });
      filterBar.dataset.initialized = "1";
    }

    filterBar.querySelectorAll("[data-filter]").forEach((btn) => {
      const isAct = btn.dataset.filter === activeCategory;
      btn.classList.toggle("is-active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    if (!grid.dataset.initialized) {
      grid.innerHTML = DATA.projects
        .map(
          (p) => `
          <button type="button" class="project-card spotlight-card tilt-card" data-project-id="${p.id}" data-category="${p.category}" aria-label="Buka detail studi kasus ${p.title}">
            ${buildMockupHTML(p.mockupType, p.id)}
            <div class="project-card__body">
              <div class="project-card__top">
                <span class="mono-eyebrow">${p.num}</span>
                <span class="status-pill ${p.isPublic ? "status-pill--public" : ""}">${p.status}</span>
              </div>
              <h3 class="project-card__title">${p.title}</h3>
              <p class="project-card__desc">${p.summary}</p>
              <div class="project-card__tags">
                ${p.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
              </div>
              <div class="project-card__cta">
                <span>Lihat Arsitektur</span>
                <span aria-hidden="true">↗</span>
              </div>
            </div>
          </button>`
        )
        .join("");
      grid.querySelectorAll("[data-project-id]").forEach((card) => {
        card.addEventListener("click", () => openCaseModal(card.dataset.projectId));
      });
      grid.dataset.initialized = "1";
    }

    const cards = Array.from(grid.querySelectorAll(".project-card"));
    const reduced = document.documentElement.getAttribute("data-motion") === "reduced";
    const canFlip = Boolean(window.gsap && window.Flip && !reduced && filterBar.dataset.hasFiltered === "1");
    filterBar.dataset.hasFiltered = "1";

    const matchCount = cards.filter((c) => activeCategory === "Semua" || c.dataset.category === activeCategory).length;

    const applyFilter = () => {
      cards.forEach((card) => {
        const matches = activeCategory === "Semua" || card.dataset.category === activeCategory;
        card.hidden = !matches;
      });
    };

    if (canFlip) {
      // Tear down horizontal pin temporarily so Flip measures clean natural layout
      if (window.HannsMotion && typeof window.HannsMotion.teardownHorizontalGallery === "function") {
        window.HannsMotion.teardownHorizontalGallery();
      }
      const state = window.Flip.getState(cards);
      applyFilter();
      window.Flip.from(state, {
        duration: 0.55,
        ease: "power3.out",
        stagger: 0.04,
        scale: true,
        simple: true,
        onComplete: () => {
          window.HannsMotion?.refreshHorizontalGallery?.(matchCount);
        }
      });
    } else {
      applyFilter();
      window.HannsMotion?.refreshHorizontalGallery?.(matchCount);
    }
  }

  /**
   * @description : Mengambil SVG ikon berwarna sesuai nama tag teknologi pada studi kasus.
   * @param {string} tag - Label teknologi (mis. 'SvelteKit 2', 'Spring Boot 3', 'Docker CI/CD').
   * @returns {string} - String SVG inline berukuran 24x24.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function getTechIcon(tag) {
    const icons = DATA.techIcons || {};
    const t = String(tag || "").toLowerCase();
    if (t.includes("spring")) return icons.spring;
    if (t.includes("svelte")) return icons.svelte;
    if (t.includes("astro")) return icons.astro;
    if (t.includes("react")) return icons.react;
    if (t.includes("postgis")) return icons.postgis;
    if (t.includes("postgres")) return icons.postgresql;
    if (t.includes("keycloak")) return icons.keycloak;
    if (t.includes("leaflet")) return icons.leaflet;
    if (t.includes("flyway")) return icons.flyway;
    if (t.includes("docker")) return icons.docker;
    if (t.includes("minio")) return icons.minio;
    if (t.includes("shopizer")) return icons.shopizer;
    if (t.includes("redis")) return icons.redis;
    if (t.includes("java")) return icons.java;
    return '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#F59E0B" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';
  }

  /**
   * @description : Membuka modal detail studi kasus (Light Dismiss) untuk proyek terpilih.
   * @param {string} projectId - ID proyek dari DATA.projects.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function openCaseModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    const modal = document.getElementById("caseModal");
    const backdrop = document.getElementById("caseModalBackdrop");
    const body = document.getElementById("caseModalBody");
    const numEl = document.getElementById("caseModalNum");
    const statusEl = document.getElementById("caseModalStatus");

    if (!project || !modal || !backdrop || !body || !numEl || !statusEl) return;

    numEl.textContent = `${project.num} // ${project.category.toUpperCase()}`;
    statusEl.textContent = project.status;
    statusEl.className = `status-pill ${project.isPublic ? "status-pill--public" : ""}`;

    const waText = encodeURIComponent(`Halo Hannif, saya tertarik berdiskusi tentang arsitektur proyek serupa ${project.title}.`);

    body.innerHTML = `
      <h3 class="modal__title" id="caseModalTitle">${project.title}</h3>
      <p class="section__desc" style="margin-top:0">${project.summary}</p>
      <div class="arch3d-stage" id="modalArch3dWrap" hidden>
        <span class="arch3d-badge">3D ARSITEKTUR · DRAG UNTUK PUTAR</span>
        <canvas id="modalArch3dCanvas" aria-label="Diagram 3D interaktif arsitektur ${project.title}"></canvas>
        <div class="arch3d-labels" id="modalArch3dLabels"></div>
      </div>
      <div class="modal__flow">${project.flow}</div>
      <div class="modal__grid">
        <div class="modal__box">
          <h4>Masalah Bisnis</h4>
          <p>${project.problem}</p>
        </div>
        <div class="modal__box">
          <h4>Solusi &amp; Arsitektur</h4>
          <p>${project.solution}</p>
        </div>
      </div>
      <div class="modal__tech-icons" aria-label="Teknologi yang digunakan">
        ${project.tags
          .map(
            (t) => `
          <div class="modal-tech-icon" title="${t}">
            <span class="modal-tech-icon__svg" aria-hidden="true">${getTechIcon(t)}</span>
            <span class="modal-tech-icon__label">${t}</span>
          </div>`
          )
          .join("")}
      </div>
      <div class="modal__actions">
        <a href="https://wa.me/628812125819?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn--amber">Diskusi Sistem Serupa →</a>
        <a href="https://github.com/Hannif1324" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">Profil GitHub ↗</a>
      </div>`;

    backdrop.hidden = false;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    window.HannsMotion?.pauseLenis?.();
    const wrap3d = document.getElementById("modalArch3dWrap");
    if (wrap3d && window.HannsWebGL && typeof window.HannsWebGL.mountModalScene === "function") {
      if (window.HannsWebGL.ready) {
        window.HannsWebGL.mountModalScene(wrap3d, project);
      } else {
        window.HannsWebGL.readyPromise?.then((ok) => {
          if (ok && !modal.hidden) window.HannsWebGL.mountModalScene(wrap3d, project);
        });
      }
    }
    const closeBtn = document.getElementById("caseModalClose");
    if (closeBtn) closeBtn.focus();
  }

  /**
   * @description : Menutup modal detail studi kasus dan mengembalikan scroll halaman.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function closeCaseModal() {
    window.HannsWebGL?.disposeModalScene?.();
    const modal = document.getElementById("caseModal");
    const backdrop = document.getElementById("caseModalBackdrop");
    if (modal) modal.hidden = true;
    if (backdrop) backdrop.hidden = true;
    document.body.style.overflow = "";
    window.HannsMotion?.resumeLenis?.();
  }

  /**
   * @description : Mengatur buka/tutup mobile Bottom Sheet navigasi (Light Dismiss).
   * @param {boolean} isOpen - True untuk membuka sheet, false untuk menutup.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function setMobileSheet(isOpen) {
    const sheet = document.getElementById("mobileSheet");
    const backdrop = document.getElementById("mobileSheetBackdrop");
    const btn = document.getElementById("mobileMenuBtn");
    if (!sheet || !backdrop || !btn) return;
    sheet.hidden = !isOpen;
    backdrop.hidden = !isOpen;
    btn.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  /**
   * @description : Mengaktifkan switch Dark (Ref 4) <-> Clean Light Mode dengan persistensi localStorage.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  /**
   * @description : Mengganti tema halaman antara Dark (Ref 4) dan Clean Light Mode.
   * @returns {string} - Nama tema baru yang aktif ('dark' atau 'light').
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute("content", next === "dark" ? "#080A0E" : "#FFFFFF");
    window.HannsWebGL?.setTheme?.(next);
    try {
      localStorage.setItem("hanns-theme", next);
    } catch (err) {
      console.warn("Tidak dapat menyimpan tema ke localStorage:", err);
    }
    showToast(next === "dark" ? "Mode Gelap aktif" : "Mode Terang aktif");
    return next;
  }

  function initThemeToggle() {
    const btn = document.getElementById("themeToggle");
    if (!btn) return;
    btn.addEventListener("click", toggleTheme);
  }

  /**
   * @description : Mengisi awal form brief #kontak sesuai layanan yang dipilih tanpa menimpa ketikan manual pengguna, lalu scroll halus ke formulir.
   * @param {string} topic - Nilai option dropdown #briefTopic.
   * @param {string} template - Teks awal yang diisikan bila #briefMessage kosong atau masih hasil autofill.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function prefillBrief(topic, template) {
    try {
      const topicEl = document.getElementById("briefTopic");
      const msgEl = document.getElementById("briefMessage");
      const nameEl = document.getElementById("briefName");
      const formEl = document.getElementById("briefForm");
      const sectionEl = document.getElementById("kontak");

      if (topicEl && topic) {
        const hasOpt = Array.from(topicEl.options).some((opt) => opt.value === topic);
        if (hasOpt) topicEl.value = topic;
      }

      if (msgEl && template) {
        const isEmpty = !msgEl.value.trim();
        const isAuto = msgEl.dataset.autofilled === "true";
        if (isEmpty || isAuto) {
          msgEl.value = template;
          msgEl.dataset.autofilled = "true";
        }
      }

      if (sectionEl) {
        if (window.HannsMotion?.scrollToElement) {
          window.HannsMotion.scrollToElement(sectionEl, -72);
        } else {
          sectionEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }

      if (formEl) {
        formEl.classList.remove("is-highlighted");
        void formEl.offsetWidth;
        formEl.classList.add("is-highlighted");
        setTimeout(() => formEl.classList.remove("is-highlighted"), 1450);
      }

      setTimeout(() => nameEl?.focus({ preventScroll: true }), 420);
      showToast("Brief kontak disesuaikan untuk layanan ini.");
    } catch (err) {
      console.error("prefillBrief gagal:", err);
    }
  }

  /**
   * @description : Mengaktifkan form brief kontak untuk membuka WhatsApp atau Email dengan pesan terformat.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initBriefForm() {
    const form = document.getElementById("briefForm");
    const emailBtn = document.getElementById("sendEmailBtn");
    const msgEl = document.getElementById("briefMessage");
    const hint = document.getElementById("formHint");
    if (!form || !hint) return;

    if (msgEl) {
      msgEl.addEventListener("input", () => {
        msgEl.dataset.autofilled = "false";
      });
    }

    const getPayload = () => {
      const name = (document.getElementById("briefName")?.value || "").trim();
      const topic = (document.getElementById("briefTopic")?.value || "").trim();
      const msg = (document.getElementById("briefMessage")?.value || "").trim();
      if (!name || !msg) {
        hint.textContent = "Mohon isi nama dan ringkasan singkat terlebih dahulu.";
        return null;
      }
      hint.textContent = "";
      return { name, topic, msg };
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = getPayload();
      if (!data) return;
      const text = encodeURIComponent(
        `Halo Hannif,\n\nNama/Instansi: ${data.name}\nKebutuhan: ${data.topic}\n\nRingkasan:\n${data.msg}`
      );
      window.open(`https://wa.me/628812125819?text=${text}`, "_blank", "noopener,noreferrer");
      showToast("Membuka WhatsApp dengan brief siap kirim.");
    });

    if (emailBtn) {
      emailBtn.addEventListener("click", () => {
        const data = getPayload();
        if (!data) return;
        const subject = encodeURIComponent(`[${data.topic}] dari ${data.name}`);
        const body = encodeURIComponent(
          `Halo Hannif,\n\nNama/Instansi: ${data.name}\nKebutuhan: ${data.topic}\n\n${data.msg}\n\nSalam,\n${data.name}`
        );
        window.location.href = `mailto:infohanns@gmail.com?subject=${subject}&body=${body}`;
        showToast("Membuka aplikasi email dengan brief siap kirim.");
      });
    }
  }

  /**
   * @description : Mengaktifkan scroll reveal ringan & highlight tautan navbar aktif via IntersectionObserver.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initObservers() {
    const reveals = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((lnk) => lnk.classList.toggle("is-active", lnk.dataset.nav === id));
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => spyObserver.observe(sec));
  }

  /**
   * @description : Inisialisasi seluruh fitur interaktif halaman portofolio.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function init() {
    renderStaticSections();
    renderProjects("Semua");
    initThemeToggle();
    initBriefForm();
    initObservers();

    document.querySelectorAll("[data-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        copyToClipboard(btn.dataset.copy, btn.dataset.copyLabel || "Teks");
      });
    });

    document.getElementById("caseModalClose")?.addEventListener("click", closeCaseModal);
    document.getElementById("caseModalBackdrop")?.addEventListener("click", closeCaseModal);

    document.getElementById("mobileMenuBtn")?.addEventListener("click", () => setMobileSheet(true));
    document.getElementById("mobileSheetClose")?.addEventListener("click", () => setMobileSheet(false));
    document.getElementById("mobileSheetBackdrop")?.addEventListener("click", () => setMobileSheet(false));
    document.querySelectorAll(".sheet-link").forEach((link) => {
      link.addEventListener("click", () => setMobileSheet(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeCaseModal();
        setMobileSheet(false);
      }
    });
  }

  window.HannsApp = {
    openCaseModal,
    closeCaseModal,
    toggleTheme,
    copyToClipboard,
    showToast,
    renderProjects,
    prefillBrief
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
