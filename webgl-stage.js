/* [AGENT-GENERATED]
Description : Three.js 0.174.0 WebGL stage (3-Act scroll-driven GPU particle morphing: Orbital Ring -> Fibonacci Network Globe -> 3-Tier Server Grid, plus interactive Mini 3D Architecture Nodes viewer inside Case Study Modal)
Created     : 2026-12-28
Modified    : 2026-12-28
Part of     : Hannif1324.github.io
*/

(function () {
  "use strict";

  const THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.174.0/build/three.module.min.js";

  let THREE = null;
  let bgState = null;
  let modalState = null;
  let paused = false;

  /**
   * @description : Mengecek apakah preferensi gerak minimal sedang aktif.
   * @returns {boolean} - True bila animasi WebGL harus dihentikan.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function isReducedMotion() {
    if (document.documentElement.getAttribute("data-motion") === "reduced") return true;
    return Boolean(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  /**
   * @description : Mengecek apakah browser saat ini memakai Light Mode.
   * @returns {boolean} - True jika data-theme="light".
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function isLightTheme() {
    return document.documentElement.getAttribute("data-theme") === "light";
  }

  /**
   * @description : Membuat geometri 3 bentuk untuk morphing 3 babak (Orbital Ring, Fibonacci Globe, 3-Tier Isometric Server Grid).
   * @param {number} count - Jumlah partikel total.
   * @param {boolean} isMobile - Penyesuaian posisi untuk viewport kecil.
   * @returns {{ ring: Float32Array, globe: Float32Array, grid: Float32Array, seeds: Float32Array, accents: Float32Array }}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function buildMorphBuffers(count, isMobile) {
    const ring = new Float32Array(count * 3);
    const globe = new Float32Array(count * 3);
    const grid = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    const accents = new Float32Array(count);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const offsetX = isMobile ? 0 : 1.55;
    const perLayer = Math.max(1, Math.floor(count / 3));
    const side = Math.ceil(Math.sqrt(perLayer));

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const rand = Math.random();
      seeds[i] = rand;
      accents[i] = rand > 0.86 ? 1.0 : rand < 0.22 ? 0.5 : 0.0;

      // State 1: Orbital Torus + Ambient Halo (Act 1 — Hero)
      if (i < count * 0.72) {
        const u = Math.random() * Math.PI * 2;
        const v = Math.random() * Math.PI * 2;
        const majorR = isMobile ? 1.8 : 2.35;
        const minorR = (0.14 + Math.random() * 0.42) * (isMobile ? 0.8 : 1.0);
        const rx = (majorR + minorR * Math.cos(v)) * Math.cos(u);
        const ry = (majorR + minorR * Math.cos(v)) * Math.sin(u);
        const rz = minorR * Math.sin(v);
        // Gentle tilt
        ring[i3] = rx + offsetX;
        ring[i3 + 1] = ry * 0.88 - rz * 0.35 + (isMobile ? -0.35 : 0.05);
        ring[i3 + 2] = rz * 0.88 + ry * 0.28;
      } else {
        // Wide sparse cosmic halo
        const theta = Math.random() * Math.PI * 2;
        const r = (isMobile ? 2.4 : 3.2) + Math.random() * 3.8;
        ring[i3] = Math.cos(theta) * r;
        ring[i3 + 1] = (Math.random() - 0.5) * 4.4;
        ring[i3 + 2] = -1.5 - Math.random() * 3.2;
      }

      // State 2: Fibonacci Network Globe (Act 2 — Tentang Saya & Layanan)
      const ny = 1 - (i / Math.max(1, count - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - ny * ny));
      const phi = goldenAngle * i;
      const globeR = isMobile ? 1.65 : 2.25;
      globe[i3] = Math.cos(phi) * rad * globeR + (isMobile ? 0 : 0.9);
      globe[i3 + 1] = ny * globeR;
      globe[i3 + 2] = Math.sin(phi) * rad * globeR;

      // State 3: Isometric 3-Tier Server/Architecture Lattice (Act 3 — Arsitektur & Proyek)
      const layer = Math.min(2, Math.floor(i / perLayer));
      const localIdx = i - layer * perLayer;
      const gx = localIdx % side;
      const gz = Math.floor(localIdx / side);
      const spanX = isMobile ? 4.4 : 6.4;
      const spanZ = isMobile ? 2.8 : 4.2;
      const nx = side > 1 ? gx / (side - 1) - 0.5 : 0;
      const nz = side > 1 ? gz / (side - 1) - 0.5 : 0;
      grid[i3] = nx * spanX;
      grid[i3 + 1] = (layer - 1) * 1.18 + Math.sin(nx * 4.0) * 0.08;
      grid[i3 + 2] = nz * spanZ;
    }

    return { ring, globe, grid, seeds, accents };
  }

  /**
   * @description : Membuat lengkungan data (QuadraticBezierCurve3) halus yang melingkupi Fibonacci Globe di Babak 2.
   * @param {boolean} isMobile - Penyesuaian posisi/radius mobile.
   * @returns {object} - Group Three.js berisi garis lengkung amber + material referensi.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function buildGlobeArcs(isMobile) {
    const group = new THREE.Group();
    const mat = new THREE.LineBasicMaterial({
      color: isLightTheme() ? 0xd97706 : 0xf59e0b,
      transparent: true,
      opacity: 0,
      depthWrite: false
    });

    const radius = isMobile ? 1.65 : 2.25;
    const offsetX = isMobile ? 0 : 0.9;
    const pairs = [
      [0.4, 0.2, 2.2, 1.3],
      [-0.8, 0.9, 1.1, 2.4],
      [1.4, -0.5, 3.8, 0.6],
      [-1.9, -0.4, 0.3, 1.6],
      [2.6, 0.7, 4.9, -0.6],
      [0.1, 1.9, 2.9, -0.9],
      [-0.4, -1.5, 2.0, 0.1],
      [3.2, 1.3, 5.6, 0.4]
    ];

    const spherePoint = (a, b, r) => new THREE.Vector3(
      r * Math.cos(b) * Math.cos(a),
      r * Math.sin(b),
      r * Math.cos(b) * Math.sin(a)
    );

    pairs.forEach(([a1, b1, a2, b2]) => {
      const p0 = spherePoint(a1, b1, radius);
      const p2 = spherePoint(a2, b2, radius);
      const mid = p0.clone().add(p2).multiplyScalar(0.5).normalize().multiplyScalar(radius * 1.38);
      const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
      const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(32));
      group.add(new THREE.Line(geo, mat));
    });

    group.position.x = offsetX;
    return { group, mat };
  }

  /**
   * @description : Menginisialisasi latar belakang 3D Three.js fixed (#webglBg) dengan 1 draw call shader partikel.
   * @returns {boolean} - True jika WebGL berhasil dijalankan.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function initBgStage() {
    const canvas = document.getElementById("webglBg");
    if (!canvas || !THREE) return false;

    try {
      const isMobile = window.innerWidth < 768;
      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
      renderer.setSize(window.innerWidth, window.innerHeight, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 100);
      camera.position.set(0, 0, isMobile ? 6.6 : 6.2);

      const count = isMobile ? 680 : 1850;
      const buffers = buildMorphBuffers(count, isMobile);

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(buffers.ring, 3));
      geometry.setAttribute("aTarget1", new THREE.BufferAttribute(buffers.globe, 3));
      geometry.setAttribute("aTarget2", new THREE.BufferAttribute(buffers.grid, 3));
      geometry.setAttribute("aSeed", new THREE.BufferAttribute(buffers.seeds, 1));
      geometry.setAttribute("aAccent", new THREE.BufferAttribute(buffers.accents, 1));

      const uniforms = {
        uTime: { value: 0 },
        uMorph1: { value: 0 },
        uMorph2: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2) },
        uMouse: { value: new THREE.Vector2(0, 0) },
        uIsLight: { value: isLightTheme() ? 1.0 : 0.0 }
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: isLightTheme() ? THREE.NormalBlending : THREE.AdditiveBlending,
        vertexShader: `
          attribute vec3 aTarget1;
          attribute vec3 aTarget2;
          attribute float aSeed;
          attribute float aAccent;

          uniform float uTime;
          uniform float uMorph1;
          uniform float uMorph2;
          uniform float uPixelRatio;
          uniform vec2 uMouse;

          varying float vAccent;
          varying float vAlpha;

          void main() {
            float m1 = smoothstep(0.0, 1.0, uMorph1);
            float m2 = smoothstep(0.0, 1.0, uMorph2);

            vec3 pos = mix(position, aTarget1, m1);
            pos = mix(pos, aTarget2, m2);

            // Subtle breathing drift per particle
            float drift = 0.04 + 0.04 * (1.0 - m2 * 0.5);
            pos.x += sin(uTime * 0.55 + aSeed * 18.0) * drift;
            pos.y += cos(uTime * 0.45 + aSeed * 14.0) * drift;

            // Gentle pointer parallax
            pos.x += uMouse.x * (0.28 + aSeed * 0.25);
            pos.y += uMouse.y * (0.18 + aSeed * 0.2);

            // Subtle isometric tilt during Act 3 (3-Tier Server Grid)
            float tilt = m2 * 0.52;
            float cy = cos(tilt);
            float sy = sin(tilt);
            float yRot = pos.y * cy - pos.z * sy;
            float zRot = pos.y * sy + pos.z * cy;
            pos.y = yRot;
            pos.z = zRot;

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;

            float baseSize = (18.0 + aSeed * 16.0) * uPixelRatio;
            gl_PointSize = clamp(baseSize / max(1.0, -mvPosition.z), 1.5, 9.5);

            vAccent = aAccent;
            vAlpha = 0.42 + aSeed * 0.42;
          }
        `,
        fragmentShader: `
          uniform float uIsLight;
          varying float vAccent;
          varying float vAlpha;

          void main() {
            vec2 c = gl_PointCoord - vec2(0.5);
            float dist = length(c);
            if (dist > 0.5) discard;

            float strength = smoothstep(0.5, 0.05, dist);
            vec3 amberDark = vec3(0.96, 0.62, 0.05);
            vec3 brightDark = vec3(1.0, 0.78, 0.28);
            vec3 emeraldDark = vec3(0.06, 0.73, 0.51);

            vec3 amberLight = vec3(0.75, 0.35, 0.02);
            vec3 deepLight = vec3(0.18, 0.24, 0.33);
            vec3 emeraldLight = vec3(0.02, 0.52, 0.36);

            vec3 colDark = mix(amberDark, brightDark, smoothstep(0.2, 0.6, vAccent));
            colDark = mix(colDark, emeraldDark, step(0.9, vAccent));

            vec3 colLight = mix(amberLight, deepLight, smoothstep(0.2, 0.6, vAccent));
            colLight = mix(colLight, emeraldLight, step(0.9, vAccent));

            vec3 col = mix(colDark, colLight, uIsLight);
            float alphaScale = mix(0.68, 0.36, uIsLight);
            gl_FragColor = vec4(col, strength * vAlpha * alphaScale);
          }
        `
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const arcs = buildGlobeArcs(isMobile);
      scene.add(arcs.group);

      const targetMouse = { x: 0, y: 0 };

      const onResize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const mob = w < 768;
        camera.aspect = w / Math.max(1, h);
        camera.position.z = mob ? 6.6 : 6.2;
        camera.updateProjectionMatrix();
        const pr = Math.min(window.devicePixelRatio || 1, mob ? 1.5 : 2);
        renderer.setPixelRatio(pr);
        renderer.setSize(w, h, false);
        uniforms.uPixelRatio.value = pr;
      };
      window.addEventListener("resize", onResize, { passive: true });

      bgState = {
        renderer,
        scene,
        camera,
        points,
        arcs,
        material,
        uniforms,
        targetMouse
      };

      // Hide fallback 2D hero canvas when WebGL initializes cleanly
      const fallbackCanvas = document.getElementById("heroCanvas");
      if (fallbackCanvas) fallbackCanvas.style.display = "none";

      // Initial render frame
      renderFrame(0);
      return true;
    } catch (err) {
      console.warn("WebGL background fallback ke canvas 2D:", err);
      return false;
    }
  }

  /**
   * @description : Merender satu frame panggung WebGL latar belakang (dipanggil oleh GSAP ticker terpusat).
   * @param {number} elapsedSec - Waktu berjalan dalam detik.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function renderFrame(elapsedSec) {
    if (!bgState || paused || document.hidden || isReducedMotion()) return;
    const { renderer, scene, camera, points, arcs, uniforms, targetMouse } = bgState;

    uniforms.uTime.value = elapsedSec;
    uniforms.uMouse.value.x += (targetMouse.x - uniforms.uMouse.value.x) * 0.06;
    uniforms.uMouse.value.y += (targetMouse.y - uniforms.uMouse.value.y) * 0.06;

    // Gentle orbital rotation strongest in Act 1 & Act 2, subtler in Act 3
    const m2 = uniforms.uMorph2.value;
    const rotY = elapsedSec * 0.09 * (1 - m2 * 0.55) + uniforms.uMouse.value.x * 0.14;
    points.rotation.y = rotY;
    arcs.group.rotation.y = rotY;

    // Show globe arcs cleanly during Act 2 (Fibonacci Network Globe)
    const arcVis = Math.max(0, Math.min(1, (uniforms.uMorph1.value - 0.25) * 1.5)) *
      Math.max(0, Math.min(1, 1 - (m2 - 0.1) * 1.4));
    arcs.mat.opacity = arcVis * (isLightTheme() ? 0.24 : 0.34);
    arcs.group.visible = arcVis > 0.02;

    renderer.render(scene, camera);
  }

  /**
   * @description : Menyelaraskan warna shader WebGL saat tema Dark/Light diganti.
   * @param {string} theme - 'dark' atau 'light'.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function setTheme(theme) {
    if (!bgState || !THREE) return;
    const light = theme === "light";
    bgState.uniforms.uIsLight.value = light ? 1.0 : 0.0;
    bgState.material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    bgState.material.needsUpdate = true;
    bgState.arcs.mat.color.setHex(light ? 0xd97706 : 0xf59e0b);
    renderFrame(bgState.uniforms.uTime.value);
  }

  /**
   * @description : Memperbarui posisi pointer ternormalisasi (-1..1) untuk parallax WebGL.
   * @param {number} nx - Posisi horizontal ternormalisasi.
   * @param {number} ny - Posisi vertikal ternormalisasi.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function setMouse(nx, ny) {
    if (!bgState) return;
    bgState.targetMouse.x = nx;
    bgState.targetMouse.y = ny;
  }

  /**
   * @description : Menghentikan render WebGL (dipanggil oleh Mode Tenang).
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function pause() {
    paused = true;
    if (bgState) bgState.renderer.clear();
  }

  /**
   * @description : Melanjutkan render WebGL saat Mode Tenang dimatikan.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function resume() {
    paused = false;
    if (bgState) renderFrame(bgState.uniforms.uTime.value || 0);
  }

  /**
   * @description : Membongkar Mini 3D Architecture Viewer di modal studi kasus agar bebas kebocoran memori GPU.
   * @returns {void}
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function disposeModalScene() {
    if (!modalState) return;
    if (modalState.rafId) cancelAnimationFrame(modalState.rafId);
    if (modalState.cleanupEvents) modalState.cleanupEvents();

    modalState.scene.traverse((obj) => {
      if (obj.geometry && typeof obj.geometry.dispose === "function") {
        obj.geometry.dispose();
      }
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => {
          if (m && typeof m.dispose === "function") m.dispose();
        });
      }
    });

    try {
      modalState.renderer.dispose();
      modalState.renderer.forceContextLoss();
    } catch (e) {
      // safe cleanup ignore
    }
    if (modalState.labelsEl) modalState.labelsEl.innerHTML = "";
    modalState = null;
  }

  /**
   * @description : Merender Mini 3D Interactive Architecture Viewer di dalam modal studi kasus (drag untuk putar).
   * @param {HTMLElement} wrapEl - Elemen container .arch3d-stage.
   * @param {object} project - Data proyek dengan properti nodes3d.
   * @returns {boolean} - True jika 3D viewer berhasil dimuat.
   * @throws {never}
   * @author : Gemini Agent
   * @modified : 2026-12-28
   */
  function mountModalScene(wrapEl, project) {
    disposeModalScene();
    if (!wrapEl || !THREE || !project || !Array.isArray(project.nodes3d) || project.nodes3d.length < 2) {
      return false;
    }
    if (window.innerWidth < 640 || isReducedMotion()) {
      return false;
    }

    const canvas = wrapEl.querySelector("canvas");
    const labelsEl = wrapEl.querySelector(".arch3d-labels");
    if (!canvas || !labelsEl) return false;

    try {
      wrapEl.hidden = false;
      const width = Math.max(320, wrapEl.clientWidth || 620);
      const height = Math.max(190, wrapEl.clientHeight || 210);

      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height, false);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 40);
      camera.position.set(0, 0.35, 5.5);

      const root = new THREE.Group();
      scene.add(root);

      // Subtle architectural lights
      scene.add(new THREE.AmbientLight(0xffffff, isLightTheme() ? 0.9 : 0.55));
      const key = new THREE.PointLight(0xf59e0b, 18, 20);
      key.position.set(2, 4, 4);
      scene.add(key);

      const nodes = project.nodes3d;
      const span = Math.min(5.6, (nodes.length - 1) * 1.62);
      const positions = [];
      const nodeMeshes = [];
      const labelEls = [];
      labelsEl.innerHTML = "";

      nodes.forEach((n, idx) => {
        const t = nodes.length > 1 ? idx / (nodes.length - 1) - 0.5 : 0;
        const pos = new THREE.Vector3(t * span, (idx % 2 === 0 ? 0.18 : -0.18), Math.abs(t) * -0.25);
        positions.push(pos);

        const colorHex = new THREE.Color(n.color || "#F59E0B");
        const boxGeo = new THREE.BoxGeometry(0.68, 0.68, 0.68);
        const boxMat = new THREE.MeshStandardMaterial({
          color: colorHex,
          transparent: true,
          opacity: isLightTheme() ? 0.22 : 0.18,
          roughness: 0.25,
          metalness: 0.4
        });
        const mesh = new THREE.Mesh(boxGeo, boxMat);
        mesh.position.copy(pos);

        const edges = new THREE.EdgesGeometry(boxGeo);
        const lineMat = new THREE.LineBasicMaterial({ color: colorHex, transparent: true, opacity: 0.95 });
        mesh.add(new THREE.LineSegments(edges, lineMat));

        const core = new THREE.Mesh(
          new THREE.OctahedronGeometry(0.14, 0),
          new THREE.MeshBasicMaterial({ color: colorHex })
        );
        mesh.add(core);

        root.add(mesh);
        nodeMeshes.push({ mesh, core, pos });

        // Crisp HTML label chip projected each frame
        const lbl = document.createElement("span");
        lbl.className = "arch3d-label";
        lbl.style.setProperty("--node-color", n.color || "#F59E0B");
        lbl.innerHTML = `<b>${n.label}</b><small>${n.sub || ""}</small>`;
        labelsEl.appendChild(lbl);
        labelEls.push(lbl);
      });

      // Curved amber tubes + moving data packet spheres
      const packets = [];
      for (let i = 0; i < positions.length - 1; i++) {
        const p0 = positions[i];
        const p2 = positions[i + 1];
        const mid = p0.clone().add(p2).multiplyScalar(0.5);
        mid.y += 0.42;
        const curve = new THREE.QuadraticBezierCurve3(p0, mid, p2);
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 24, 0.018, 6, false),
          new THREE.MeshBasicMaterial({
            color: isLightTheme() ? 0xd97706 : 0xf59e0b,
            transparent: true,
            opacity: 0.55
          })
        );
        root.add(tube);

        const pkt = new THREE.Mesh(
          new THREE.SphereGeometry(0.065, 10, 10),
          new THREE.MeshBasicMaterial({ color: isLightTheme() ? 0xb45309 : 0xffb020 })
        );
        root.add(pkt);
        packets.push({ curve, mesh: pkt, offset: i * 0.24 });
      }

      // Pointer drag orbit
      let dragging = false;
      let startX = 0;
      let startY = 0;
      let targetRotY = 0;
      let targetRotX = 0.08;

      const onDown = (e) => {
        dragging = true;
        startX = e.clientX;
        startY = e.clientY;
        wrapEl.style.cursor = "grabbing";
      };
      const onMove = (e) => {
        if (!dragging) return;
        targetRotY += (e.clientX - startX) * 0.008;
        targetRotX = Math.max(-0.45, Math.min(0.55, targetRotX + (e.clientY - startY) * 0.006));
        startX = e.clientX;
        startY = e.clientY;
      };
      const onUp = () => {
        dragging = false;
        wrapEl.style.cursor = "grab";
      };

      wrapEl.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);

      const proj = new THREE.Vector3();
      const t0 = performance.now();
      let rafId = null;

      const tick = (now) => {
        const t = (now - t0) * 0.001;
        if (!dragging) {
          targetRotY = Math.sin(t * 0.35) * 0.22;
        }
        root.rotation.y += (targetRotY - root.rotation.y) * 0.08;
        root.rotation.x += (targetRotX - root.rotation.x) * 0.08;

        nodeMeshes.forEach(({ mesh, core }, i) => {
          mesh.rotation.y = t * 0.35 + i * 0.5;
          mesh.position.y = positions[i].y + Math.sin(t * 1.4 + i * 0.9) * 0.06;
          core.rotation.x = -t * 1.1;
        });

        packets.forEach(({ curve, mesh, offset }) => {
          const u = (t * 0.42 + offset) % 1;
          mesh.position.copy(curve.getPointAt(u));
        });

        root.updateMatrixWorld(true);
        nodeMeshes.forEach(({ mesh }, i) => {
          proj.setFromMatrixPosition(mesh.matrixWorld);
          const above = i % 2 === 0;
          proj.y += above ? 0.54 : -0.54;
          proj.project(camera);
          const lx = (proj.x * 0.5 + 0.5) * width;
          const ly = (-proj.y * 0.5 + 0.5) * height;
          labelEls[i].style.left = `${lx.toFixed(1)}px`;
          labelEls[i].style.top = `${ly.toFixed(1)}px`;
          labelEls[i].style.transform = above ? "translate(-50%, -100%)" : "translate(-50%, 0%)";
        });

        renderer.render(scene, camera);
        rafId = requestAnimationFrame(tick);
        if (modalState) modalState.rafId = rafId;
      };

      modalState = {
        renderer,
        scene,
        labelsEl,
        rafId: requestAnimationFrame(tick),
        cleanupEvents: () => {
          wrapEl.removeEventListener("pointerdown", onDown);
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        }
      };

      return true;
    } catch (err) {
      console.warn("Mini 3D Architecture Viewer dilewati:", err);
      wrapEl.hidden = true;
      return false;
    }
  }

  const readyPromise = (async () => {
    try {
      THREE = await import(THREE_CDN);
      const ok = initBgStage();
      window.HannsWebGL.ready = ok;
      if (ok && typeof window.HannsWebGL.onReady === "function") {
        window.HannsWebGL.onReady();
      }
      return ok;
    } catch (err) {
      console.warn("Three.js CDN tidak termuat; fallback ke canvas 2D.", err);
      window.HannsWebGL.ready = false;
      return false;
    }
  })();

  window.HannsWebGL = {
    ready: false,
    readyPromise,
    onReady: null,
    getUniforms: () => (bgState ? bgState.uniforms : null),
    renderFrame,
    setTheme,
    setMouse,
    pause,
    resume,
    mountModalScene,
    disposeModalScene
  };
})();
