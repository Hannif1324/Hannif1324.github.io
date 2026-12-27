/* [AGENT-GENERATED]
Description : 4-layer GPU motion & rich interaction engine (particle canvas, typing switcher, scroll choreography, counters, spotlight, 3D tilt, magnetic CTAs, ripple, Tech Inspector, Command Palette, Mini Terminal)
Created     : 2026-12-27
Modified    : 2026-12-27
Part of     : Hannif1324.github.io
*/

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const APP = window.HannsApp;
  if (!DATA || !APP) {
    console.error("motion.js: PORTFOLIO_DATA atau HannsApp belum tersedia.");
    return;
  }

  let canvasControl = { resume: () => {}, pause: () => {} };

  /**
   * @description : Mengecek apakah mode gerak dikurangi oleh OS atau tombol manual pengguna.
   * @returns {boolean} - True bila animasi berat harus dinonaktifkan.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function isMotionReduced() {
    if (document.documentElement.getAttribute("data-motion") === "reduced") return true;
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /**
   * @description : Mengaktifkan tombol toggle animasi (penuh vs minimal) dengan persistensi localStorage.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initMotionToggle() {
    const btn = document.getElementById("motionToggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const reduced = document.documentElement.getAttribute("data-motion") === "reduced";
      if (reduced) {
        document.documentElement.removeAttribute("data-motion");
        try { localStorage.setItem("hanns-motion", "full"); } catch (e) {}
        canvasControl.resume();
        APP.showToast("Animasi penuh aktif");
      } else {
        document.documentElement.setAttribute("data-motion", "reduced");
        try { localStorage.setItem("hanns-motion", "reduced"); } catch (e) {}
        canvasControl.pause();
        APP.showToast("Mode tenang aktif (animasi dikurangi)");
      }
    });
  }

  /**
   * @description : Engine partikel cahaya amber di Hero Canvas yang otomatis pause saat tidak terlihat.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initHeroCanvas() {
    const canvas = document.getElementById("heroCanvas");
    const hero = document.getElementById("top");
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = null;
    let width = 0;
    let height = 0;
    let visible = true;
    const pointer = { x: -999, y: -999, active: false };
    const count = window.innerWidth < 768 ? 16 : 36;
    const particles = [];

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seed = () => {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.3 - 0.08,
          r: Math.random() * 2 + 0.9,
          alpha: Math.random() * 0.45 + 0.22
        });
      }
    };

    const frame = () => {
      if (!visible || document.hidden || isMotionReduced()) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      const rgb = isLight ? "217,119,6" : "245,158,11";

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;
        if (p.y < -10) p.y = height + 10;
        if (p.y > height + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},${isLight ? p.alpha * 0.72 : p.alpha})`;
        ctx.fill();

        // Connect subtle amber lines between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 115) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${rgb},${(1 - dist / 115) * (isLight ? 0.12 : 0.16)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        // Link to cursor when hovering hero
        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 155) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(${rgb},${(1 - dist / 155) * (isLight ? 0.25 : 0.34)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    const resume = () => {
      if (!rafId && visible && !document.hidden && !isMotionReduced()) {
        rafId = requestAnimationFrame(frame);
      }
    };
    const pause = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      ctx.clearRect(0, 0, width, height);
    };

    canvasControl = { resume, pause };
    resize();
    seed();
    resume();

    window.addEventListener("resize", () => {
      resize();
      seed();
    }, { passive: true });

    hero.addEventListener("pointermove", (e) => {
      const rect = hero.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    }, { passive: true });

    hero.addEventListener("pointerleave", () => {
      pointer.active = false;
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pause();
      else resume();
    });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        visible = Boolean(entries[0]?.isIntersecting);
        if (visible) resume();
        else pause();
      }, { threshold: 0.01 }).observe(hero);
    }
  }

  /**
   * @description : Efek ketik bergantian pada label peran di bagian Hero.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initRoleTyper() {
    const el = document.getElementById("roleTyper");
    const roles = DATA.roles;
    if (!el || !Array.isArray(roles) || roles.length === 0) return;

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = true;

    const tick = () => {
      if (isMotionReduced()) {
        el.textContent = roles[0];
        setTimeout(tick, 1200);
        return;
      }
      const word = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        el.textContent = word.slice(0, charIdx);
        if (charIdx >= word.length) {
          deleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 58);
      } else {
        charIdx--;
        el.textContent = word.slice(0, charIdx);
        if (charIdx <= 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 32);
      }
    };

    setTimeout(tick, 2400);
  }

  /**
   * @description : Mengupdate garis scroll progress navbar dan efek parallax kedalaman ringan di Hero.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initScrollChoreography() {
    const bar = document.getElementById("scrollProgress");
    const ring = document.querySelector(".stage__ring--outer");
    const portrait = document.querySelector(".stage__portrait-wrap");
    let ticking = false;

    const update = () => {
      ticking = false;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / docHeight));
      if (bar) bar.style.setProperty("--scroll-progress", progress.toFixed(4));

      if (!isMotionReduced() && window.scrollY < 900) {
        const y = window.scrollY;
        if (ring) ring.style.transform = `translate3d(0, ${y * 0.08}px, 0)`;
        if (portrait) portrait.style.transform = `translate3d(0, ${y * 0.04}px, 0)`;
      }
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /**
   * @description : Animasi angka metrik faktual (713+, 29, 6+) saat bagian Tentang Saya masuk layar.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initCounters() {
    const targets = document.querySelectorAll("[data-count]");
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const animate = (el) => {
      const end = Number(el.dataset.count) || 0;
      const suffix = el.dataset.suffix || "";
      if (isMotionReduced()) {
        el.textContent = `${end}${suffix}`;
        return;
      }
      const startTime = performance.now();
      const duration = 1100;
      const step = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = `${Math.round(end * eased)}${suffix}`;
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    targets.forEach((el) => observer.observe(el));
  }

  /**
   * @description : Mengaktifkan spotlight radial cursor, 3D tilt kartu, magnetic CTAs, dan parallax Hero (khusus desktop fine-pointer).
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initPointerInteractions() {
    const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    // Delegated spotlight radial glow
    document.addEventListener("pointermove", (e) => {
      if (isMotionReduced()) return;
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    }, { passive: true });

    // Delegated 3D perspective tilt on service/project/lab cards
    let activeTilt = null;
    document.addEventListener("pointermove", (e) => {
      if (isMotionReduced()) return;
      const card = e.target.closest(".tilt-card");
      if (activeTilt && activeTilt !== card) {
        activeTilt.style.transform = "";
        activeTilt = null;
      }
      if (!card) return;
      activeTilt = card;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateX(${(-py * 7).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) translateY(-4px)`;
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      if (activeTilt) {
        activeTilt.style.transform = "";
        activeTilt = null;
      }
    });

    // Subtle Hero floating badge mouse parallax
    const hero = document.getElementById("top");
    const badges = document.querySelectorAll("[data-parallax-depth]");
    if (hero && badges.length) {
      hero.addEventListener("pointermove", (e) => {
        if (isMotionReduced()) return;
        const rect = hero.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        badges.forEach((b) => {
          const depth = Number(b.dataset.parallaxDepth) || 1;
          b.style.translate = `${(nx * 14 * depth).toFixed(1)}px ${(ny * 10 * depth).toFixed(1)}px`;
        });
      }, { passive: true });
      hero.addEventListener("pointerleave", () => {
        badges.forEach((b) => { b.style.translate = "0px 0px"; });
      });
    }

    // Magnetic hover pull on primary CTAs & social circles
    document.querySelectorAll(".btn--amber, .hero__cta .btn--ghost, .social-circle").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        if (isMotionReduced()) return;
        const rect = el.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
        el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      }, { passive: true });
      el.addEventListener("pointerleave", () => {
        el.style.transform = "";
      });
    });
  }

  /**
   * @description : Menambahkan efek ripple cahaya saat tombol atau filter diklik.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initClickRipple() {
    document.addEventListener("click", (e) => {
      if (isMotionReduced()) return;
      const target = e.target.closest(".btn, .filter-pill");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const span = document.createElement("span");
      span.className = "ripple-fx";
      span.style.width = `${size}px`;
      span.style.height = `${size}px`;
      span.style.left = `${e.clientX - rect.left - size / 2}px`;
      span.style.top = `${e.clientY - rect.top - size / 2}px`;
      target.appendChild(span);
      span.addEventListener("animationend", () => span.remove(), { once: true });
    });
  }

  /**
   * @description : Menghubungkan klik pada 15 Tech Tile ke panel Tech Inspector dengan tombol buka studi kasus terkait.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initTechInspector() {
    const tiles = document.querySelectorAll(".tech-tile[data-tech-idx]");
    const nameEl = document.getElementById("tiName");
    const descEl = document.getElementById("tiDesc");
    const projEl = document.getElementById("tiProjects");
    if (!tiles.length || !nameEl || !descEl || !projEl) return;

    const selectTile = (idx) => {
      const tile = DATA.techTiles[idx];
      if (!tile) return;
      tiles.forEach((t, i) => t.classList.toggle("is-selected", i === idx));
      nameEl.textContent = `TECH // ${tile.name.toUpperCase()}`;
      descEl.textContent = tile.role || "";

      const matched = (tile.projects || [])
        .map((id) => DATA.projects.find((p) => p.id === id))
        .filter(Boolean);

      if (matched.length === 0) {
        projEl.innerHTML = `<span class="tech-inspector__hint">Digunakan pada proyek Lab R&amp;D &amp; otomasi.</span>`;
      } else {
        projEl.innerHTML = matched
          .map((p) => `<button type="button" class="ti-proj-btn" data-open-proj="${p.id}">${p.num} · ${p.title} ↗</button>`)
          .join("");
        projEl.querySelectorAll("[data-open-proj]").forEach((btn) => {
          btn.addEventListener("click", () => APP.openCaseModal(btn.dataset.openProj));
        });
      }
    };

    tiles.forEach((tile) => {
      tile.addEventListener("click", () => selectTile(Number(tile.dataset.techIdx)));
    });

    // Pre-select Java 21 on initial load so the inspector feels alive
    selectTile(0);
  }

  /**
   * @description : Mengaktifkan Command Palette (Ctrl+K) dengan pencarian cepat, navigasi keyboard, dan Light Dismiss.
   * @returns {object} - Kontrol { open, close } untuk dipakai oleh modul lain.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initCommandPalette(openTerminalFn) {
    const modal = document.getElementById("cmdModal");
    const backdrop = document.getElementById("cmdBackdrop");
    const input = document.getElementById("cmdInput");
    const list = document.getElementById("cmdList");
    const openBtn = document.getElementById("cmdOpenBtn");
    if (!modal || !backdrop || !input || !list) return { open: () => {}, close: () => {} };

    let activeIdx = 0;
    let currentItems = [];

    const commands = [
      { label: "Lompat ke Beranda", cat: "Navigasi", run: () => { location.hash = "#top"; } },
      { label: "Lompat ke Tentang Saya", cat: "Navigasi", run: () => { location.hash = "#tentang"; } },
      { label: "Lompat ke Fokus & Layanan", cat: "Navigasi", run: () => { location.hash = "#layanan"; } },
      { label: "Lompat ke Teknologi & Stack", cat: "Navigasi", run: () => { location.hash = "#keahlian"; } },
      { label: "Lompat ke Sistem Produksi", cat: "Navigasi", run: () => { location.hash = "#proyek"; } },
      { label: "Lompat ke Lab Eksperimen", cat: "Navigasi", run: () => { location.hash = "#lab"; } },
      { label: "Lompat ke Kontak & Brief", cat: "Navigasi", run: () => { location.hash = "#kontak"; } },
      ...DATA.projects.map((p) => ({
        label: `Buka Studi Kasus: ${p.title}`,
        cat: p.category,
        run: () => APP.openCaseModal(p.id)
      })),
      { label: "Ganti Tema (Dark / Light)", cat: "Aksi", run: () => APP.toggleTheme() },
      { label: "Buka Terminal Interaktif (>_)", cat: "Aksi", run: () => openTerminalFn() },
      { label: "Salin Email (infohanns@gmail.com)", cat: "Kontak", run: () => APP.copyToClipboard("infohanns@gmail.com", "Email") },
      { label: "Salin WhatsApp (0881-2125-819)", cat: "Kontak", run: () => APP.copyToClipboard("08812125819", "WhatsApp") },
      { label: "Buka GitHub Hannif1324", cat: "Eksternal", run: () => window.open("https://github.com/Hannif1324", "_blank", "noopener,noreferrer") },
      { label: "Chat WhatsApp Langsung", cat: "Eksternal", run: () => window.open("https://wa.me/628812125819", "_blank", "noopener,noreferrer") }
    ];

    const renderList = (query = "") => {
      const q = query.trim().toLowerCase();
      currentItems = q
        ? commands.filter((c) => `${c.label} ${c.cat}`.toLowerCase().includes(q))
        : commands;
      activeIdx = 0;

      if (currentItems.length === 0) {
        list.innerHTML = `<div class="cmd-empty">Tidak ada perintah cocok untuk "${query}".</div>`;
        return;
      }

      list.innerHTML = currentItems
        .map(
          (c, i) => `
          <button type="button" class="cmd-item ${i === activeIdx ? "is-active" : ""}" data-cmd-idx="${i}" role="option">
            <span>${c.label}</span>
            <span class="cmd-item__cat">${c.cat}</span>
          </button>`
        )
        .join("");

      list.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const item = currentItems[Number(btn.dataset.cmdIdx)];
          close();
          if (item) item.run();
        });
      });
    };

    const open = () => {
      backdrop.hidden = false;
      modal.hidden = false;
      input.value = "";
      renderList("");
      setTimeout(() => input.focus(), 10);
    };

    const close = () => {
      backdrop.hidden = true;
      modal.hidden = true;
    };

    input.addEventListener("input", () => renderList(input.value));
    input.addEventListener("keydown", (e) => {
      if (!currentItems.length) return;
      const items = list.querySelectorAll(".cmd-item");
      if (e.key === "ArrowDown") {
        e.preventDefault();
        activeIdx = (activeIdx + 1) % currentItems.length;
        items.forEach((el, i) => el.classList.toggle("is-active", i === activeIdx));
        items[activeIdx]?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        activeIdx = (activeIdx - 1 + currentItems.length) % currentItems.length;
        items.forEach((el, i) => el.classList.toggle("is-active", i === activeIdx));
        items[activeIdx]?.scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") {
        e.preventDefault();
        const picked = currentItems[activeIdx];
        close();
        if (picked) picked.run();
      }
    });

    openBtn?.addEventListener("click", open);
    backdrop.addEventListener("click", close);

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (modal.hidden) open();
        else close();
      } else if (e.key === "Escape" && !modal.hidden) {
        close();
      }
    });

    return { open, close };
  }

  /**
   * @description : Mengaktifkan jendela Mini Terminal interaktif opsional (Light Dismiss).
   * @returns {object} - Kontrol { open, close }.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function initMiniTerminal() {
    const modal = document.getElementById("termModal");
    const backdrop = document.getElementById("termBackdrop");
    const closeBtn = document.getElementById("termClose");
    const openBtn = document.getElementById("termOpenBtn");
    const output = document.getElementById("termOutput");
    const form = document.getElementById("termForm");
    const input = document.getElementById("termInput");
    const chips = document.getElementById("termChips");
    if (!modal || !backdrop || !output || !form || !input) return { open: () => {}, close: () => {} };

    const history = [];
    let histIdx = 0;

    const print = (text, cls = "") => {
      const div = document.createElement("div");
      div.className = `term-line ${cls ? `term-line--${cls}` : ""}`;
      div.textContent = text;
      output.appendChild(div);
      output.scrollTop = output.scrollHeight;
    };

    const run = (raw) => {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;
      history.push(raw.trim());
      histIdx = history.length;
      print(`hannif@kediri:~$ ${raw.trim()}`, "cmd");

      if (cmd === "clear") {
        output.innerHTML = "";
        return;
      }
      if (cmd === "help") {
        print("Perintah tersedia:\n  whoami      → profil singkat\n  stack       → arsitektur & tech stack inti\n  projects    → daftar 6 sistem produksi\n  open 01..06 → buka modal studi kasus\n  contact     → email, WhatsApp & Instagram\n  theme       → ganti Dark / Light Mode\n  motion      → toggle animasi penuh/minimal\n  clear       → bersihkan layar", "muted");
        return;
      }
      if (cmd === "whoami") {
        print("Hannif Risky Sutiyono Putra (@Hannif1324)\nFull-Stack Software Engineer · Product Builder\nLokasi : Kediri, Jawa Timur · Remote\nStatus : Terbuka untuk peluang kerja, klien & kolaborasi komunitas", "ok");
        return;
      }
      if (cmd === "stack") {
        DATA.tiers.forEach((t) => print(`[${t.badge}] ${t.title}\n  ${t.items}`, "muted"));
        return;
      }
      if (cmd === "projects") {
        DATA.projects.forEach((p) => print(`${p.num} · ${p.title} (${p.status})\n   → ${p.flow}`, "muted"));
        print("Tip: ketik 'open 01' sampai 'open 06' untuk detail lengkap.", "ok");
        return;
      }
      if (cmd.startsWith("open ")) {
        const num = cmd.replace("open", "").trim().padStart(2, "0");
        const found = DATA.projects.find((p) => p.num === num);
        if (found) {
          print(`Membuka studi kasus ${found.num} · ${found.title}...`, "ok");
          close();
          APP.openCaseModal(found.id);
        } else {
          print(`Proyek '${num}' tidak ditemukan. Gunakan 01 sampai 06.`, "err");
        }
        return;
      }
      if (cmd === "contact") {
        print("Email     : infohanns@gmail.com\nWhatsApp  : 0881-2125-819 (wa.me/628812125819)\nInstagram : @hanns.me\nGitHub    : github.com/Hannif1324", "ok");
        return;
      }
      if (cmd === "theme") {
        const next = APP.toggleTheme();
        print(`Tema diganti ke: ${next.toUpperCase()}`, "ok");
        return;
      }
      if (cmd === "motion") {
        document.getElementById("motionToggle")?.click();
        print("Pengaturan animasi diperbarui.", "ok");
        return;
      }
      print(`Perintah '${raw.trim()}' tidak dikenal. Ketik 'help' untuk melihat daftar.`, "err");
    };

    const boot = () => {
      if (output.childElementCount > 0) return;
      print("Hannif1324 Portfolio Shell v2.0 — selamat datang!", "ok");
      print("Ketik 'help' atau klik tombol perintah cepat di atas.", "muted");
    };

    const open = () => {
      boot();
      backdrop.hidden = false;
      modal.hidden = false;
      setTimeout(() => input.focus(), 10);
    };
    const close = () => {
      backdrop.hidden = true;
      modal.hidden = true;
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = input.value;
      input.value = "";
      run(val);
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && history.length > 0) {
        histIdx = Math.max(0, histIdx - 1);
        input.value = history[histIdx] || "";
        e.preventDefault();
      } else if (e.key === "ArrowDown") {
        histIdx = Math.min(history.length, histIdx + 1);
        input.value = history[histIdx] || "";
        e.preventDefault();
      }
    });

    chips?.querySelectorAll("[data-cmd]").forEach((btn) => {
      btn.addEventListener("click", () => run(btn.dataset.cmd));
    });

    openBtn?.addEventListener("click", open);
    closeBtn?.addEventListener("click", close);
    backdrop.addEventListener("click", close);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) close();
    });

    return { open, close };
  }

  /**
   * @description : Inisialisasi seluruh sistem motion & interaksi.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-27
   */
  function bootMotion() {
    initMotionToggle();
    initHeroCanvas();
    initRoleTyper();
    initScrollChoreography();
    initCounters();
    initPointerInteractions();
    initClickRipple();
    initTechInspector();
    const terminal = initMiniTerminal();
    initCommandPalette(terminal.open);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootMotion);
  } else {
    bootMotion();
  }
})();
