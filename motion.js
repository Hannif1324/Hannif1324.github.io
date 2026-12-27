/* [AGENT-GENERATED]
Description : Tier 3 GSAP 3.13 (ScrollTrigger, Flip, SplitText, quickTo) + Lenis 1.3.4 smooth scroll + Three.js 3-Act morphing orchestration, Pinned Horizontal Project Gallery, trailing cursor, Tech Inspector, Command Palette, and Mini Terminal
Created     : 2026-12-27
Modified    : 2026-12-28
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

  const hasGSAP = Boolean(window.gsap);
  const hasScrollTrigger = Boolean(window.gsap && window.ScrollTrigger);
  const hasSplitText = Boolean(window.gsap && window.SplitText);
  const hasLenis = Boolean(window.Lenis);

  if (hasGSAP) {
    const plugins = [];
    if (window.ScrollTrigger) plugins.push(window.ScrollTrigger);
    if (window.Flip) plugins.push(window.Flip);
    if (window.SplitText) plugins.push(window.SplitText);
    if (plugins.length) window.gsap.registerPlugin(...plugins);
  }

  let lenis = null;
  let hScrollTrigger = null;
  let morphTriggers = [];
  let canvasControl = { resume: () => {}, pause: () => {} };
  let currentVisibleProjects = DATA.projects.length;
  let completeAboutCli = null;

  /**
   * @description : Mengecek apakah mode gerak dikurangi oleh OS atau tombol manual pengguna.
   * @returns {boolean} - True bila animasi berat harus dinonaktifkan.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function isMotionReduced() {
    if (document.documentElement.getAttribute("data-motion") === "reduced") return true;
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /**
   * @description : Menginisialisasi Lenis smooth scroll yang tersinkronisasi penuh ke GSAP ticker.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initLenisAndTicker() {
    if (hasLenis && !isMotionReduced()) {
      try {
        lenis = new window.Lenis({
          duration: 1.12,
          smoothWheel: true,
          touchMultiplier: 1.25
        });
        if (hasScrollTrigger) {
          lenis.on("scroll", window.ScrollTrigger.update);
        }
      } catch (err) {
        console.warn("Lenis gagal diinisialisasi:", err);
        lenis = null;
      }
    }

    if (hasGSAP) {
      window.gsap.ticker.add((time) => {
        if (lenis && !isMotionReduced()) {
          lenis.raf(time * 1000);
        }
        window.HannsWebGL?.renderFrame?.(time);
      });
      window.gsap.ticker.lagSmoothing(0);
    } else {
      const loop = (now) => {
        window.HannsWebGL?.renderFrame?.(now * 0.001);
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    // Smooth anchor navigation via Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", (e) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        if (lenis && !isMotionReduced()) {
          e.preventDefault();
          lenis.scrollTo(target, { offset: -72, duration: 1.0 });
        }
      });
    });
  }

  /**
   * @description : Menghentikan atau melanjutkan Lenis saat modal dibuka/ditutup.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function pauseLenis() {
    if (lenis) lenis.stop();
  }
  function resumeLenis() {
    if (lenis && !isMotionReduced()) lenis.start();
  }

  /**
   * @description : Menghubungkan GSAP ScrollTrigger ke uniform morphing 3 Babak pada Three.js WebGL Stage.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function setupWebGLMorphScroll() {
    morphTriggers.forEach((tr) => tr.kill());
    morphTriggers = [];

    if (!hasScrollTrigger || isMotionReduced()) return;
    const uniforms = window.HannsWebGL?.getUniforms?.();
    if (!uniforms) return;

    const act1 = window.gsap.to(uniforms.uMorph1, {
      value: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#tentang",
        start: "top 95%",
        end: "bottom 45%",
        scrub: 0.65
      }
    });
    const act2 = window.gsap.to(uniforms.uMorph2, {
      value: 1,
      ease: "none",
      scrollTrigger: {
        trigger: "#keahlian",
        start: "top 92%",
        end: "top 18%",
        scrub: 0.65
      }
    });

    if (act1.scrollTrigger) morphTriggers.push(act1.scrollTrigger);
    if (act2.scrollTrigger) morphTriggers.push(act2.scrollTrigger);
  }

  /**
   * @description : Membongkar Pinned Horizontal Project Gallery agar layout kembali ke grid normal.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function teardownHorizontalGallery() {
    if (hScrollTrigger) {
      hScrollTrigger.kill();
      hScrollTrigger = null;
    }
    const grid = document.getElementById("projectsGrid");
    const viewport = document.getElementById("projectsViewport");
    const cue = document.getElementById("hscrollCue");
    if (grid) {
      grid.classList.remove("is-horizontal");
      if (hasGSAP) window.gsap.set(grid, { clearProps: "transform" });
    }
    viewport?.classList.remove("is-hscroll");
    cue?.classList.remove("is-visible");
  }

  /**
   * @description : Mengaktifkan Pinned Horizontal Project Gallery (khusus desktop >= 1024px dan >= 3 kartu terlihat).
   * @param {number} visibleCount - Jumlah kartu proyek yang sedang tampil setelah filter.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function refreshHorizontalGallery(visibleCount = currentVisibleProjects) {
    currentVisibleProjects = visibleCount;
    teardownHorizontalGallery();

    if (!hasScrollTrigger || isMotionReduced() || window.innerWidth < 1024 || visibleCount < 3) {
      if (hasScrollTrigger) window.ScrollTrigger.refresh();
      return;
    }

    const section = document.getElementById("proyek");
    const viewport = document.getElementById("projectsViewport");
    const grid = document.getElementById("projectsGrid");
    const cue = document.getElementById("hscrollCue");
    const fill = document.getElementById("hscrollFill");
    if (!section || !viewport || !grid) return;

    viewport.classList.add("is-hscroll");
    grid.classList.add("is-horizontal");
    cue?.classList.add("is-visible");

    const maxShift = Math.max(0, grid.scrollWidth - viewport.clientWidth);
    if (maxShift < 40) {
      teardownHorizontalGallery();
      return;
    }

    const skewTo = window.gsap.quickTo(grid, "skewX", { duration: 0.25, ease: "power2.out" });

    const tween = window.gsap.to(grid, {
      x: () => -Math.max(0, grid.scrollWidth - viewport.clientWidth),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top 64px",
        end: () => `+=${Math.max(400, grid.scrollWidth - viewport.clientWidth)}`,
        pin: true,
        scrub: 0.7,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (fill) fill.style.transform = `scaleX(${self.progress.toFixed(4)})`;
          const vel = Math.max(-2.2, Math.min(2.2, self.getVelocity() * -0.0009));
          skewTo(vel);
        },
        onLeave: () => skewTo(0),
        onLeaveBack: () => skewTo(0)
      }
    });

    hScrollTrigger = tween.scrollTrigger;
    window.ScrollTrigger.refresh();
  }

  /**
   * @description : Animasi editorial GSAP SplitText pada judul seksi non-gradien.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initSplitHeadings() {
    if (!hasGSAP || !hasSplitText || !hasScrollTrigger || isMotionReduced()) return;
    try {
      document.querySelectorAll(".section__title").forEach((heading) => {
        if (heading.querySelector(".text-gradient")) return;
        const split = new window.SplitText(heading, { type: "words", wordsClass: "split-word" });
        split.words.forEach((w) => {
          const wrap = document.createElement("span");
          wrap.className = "split-word-mask";
          w.parentNode.insertBefore(wrap, w);
          wrap.appendChild(w);
        });
        window.gsap.from(split.words, {
          yPercent: 112,
          opacity: 0,
          duration: 0.65,
          stagger: 0.045,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 88%",
            once: true
          }
        });
      });
    } catch (err) {
      console.warn("SplitText dilewati:", err);
    }
  }

  /**
   * @description : Mengaktifkan tombol toggle animasi (penuh vs minimal) yang mengendalikan WebGL, Lenis, & Horizontal Gallery.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initMotionToggle() {
    const btn = document.getElementById("motionToggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const reduced = document.documentElement.getAttribute("data-motion") === "reduced";
      if (reduced) {
        document.documentElement.removeAttribute("data-motion");
        try { localStorage.setItem("hanns-motion", "full"); } catch (e) {}
        if (window.HannsWebGL?.ready) window.HannsWebGL.resume();
        else canvasControl.resume();
        if (lenis) lenis.start();
        setupWebGLMorphScroll();
        refreshHorizontalGallery(currentVisibleProjects);
        APP.showToast("Animasi GSAP + Three.js aktif");
      } else {
        document.documentElement.setAttribute("data-motion", "reduced");
        try { localStorage.setItem("hanns-motion", "reduced"); } catch (e) {}
        window.HannsWebGL?.pause?.();
        canvasControl.pause();
        window.HannsWebGL?.disposeModalScene?.();
        if (lenis) lenis.stop();
        teardownHorizontalGallery();
        morphTriggers.forEach((tr) => tr.kill());
        morphTriggers = [];
        completeAboutCli?.();
        APP.showToast("Mode tenang aktif (animasi dikurangi)");
      }
    });
  }

  /**
   * @description : Fallback canvas 2D amber particles (hanya aktif bila Three.js CDN gagal dimuat atau WebGL nonaktif).
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initHeroFallbackCanvas() {
    const canvas = document.getElementById("heroCanvas");
    const hero = document.getElementById("top");
    if (!canvas || !hero) return;
    if (window.HannsWebGL?.ready) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = null;
    let width = 0;
    let height = 0;
    let visible = true;
    const count = window.innerWidth < 768 ? 14 : 30;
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
      if (window.HannsWebGL?.ready || !visible || document.hidden || isMotionReduced()) {
        rafId = null;
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const rgb = document.documentElement.getAttribute("data-theme") === "light" ? "217,119,6" : "245,158,11";
      particles.forEach((p) => {
        p.x = (p.x + p.vx + width) % width;
        p.y = (p.y + p.vy + height) % height;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${rgb},${p.alpha})`;
        ctx.fill();
      });
      rafId = requestAnimationFrame(frame);
    };
    const resume = () => {
      if (!rafId && !window.HannsWebGL?.ready && visible && !document.hidden && !isMotionReduced()) {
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
  }

  /**
   * @description : Efek ketik bergantian pada label peran di bagian Hero.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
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
   * @modified : 2026-12-28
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
   * @modified : 2026-12-28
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
   * @description : Mengaktifkan GSAP quickTo trailing cursor ring, magnetic CTAs, cursor spotlight, 3D tilt, & Three.js mouse parallax.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initPointerInteractions() {
    const finePointer = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!finePointer) return;

    // Trailing amber cursor ring with GSAP quickTo
    const cursorRing = document.getElementById("cursorRing");
    if (cursorRing && hasGSAP) {
      const xTo = window.gsap.quickTo(cursorRing, "x", { duration: 0.28, ease: "power3.out" });
      const yTo = window.gsap.quickTo(cursorRing, "y", { duration: 0.28, ease: "power3.out" });

      document.addEventListener("pointermove", (e) => {
        if (isMotionReduced()) {
          cursorRing.classList.remove("is-visible");
          return;
        }
        cursorRing.classList.add("is-visible");
        xTo(e.clientX);
        yTo(e.clientY);
        const hoverable = e.target.closest("a, button, .tech-tile, .project-card, input, textarea, select");
        cursorRing.classList.toggle("is-hover", Boolean(hoverable));
      }, { passive: true });
      document.addEventListener("pointerleave", () => cursorRing.classList.remove("is-visible"));
    }

    // Global mouse coordinates for Three.js WebGL parallax
    document.addEventListener("pointermove", (e) => {
      if (isMotionReduced()) return;
      const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      const ny = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      window.HannsWebGL?.setMouse?.(nx, ny);
    }, { passive: true });

    // Delegated spotlight radial glow
    document.addEventListener("pointermove", (e) => {
      if (isMotionReduced()) return;
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    }, { passive: true });

    // Smooth 3D tilt on cards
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

    // Elastic magnetic hover pull using GSAP quickTo
    document.querySelectorAll(".btn--amber, .hero__cta .btn--ghost, .social-circle").forEach((el) => {
      if (hasGSAP) {
        const mx = window.gsap.quickTo(el, "x", { duration: 0.35, ease: "elastic.out(1, 0.45)" });
        const my = window.gsap.quickTo(el, "y", { duration: 0.35, ease: "elastic.out(1, 0.45)" });
        el.addEventListener("pointermove", (e) => {
          if (isMotionReduced()) return;
          const rect = el.getBoundingClientRect();
          mx((e.clientX - (rect.left + rect.width / 2)) * 0.22);
          my((e.clientY - (rect.top + rect.height / 2)) * 0.22);
        }, { passive: true });
        el.addEventListener("pointerleave", () => {
          mx(0);
          my(0);
        });
      }
    });
  }

  /**
   * @description : Menambahkan efek ripple cahaya saat tombol atau filter diklik.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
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
   * @description : Menggulir halaman secara mulus ke elemen target menggunakan Lenis atau fallback native scrollIntoView.
   * @param {Element} target - Elemen DOM tujuan.
   * @param {number} offset - Offset vertikal piksel (default -84).
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function scrollToElement(target, offset = -84) {
    if (!target) return;
    if (lenis && !isMotionReduced()) {
      lenis.scrollTo(target, { offset, duration: 0.9 });
    } else {
      target.scrollIntoView({ behavior: isMotionReduced() ? "auto" : "smooth", block: "start" });
    }
  }

  /**
   * @description : Menghubungkan 4 kartu layanan (#layanan) sebagai tab interaktif ke panel Service Blueprint (#serviceBlueprint), studi kasus 3D, dan auto-fill brief #kontak.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initServiceBlueprint() {
    try {
      const grid = document.getElementById("servicesGrid");
      const cards = Array.from(document.querySelectorAll(".service-card[data-service-idx]"));
      const panel = document.getElementById("serviceBlueprint");
      if (!grid || !cards.length || !panel || !Array.isArray(DATA.services)) return;

      let activeIdx = 0;

      const renderPanel = (idx) => {
        const svc = DATA.services[idx];
        if (!svc) return;
        activeIdx = idx;

        cards.forEach((c, i) => {
          const isAct = i === idx;
          c.classList.toggle("is-active", isAct);
          c.setAttribute("aria-selected", String(isAct));
        });

        const deliverablesHTML = (svc.deliverables || [])
          .map((item) => `<li><span class="sb__check" aria-hidden="true">✓</span><span>${item}</span></li>`)
          .join("");

        const pipelineHTML = (svc.pipeline || [])
          .map((step, i, arr) => `<span class="sb__step">${step}</span>${i < arr.length - 1 ? '<span class="sb__arrow" aria-hidden="true">→</span>' : ""}`)
          .join("");

        const matchedProjects = (svc.projects || [])
          .map((id) => DATA.projects.find((p) => p.id === id))
          .filter(Boolean);

        const projectsHTML = matchedProjects
          .map((p) => `<button type="button" class="ti-proj-btn" data-sb-proj="${p.id}">${p.num} · ${p.title} ↗</button>`)
          .join("");

        panel.innerHTML = `
          <div class="sb__inner">
            <div class="sb__main">
              <div class="sb__head">
                <span class="mono-eyebrow">BLUEPRINT // ${svc.foot}</span>
                <span class="tech-inspector__hint">0${idx + 1} / 0${DATA.services.length}</span>
              </div>
              <h3 class="sb__title">${svc.title}</h3>
              <ul class="sb__list">${deliverablesHTML}</ul>
              <div class="sb__pipeline" aria-label="Alur pengerjaan">${pipelineHTML}</div>
            </div>
            <div class="sb__side">
              <div class="sb__projects-wrap">
                <span class="mono-eyebrow">BUKTI SISTEM TERKAIT</span>
                <div class="sb__projects">${projectsHTML}</div>
              </div>
              <div class="sb__cta-row">
                <button type="button" class="btn btn--amber btn--sm" id="sbCtaBtn">
                  <span>Diskusi Layanan Ini</span>
                  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
                </button>
              </div>
            </div>
          </div>`;

        panel.querySelectorAll("[data-sb-proj]").forEach((btn) => {
          btn.addEventListener("click", () => APP.openCaseModal(btn.dataset.sbProj));
        });

        panel.querySelector("#sbCtaBtn")?.addEventListener("click", () => {
          APP.prefillBrief?.(svc.briefTopic, svc.briefTemplate);
        });
      };

      cards.forEach((card) => {
        card.addEventListener("click", () => renderPanel(Number(card.dataset.serviceIdx)));
      });

      grid.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        e.preventDefault();
        const dir = e.key === "ArrowRight" ? 1 : -1;
        const next = (activeIdx + dir + cards.length) % cards.length;
        renderPanel(next);
        cards[next].focus();
      });

      renderPanel(0);
    } catch (err) {
      console.error("initServiceBlueprint gagal:", err);
    }
  }

  /**
   * @description : Menghubungkan Tier kiri ↔ 15 Tech Tile kanan dengan cross-highlight 2 arah, usage count faktual, Stack Constellation saat hover pill proyek, jump ke Lab R&D, dan navigasi panah keyboard.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initTechInspector() {
    try {
      const tiersList = document.getElementById("tiersList");
      const tierCards = Array.from(document.querySelectorAll(".tier-card[data-tier-idx]"));
      const tilesWrap = document.getElementById("techTiles");
      const tiles = Array.from(document.querySelectorAll(".tech-tile[data-tech-idx]"));
      const inspector = document.getElementById("techInspector");
      const nameEl = document.getElementById("tiName");
      const badgeEl = document.getElementById("tiBadge");
      const hintEl = document.getElementById("tiHint");
      const resetBtn = document.getElementById("tiResetBtn");
      const descEl = document.getElementById("tiDesc");
      const projEl = document.getElementById("tiProjects");
      if (!tiles.length || !inspector || !nameEl || !descEl || !projEl) return;

      const finePointer = Boolean(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
      let selectedTileIdx = 0;
      let lockedTierIdx = null;
      let pingTimer = null;

      const getCols = () => (window.innerWidth <= 640 ? 3 : 5);

      const applyCrossHighlights = ({ activeTierIdx = null, hitTokens = [], constellationProjectId = null, lockTier = false } = {}) => {
        const hitSet = new Set(hitTokens);

        tierCards.forEach((tc, i) => {
          tc.classList.toggle("is-linked", activeTierIdx === i && !lockTier);
          tc.classList.toggle("is-locked", lockedTierIdx === i);
          tc.setAttribute("aria-pressed", String(lockedTierIdx === i));
          tc.querySelectorAll(".tier-token").forEach((tokEl) => {
            const hit = activeTierIdx === i && hitSet.has(tokEl.dataset.token);
            tokEl.classList.toggle("is-hit", hit);
          });
        });

        tiles.forEach((tileEl, i) => {
          const dataTile = DATA.techTiles[i];
          if (!dataTile) return;
          if (constellationProjectId) {
            const inProj = (dataTile.projects || []).includes(constellationProjectId);
            tileEl.classList.toggle("is-constellation", inProj);
            tileEl.classList.toggle("is-dimmed", !inProj);
            tileEl.classList.remove("is-tier-match");
          } else if (activeTierIdx !== null && lockTier) {
            const inTier = dataTile.tierIdx === activeTierIdx;
            tileEl.classList.remove("is-constellation");
            tileEl.classList.toggle("is-tier-match", inTier);
            tileEl.classList.toggle("is-dimmed", !inTier);
          } else {
            tileEl.classList.remove("is-constellation", "is-tier-match", "is-dimmed");
          }
        });
      };

      const restoreLockedState = () => {
        inspector.classList.remove("is-preview");
        if (lockedTierIdx !== null) {
          renderInspectorForTier(lockedTierIdx);
        } else {
          renderInspectorForTile(selectedTileIdx, false);
        }
      };

      const bindInspectorButtons = () => {
        projEl.querySelectorAll("[data-open-proj]").forEach((btn) => {
          const pid = btn.dataset.openProj;
          btn.addEventListener("click", () => APP.openCaseModal(pid));
          if (finePointer) {
            btn.addEventListener("pointerenter", () => {
              applyCrossHighlights({
                activeTierIdx: lockedTierIdx !== null ? lockedTierIdx : DATA.techTiles[selectedTileIdx]?.tierIdx ?? null,
                hitTokens: lockedTierIdx !== null ? [] : DATA.techTiles[selectedTileIdx]?.matchTokens || [],
                constellationProjectId: pid,
                lockTier: lockedTierIdx !== null
              });
            });
            btn.addEventListener("pointerleave", () => {
              applyCrossHighlights(
                lockedTierIdx !== null
                  ? { activeTierIdx: lockedTierIdx, lockTier: true }
                  : { activeTierIdx: DATA.techTiles[selectedTileIdx]?.tierIdx ?? null, hitTokens: DATA.techTiles[selectedTileIdx]?.matchTokens || [] }
              );
            });
          }
        });

        projEl.querySelectorAll("[data-open-lab]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const labIdx = btn.dataset.openLab;
            const target = document.querySelector(`.lab-card[data-lab-idx="${labIdx}"]`);
            if (!target) return;
            scrollToElement(target, -120);
            document.querySelectorAll(".lab-card.is-pinged").forEach((el) => el.classList.remove("is-pinged"));
            void target.offsetWidth;
            target.classList.add("is-pinged");
            clearTimeout(pingTimer);
            pingTimer = setTimeout(() => target.classList.remove("is-pinged"), 1800);
            APP.showToast(`Menuju ${labIdx}...`);
          });
        });
      };

      const buildPillsHTML = (projectIds = [], labIds = []) => {
        const projHTML = projectIds
          .map((id) => DATA.projects.find((p) => p.id === id))
          .filter(Boolean)
          .map((p) => `<button type="button" class="ti-proj-btn" data-open-proj="${p.id}" title="Hover untuk sorot stack proyek, klik untuk detail 3D">${p.num} · ${p.title} ↗</button>`)
          .join("");

        const labHTML = labIds
          .map((idx) => DATA.labs.find((l) => l.idx === idx))
          .filter(Boolean)
          .map((l) => `<button type="button" class="ti-proj-btn ti-proj-btn--lab" data-open-lab="${l.idx}" title="Lompat ke kartu Lab R&D">${l.idx} · ${l.title.replace(/&#8209;/g, "-")} ↓</button>`)
          .join("");

        return projHTML + labHTML;
      };

      const renderInspectorForTile = (idx, isPreview = false) => {
        const tile = DATA.techTiles[idx];
        if (!tile) return;

        tiles.forEach((t, i) => t.classList.toggle("is-selected", i === selectedTileIdx && lockedTierIdx === null));
        inspector.classList.toggle("is-preview", isPreview);

        const pCount = (tile.projects || []).length;
        const lCount = (tile.labs || []).length;
        const tierObj = DATA.tiers[tile.tierIdx];

        nameEl.textContent = `TECH // ${tile.name.toUpperCase()}`;
        if (badgeEl) {
          badgeEl.textContent = pCount > 0 ? `${pCount} SISTEM` : `${lCount} LAB R&D`;
        }
        if (hintEl) {
          hintEl.textContent = isPreview
            ? "Pratinjau hover"
            : tierObj
              ? `${tierObj.badge}`
              : "Klik tile di atas";
        }
        if (resetBtn) resetBtn.hidden = true;
        descEl.textContent = tile.role || "";

        const pills = buildPillsHTML(tile.projects || [], tile.labs || []);
        projEl.innerHTML = pills || `<span class="tech-inspector__hint">Digunakan pada proyek Lab R&amp;D &amp; otomasi.</span>`;
        bindInspectorButtons();

        applyCrossHighlights({
          activeTierIdx: tile.tierIdx ?? null,
          hitTokens: tile.matchTokens || [],
          lockTier: false
        });
      };

      const renderInspectorForTier = (tierIdx) => {
        const tier = DATA.tiers[tierIdx];
        if (!tier) return;

        tiles.forEach((t) => t.classList.remove("is-selected"));
        inspector.classList.remove("is-preview");

        const pCount = (tier.projects || []).length;
        const lCount = (tier.labs || []).length;
        nameEl.textContent = `LAYER // ${tier.title.replace(/^\d+\s*·\s*/, "").toUpperCase()}`;
        if (badgeEl) {
          badgeEl.textContent = pCount > 0 ? `${pCount} SISTEM` : `${lCount} LAB R&D`;
        }
        if (hintEl) hintEl.textContent = "Filter aktif";
        if (resetBtn) resetBtn.hidden = false;
        descEl.textContent = tier.summary || "";

        const pills = buildPillsHTML(tier.projects || [], tier.labs || []);
        projEl.innerHTML = pills || "";
        bindInspectorButtons();

        applyCrossHighlights({
          activeTierIdx: tierIdx,
          hitTokens: [],
          lockTier: true
        });
      };

      tiles.forEach((tile) => {
        const idx = Number(tile.dataset.techIdx);
        tile.addEventListener("click", () => {
          lockedTierIdx = null;
          selectedTileIdx = idx;
          renderInspectorForTile(idx, false);
        });
        if (finePointer) {
          tile.addEventListener("pointerenter", () => {
            if (lockedTierIdx !== null) return;
            renderInspectorForTile(idx, true);
          });
        }
      });

      if (finePointer) {
        tilesWrap?.addEventListener("pointerleave", () => {
          if (lockedTierIdx === null) restoreLockedState();
        });
      }

      tierCards.forEach((tc) => {
        const tIdx = Number(tc.dataset.tierIdx);
        tc.addEventListener("click", () => {
          if (lockedTierIdx === tIdx) {
            lockedTierIdx = null;
            renderInspectorForTile(selectedTileIdx, false);
          } else {
            lockedTierIdx = tIdx;
            renderInspectorForTier(tIdx);
          }
        });
        if (finePointer) {
          tc.addEventListener("pointerenter", () => {
            applyCrossHighlights({
              activeTierIdx: tIdx,
              hitTokens: [],
              lockTier: true
            });
            tierCards.forEach((el, i) => el.classList.toggle("is-linked", i === tIdx && lockedTierIdx !== i));
          });
        }
      });

      if (finePointer) {
        tiersList?.addEventListener("pointerleave", () => {
          restoreLockedState();
        });
      }

      resetBtn?.addEventListener("click", () => {
        lockedTierIdx = null;
        renderInspectorForTile(selectedTileIdx, false);
      });

      // Arrow-key navigation inside the 5x3 (or 3x5 mobile) tile grid
      tilesWrap?.addEventListener("keydown", (e) => {
        const keys = ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"];
        if (!keys.includes(e.key)) return;
        const focused = document.activeElement?.closest?.(".tech-tile[data-tech-idx]");
        if (!focused) return;
        e.preventDefault();
        const cur = Number(focused.dataset.techIdx);
        const cols = getCols();
        let next = cur;
        if (e.key === "ArrowRight") next = (cur + 1) % tiles.length;
        if (e.key === "ArrowLeft") next = (cur - 1 + tiles.length) % tiles.length;
        if (e.key === "ArrowDown") next = Math.min(tiles.length - 1, cur + cols);
        if (e.key === "ArrowUp") next = Math.max(0, cur - cols);
        lockedTierIdx = null;
        selectedTileIdx = next;
        tiles[next].focus();
        renderInspectorForTile(next, false);
      });

      renderInspectorForTile(0, false);
    } catch (err) {
      console.error("initTechInspector gagal:", err);
    }
  }

  /**
   * @description : Mengaktifkan Command Palette (Ctrl+K) dengan pencarian cepat, navigasi keyboard, dan Light Dismiss.
   * @param {Function} openTerminalFn - Callback untuk membuka Mini Terminal.
   * @returns {object} - Kontrol { open, close }.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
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

    const jumpTo = (selector) => {
      const target = document.querySelector(selector);
      if (target && lenis && !isMotionReduced()) {
        lenis.scrollTo(target, { offset: -72, duration: 0.9 });
      } else {
        location.hash = selector;
      }
    };

    const commands = [
      { label: "Lompat ke Beranda", cat: "Navigasi", run: () => jumpTo("#top") },
      { label: "Lompat ke Tentang Saya", cat: "Navigasi", run: () => jumpTo("#tentang") },
      { label: "Lompat ke Fokus & Layanan", cat: "Navigasi", run: () => jumpTo("#layanan") },
      { label: "Lompat ke Teknologi & Stack", cat: "Navigasi", run: () => jumpTo("#keahlian") },
      { label: "Lompat ke Sistem Produksi", cat: "Navigasi", run: () => jumpTo("#proyek") },
      { label: "Lompat ke Lab Eksperimen", cat: "Navigasi", run: () => jumpTo("#lab") },
      { label: "Lompat ke Kontak & Brief", cat: "Navigasi", run: () => jumpTo("#kontak") },
      ...DATA.projects.map((p) => ({
        label: `Buka Studi Kasus 3D: ${p.title}`,
        cat: p.category,
        run: () => APP.openCaseModal(p.id)
      })),
      { label: "Ganti Tema (Dark / Light)", cat: "Aksi", run: () => APP.toggleTheme() },
      { label: "Toggle Mode Animasi (GSAP + 3D)", cat: "Aksi", run: () => document.getElementById("motionToggle")?.click() },
      { label: "Buka Terminal Interaktif (>_)", cat: "Aksi", run: () => openTerminalFn() },
      { label: "Salin Email (infohanns@gmail.com)", cat: "Kontak", run: () => APP.copyToClipboard("infohanns@gmail.com", "Email") },
      { label: "Salin WhatsApp (0881-2125-819)", cat: "Kontak", run: () => APP.copyToClipboard("08812125819", "WhatsApp") },
      { label: "Buka GitHub Hannif1324", cat: "Eksternal", run: () => window.open("https://github.com/Hannif1324", "_blank", "noopener,noreferrer") },
      { label: "Chat WhatsApp Langsung", cat: "Eksternal", run: () => window.open("https://wa.me/628812125819", "_blank", "noopener,noreferrer") }
    ];

    const renderList = (query = "") => {
      const q = query.trim().toLowerCase();
      currentItems = q ? commands.filter((c) => `${c.label} ${c.cat}`.toLowerCase().includes(q)) : commands;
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
      pauseLenis();
      input.value = "";
      renderList("");
      setTimeout(() => input.focus(), 10);
    };
    const close = () => {
      backdrop.hidden = true;
      modal.hidden = true;
      resumeLenis();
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
   * @modified : 2026-12-28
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
        print("Perintah tersedia:\n  whoami      → profil singkat\n  stack       → arsitektur & tech stack inti\n  projects    → daftar 6 sistem produksi\n  open 01..06 → buka modal studi kasus 3D\n  contact     → email, WhatsApp & Instagram\n  theme       → ganti Dark / Light Mode\n  motion      → toggle GSAP + Three.js WebGL\n  clear       → bersihkan layar", "muted");
        return;
      }
      if (cmd === "whoami") {
        print("Hannif Risky Sutiyono Putra (@Hannif1324)\nFull-Stack Software Engineer · Product Builder\nEngine : GSAP 3.13 + Lenis + Three.js 0.174 WebGL\nLokasi : Kediri, Jawa Timur · Remote\nStatus : Terbuka untuk kerja, klien & kolaborasi komunitas", "ok");
        return;
      }
      if (cmd === "stack") {
        DATA.tiers.forEach((t) => print(`[${t.badge}] ${t.title}\n  ${t.items}`, "muted"));
        return;
      }
      if (cmd === "projects") {
        DATA.projects.forEach((p) => print(`${p.num} · ${p.title} (${p.status})\n   → ${p.flow}`, "muted"));
        print("Tip: ketik 'open 01' sampai 'open 06' untuk detail 3D lengkap.", "ok");
        return;
      }
      if (cmd.startsWith("open ")) {
        const num = cmd.replace("open", "").trim().padStart(2, "0");
        const found = DATA.projects.find((p) => p.num === num);
        if (found) {
          print(`Membuka studi kasus 3D ${found.num} · ${found.title}...`, "ok");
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

    const open = () => {
      if (output.childElementCount === 0) {
        print("Hannif1324 Portfolio Shell v3.0 (GSAP + Three.js) — siap!", "ok");
        print("Ketik 'help' atau klik tombol perintah cepat di atas.", "muted");
      }
      backdrop.hidden = false;
      modal.hidden = false;
      pauseLenis();
      setTimeout(() => input.focus(), 10);
    };
    const close = () => {
      backdrop.hidden = true;
      modal.hidden = true;
      resumeLenis();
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
   * @description : Menjalankan animasi CLI deploy one-shot pada kartu profil #tentang (ketik → download → tampil 1 per 1 → 200 OK). Hanya berjalan sekali saat masuk layar dan reset saat halaman di-reload.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initAboutDeployCli() {
    try {
      const card = document.getElementById("aboutCliCard");
      const statusEl = document.getElementById("cliStatus");
      const cmdEl = document.getElementById("cliCmdText");
      const progressRow = document.getElementById("cliProgressRow");
      const divider = card?.querySelector(".cli-divider");
      const pctEl = document.getElementById("cliPct");
      const bytesEl = document.getElementById("cliBytes");
      const rows = card ? Array.from(card.querySelectorAll(".cli-row")) : [];
      const foot = document.getElementById("cliFoot");

      if (!card || !statusEl || !cmdEl || !progressRow || !pctEl || !bytesEl || !rows.length || !foot) {
        return;
      }

      const fullCmd = cmdEl.dataset.cmd || cmdEl.textContent || "deploy --profile hanns --env=prod";
      const totalKB = 14.2;
      let started = false;
      let finished = false;
      let timers = [];
      let progressTween = null;
      let progressRaf = null;

      const setStatus = (label, mode) => {
        statusEl.textContent = label;
        statusEl.classList.remove("cli-card__status--idle", "cli-card__status--running", "cli-card__status--live");
        statusEl.classList.add(`cli-card__status--${mode}`);
      };

      const setProgress = (p) => {
        const clamped = Math.min(1, Math.max(0, p));
        card.style.setProperty("--cli-p", clamped.toFixed(4));
        pctEl.textContent = `${Math.round(clamped * 100)}%`;
        bytesEl.textContent = `(${(clamped * totalKB).toFixed(1)} KB)`;
      };

      const clearPending = () => {
        timers.forEach((id) => clearTimeout(id));
        timers = [];
        if (progressTween) {
          progressTween.kill();
          progressTween = null;
        }
        if (progressRaf !== null) {
          cancelAnimationFrame(progressRaf);
          progressRaf = null;
        }
      };

      const showInstantComplete = () => {
        clearPending();
        started = true;
        finished = true;
        card.classList.remove("is-armed", "is-typing");
        card.classList.add("is-complete");
        cmdEl.textContent = fullCmd;
        setProgress(1);
        progressRow.classList.add("is-shown");
        divider?.classList.add("is-shown");
        rows.forEach((r) => r.classList.add("is-shown"));
        foot.classList.add("is-shown");
        setStatus("LIVE", "live");
      };

      completeAboutCli = showInstantComplete;

      if (isMotionReduced()) {
        showInstantComplete();
        return;
      }

      // Arm once before scroll enter (keeps exact DOM height -> CLS = 0)
      card.classList.add("is-armed");
      card.classList.remove("is-typing", "is-complete");
      cmdEl.textContent = "";
      setProgress(0);
      setStatus("IDLE", "idle");

      const schedule = (fn, ms) => {
        const id = setTimeout(fn, ms);
        timers.push(id);
      };

      const runSequence = () => {
        if (started || finished) return;
        if (isMotionReduced()) {
          showInstantComplete();
          return;
        }
        started = true;
        setStatus("RUNNING", "running");
        card.classList.add("is-typing");

        // Phase 1: Typing command (~650ms)
        const charDelay = Math.max(16, Math.round(620 / Math.max(1, fullCmd.length)));
        for (let i = 1; i <= fullCmd.length; i++) {
          schedule(() => {
            if (finished) return;
            cmdEl.textContent = fullCmd.slice(0, i);
          }, i * charDelay);
        }

        const typeEnd = fullCmd.length * charDelay + 60;

        // Phase 2: Simulated manifest download progress (~580ms)
        schedule(() => {
          if (finished) return;
          progressRow.classList.add("is-shown");
          const durMs = 580;
          if (hasGSAP) {
            const state = { p: 0 };
            progressTween = window.gsap.to(state, {
              p: 1,
              duration: durMs / 1000,
              ease: "power2.out",
              onUpdate: () => {
                if (!finished) setProgress(state.p);
              },
              onComplete: () => {
                progressTween = null;
                if (!finished) setProgress(1);
              }
            });
          } else {
            const t0 = performance.now();
            const step = (now) => {
              if (finished) {
                progressRaf = null;
                return;
              }
              const t = Math.min(1, (now - t0) / durMs);
              const eased = 1 - Math.pow(1 - t, 2);
              setProgress(eased);
              if (t < 1) {
                progressRaf = requestAnimationFrame(step);
              } else {
                progressRaf = null;
              }
            };
            progressRaf = requestAnimationFrame(step);
          }
        }, typeEnd);

        // Phase 3: Reveal 5 profile lines 1-by-1 (~160ms stagger)
        const rowsStart = typeEnd + 620;
        schedule(() => {
          if (finished) return;
          if (progressTween) {
            progressTween.kill();
            progressTween = null;
          }
          if (progressRaf !== null) {
            cancelAnimationFrame(progressRaf);
            progressRaf = null;
          }
          progressRow.classList.add("is-shown");
          setProgress(1);
          divider?.classList.add("is-shown");
        }, rowsStart - 60);

        rows.forEach((row, idx) => {
          schedule(() => {
            if (finished) return;
            row.classList.add("is-shown");
          }, rowsStart + idx * 160);
        });

        // Phase 4: Mark deployed & stop all timers permanently until reload
        const finishAt = rowsStart + rows.length * 160 + 120;
        schedule(() => {
          cmdEl.textContent = fullCmd;
          progressRow.classList.add("is-shown");
          setProgress(1);
          divider?.classList.add("is-shown");
          rows.forEach((r) => r.classList.add("is-shown"));
          foot.classList.add("is-shown");
          card.classList.remove("is-armed", "is-typing");
          card.classList.add("is-complete");
          setStatus("LIVE", "live");
          finished = true;
          clearPending();
        }, finishAt);
      };

      if (hasScrollTrigger) {
        window.ScrollTrigger.create({
          trigger: card,
          start: "top 84%",
          once: true,
          onEnter: runSequence
        });
      } else if ("IntersectionObserver" in window) {
        const obs = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                obs.unobserve(card);
                runSequence();
              }
            });
          },
          { threshold: 0.2 }
        );
        obs.observe(card);
      } else {
        showInstantComplete();
      }
    } catch (err) {
      console.error("initAboutDeployCli gagal:", err);
      completeAboutCli?.();
    }
  }

  /**
   * @description : Inisialisasi seluruh sistem GSAP + Lenis + Three.js WebGL + interaksi.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function bootMotion() {
    initLenisAndTicker();
    initMotionToggle();
    initHeroFallbackCanvas();
    initRoleTyper();
    initScrollChoreography();
    initCounters();
    initAboutDeployCli();
    initPointerInteractions();
    initClickRipple();
    initServiceBlueprint();
    initTechInspector();
    initSplitHeadings();
    refreshHorizontalGallery(DATA.projects.length);

    const terminal = initMiniTerminal();
    initCommandPalette(terminal.open);

    // Connect Three.js ScrollTrigger morphing once module finishes loading
    if (window.HannsWebGL?.ready) {
      setupWebGLMorphScroll();
    } else if (window.HannsWebGL) {
      window.HannsWebGL.onReady = () => {
        canvasControl.pause();
        setupWebGLMorphScroll();
      };
    }

    // Recompute horizontal pin cleanly on desktop resize
    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        refreshHorizontalGallery(currentVisibleProjects);
      }, 220);
    }, { passive: true });
  }

  window.HannsMotion = {
    refreshHorizontalGallery,
    teardownHorizontalGallery,
    pauseLenis,
    resumeLenis,
    scrollToElement
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootMotion);
  } else {
    bootMotion();
  }
})();
