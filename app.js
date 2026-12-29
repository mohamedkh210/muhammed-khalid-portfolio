/* ==========================================================================
   PORTFOLIO INTERACTIVITY — MUHAMMED KHALID ABD ELRASOUL
   ========================================================================== */

(function () {
  const DATA = window.PORTFOLIO_DATA;

  // --------------------------------------------------------------------------
  // 1. THEME TOGGLE (Concrete Dark <-> Swiss Drafting Light)
  // --------------------------------------------------------------------------
  const themeBtn = document.getElementById("themeToggle");
  function updateThemeBtn() {
    const isLight = document.documentElement.classList.contains("light");
    themeBtn.textContent = isLight ? "☾ Dark" : "☀ Light";
  }
  themeBtn.addEventListener("click", () => {
    document.documentElement.classList.toggle("light");
    updateThemeBtn();
    drawPowerCanvas();
  });
  updateThemeBtn();

  // --------------------------------------------------------------------------
  // 2. HERO INTERACTIVE ENERGIZED POWER FLOW CANVAS
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("powerCanvas");
  const ctx = canvas.getContext("2d");
  const powerHint = document.getElementById("powerHint");
  const pauseBtn = document.getElementById("pauseMotionBtn");
  let motionPaused = false;
  let animT = 0;
  let hoveredNode = null;

  const nodes = [
    { id: "mv", x: 95, y: 62, w: 120, h: 42, title: "13.8kV UTILITY", sub: "3-Way RMU", target: "#projects", hint: "SDAIA & Qiddiya MV Infrastructure -> Projects" },
    { id: "tx", x: 270, y: 62, w: 130, h: 42, title: "2×1500 kVA TX", sub: "13.8/0.4kV 60Hz", target: "#lab", hint: "Live Transformer & Feeder Calculator -> Lab" },
    { id: "gen", x: 445, y: 62, w: 118, h: 42, title: "1250 kVA GEN", sub: "NFPA 110 Backup", target: "#projects", hint: "Living Heritage Generator Room -> Projects" },
    { id: "lv", x: 185, y: 162, w: 148, h: 44, title: "MAIN LV SWITCHGEAR", sub: "MLVSB + ATS / BMS", target: "#projects", hint: "Revit 3D LV Switchgear Plantrooms -> Projects" },
    { id: "ups", x: 385, y: 162, w: 140, h: 44, title: "UPS & CBS 90m", sub: "Life Safety / ICT", target: "#capabilities", hint: "CBS Emergency & UPS Design -> Capabilities" },
    { id: "rcp", x: 110, y: 256, w: 136, h: 40, title: "RCP & FLOODLIGHT", sub: "DIALux / ASHRAE", target: "#projects", hint: "Diriyah 758 kW DIALux Study -> Projects" },
    { id: "elv", x: 275, y: 256, w: 130, h: 40, title: "ELV / ICT / KNX", sub: "CCTV • PAVA • BMS", target: "#experience", hint: "Certified KNX & ELV Delivery -> Experience" },
    { id: "auto", x: 440, y: 256, w: 134, h: 40, title: "BIM SCRIPTS", sub: "Dynamo & Revit", target: "#scripts", hint: "Watch Automation Scripts -> Scripts Lab" }
  ];

  const edges = [
    ["mv", "tx"], ["tx", "lv"], ["gen", "lv"], ["gen", "ups"],
    ["lv", "ups"], ["lv", "rcp"], ["lv", "elv"], ["ups", "elv"], ["elv", "auto"]
  ];

  function getNode(id) { return nodes.find(n => n.id === id); }

  function drawPowerCanvas() {
    const isLight = document.documentElement.classList.contains("light");
    const bg = isLight ? "#F3F2FA" : "#0D0C14";
    const card = isLight ? "#FFFFFF" : "#151324";
    const border = isLight ? "#C7C1E5" : "#2D294A";
    const text = isLight ? "#0F172A" : "#F1F5F9";
    const muted = isLight ? "#475569" : "#94A3B8";
    const accent = isLight ? "#0284C7" : "#22D3EE";
    const violet = isLight ? "#7C3AED" : "#8B5CF6";
    const ok = isLight ? "#059669" : "#10B981";

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Parametric isometric-style schematic grid
    ctx.strokeStyle = isLight ? "rgba(2,132,199,0.08)" : "rgba(34,211,238,0.07)";
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 27) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, canvas.height); ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 27) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke();
    }

    // Draw edges + energized current pulses
    edges.forEach(([aId, bId], idx) => {
      const a = getNode(aId);
      const b = getNode(bId);
      const isHot = hoveredNode && (hoveredNode.id === aId || hoveredNode.id === bId);
      ctx.strokeStyle = isHot ? accent : border;
      ctx.lineWidth = isHot ? 2.4 : 1.5;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      // Animated pulse dot
      const prog = ((animT * 0.008) + idx * 0.17) % 1;
      const px = a.x + (b.x - a.x) * prog;
      const py = a.y + (b.y - a.y) * prog;
      ctx.fillStyle = idx % 3 === 0 ? ok : (idx % 2 === 0 ? accent : violet);
      ctx.beginPath();
      ctx.arc(px, py, isHot ? 4 : 2.8, 0, Math.PI * 2);
      ctx.fill();
    });

    // Draw nodes
    nodes.forEach(n => {
      const active = hoveredNode && hoveredNode.id === n.id;
      const rx = n.x - n.w / 2;
      const ry = n.y - n.h / 2;
      ctx.fillStyle = card;
      ctx.strokeStyle = active ? accent : border;
      ctx.lineWidth = active ? 2 : 1.2;
      ctx.beginPath();
      ctx.roundRect(rx, ry, n.w, n.h, 8);
      ctx.fill();
      ctx.stroke();

      // Left node strip
      ctx.fillStyle = active ? accent : (n.id === "ups" || n.id === "auto" ? ok : (n.id === "tx" || n.id === "elv" ? violet : accent));
      ctx.fillRect(rx + 6, ry + 6, 4, n.h - 12);

      ctx.fillStyle = text;
      ctx.font = "700 10.5px Consolas, monospace";
      ctx.textAlign = "left";
      ctx.fillText(n.title, rx + 16, ry + 18);

      ctx.fillStyle = muted;
      ctx.font = "500 9.5px 'Segoe UI', sans-serif";
      ctx.fillText(n.sub, rx + 16, ry + 32);
    });
  }

  function tick() {
    if (!motionPaused) animT++;
    drawPowerCanvas();
    requestAnimationFrame(tick);
  }
  tick();

  function canvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) * (canvas.width / rect.width),
      y: (e.clientY - rect.top) * (canvas.height / rect.height)
    };
  }
  canvas.addEventListener("mousemove", e => {
    const { x, y } = canvasCoords(e);
    hoveredNode = nodes.find(n => Math.abs(x - n.x) <= n.w / 2 && Math.abs(y - n.y) <= n.h / 2) || null;
    canvas.style.cursor = hoveredNode ? "pointer" : "default";
    powerHint.textContent = hoveredNode ? hoveredNode.hint : "Click any energized node to jump to that discipline";
  });
  canvas.addEventListener("mouseleave", () => {
    hoveredNode = null;
    powerHint.textContent = "Click any energized node to jump to that discipline";
  });
  canvas.addEventListener("click", () => {
    if (hoveredNode) {
      const el = document.querySelector(hoveredNode.target);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  });
  pauseBtn.addEventListener("click", () => {
    motionPaused = !motionPaused;
    pauseBtn.textContent = motionPaused ? "Resume motion" : "Pause motion";
  });

  // --------------------------------------------------------------------------
  // 3. PROJECTS MASTER-DETAIL + LIGHTBOX
  // --------------------------------------------------------------------------
  let activeFilter = "all";
  let activeProjectId = DATA.projects[0].id;
  let activeImgIdx = 0;

  const listEl = document.getElementById("projectList");
  const detailEl = document.getElementById("projectDetail");
  const filterBtns = document.querySelectorAll(".filter-btn");

  function getFilteredProjects() {
    if (activeFilter === "all") return DATA.projects;
    return DATA.projects.filter(p => p.tags.includes(activeFilter));
  }

  function renderProjectList() {
    const items = getFilteredProjects();
    if (!items.some(p => p.id === activeProjectId) && items.length) {
      activeProjectId = items[0].id;
      activeImgIdx = 0;
    }
    listEl.innerHTML = items.map(p => `
      <button class="project-item ${p.id === activeProjectId ? "active" : ""}" data-id="${p.id}">
        <div class="project-item-top">
          <span>${p.code} // ${p.lod}</span>
          <span>${p.images.length ? `📷 ${p.images.length}` : "DOC"}</span>
        </div>
        <div class="project-item-name">${p.name}</div>
        <div class="project-item-sub">${p.location} • ${p.keyMetric}</div>
      </button>
    `).join("");

    listEl.querySelectorAll(".project-item").forEach(btn => {
      btn.addEventListener("click", () => {
        activeProjectId = btn.dataset.id;
        activeImgIdx = 0;
        renderProjectList();
        renderProjectDetail();
      });
    });
  }

  function renderProjectDetail() {
    const p = DATA.projects.find(x => x.id === activeProjectId) || DATA.projects[0];
    const hasImgs = p.images && p.images.length > 0;
    const currentImg = hasImgs ? p.images[Math.min(activeImgIdx, p.images.length - 1)] : null;

    const visualStage = hasImgs ? `
      <div class="sheet-stage">
        <img id="activeProjImg" src="${currentImg.src}" alt="${p.name}" />
        <span class="zoom-hint">Click sheet to zoom ⤢</span>
        <span class="sheet-caption">${currentImg.caption}</span>
      </div>
      ${p.images.length > 1 ? `
        <div class="thumb-strip">
          ${p.images.map((im, i) => `
            <button class="thumb-btn ${i === activeImgIdx ? "active" : ""}" data-idx="${i}" title="${im.caption}">
              <img src="${im.src}" alt="${im.caption}" />
            </button>
          `).join("")}
        </div>
      ` : ""}
    ` : `
      <div class="sheet-stage" style="background:var(--bg-elevated);min-height:220px;padding:28px;text-align:center;">
        <div>
          <div class="mono" style="color:var(--accent);font-size:12px;font-weight:700;margin-bottom:6px;">${p.code} // ${p.lod}</div>
          <div style="font-size:20px;font-weight:800;margin-bottom:6px;">${p.name}</div>
          <div style="font-size:13px;color:var(--text-muted);max-width:460px;margin:0 auto;">${p.summary}</div>
        </div>
      </div>
    `;

    detailEl.innerHTML = `
      ${visualStage}
      <div class="project-body">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-start;gap:10px;">
          <div>
            <div class="mono" style="font-size:11.5px;color:var(--accent);font-weight:700;">${p.code} • ${p.location}</div>
            <h3 style="margin:4px 0 0;font-size:22px;">${p.name}</h3>
          </div>
          <span class="tag tag-accent">${p.keyMetric}</span>
        </div>

        <p style="color:var(--text-muted);font-size:14px;margin:10px 0 0;">${p.summary}</p>

        <div class="project-meta-grid">
          <div class="meta-cell">
            <div class="meta-cell-k">Consultants</div>
            <div class="meta-cell-v">${p.consultants}</div>
          </div>
          <div class="meta-cell">
            <div class="meta-cell-k">Main Contractor</div>
            <div class="meta-cell-v">${p.contractor}</div>
          </div>
          <div class="meta-cell">
            <div class="meta-cell-k">Delivery Scope</div>
            <div class="meta-cell-v">${p.lod}</div>
          </div>
        </div>

        <ul class="project-bullets">
          ${p.bullets.map(b => `<li>${b}</li>`).join("")}
        </ul>

        <div class="tag-list">
          ${p.systems.map(s => `<span class="tag">${s}</span>`).join("")}
        </div>
      </div>
    `;

    detailEl.querySelectorAll(".thumb-btn").forEach(tb => {
      tb.addEventListener("click", () => {
        activeImgIdx = Number(tb.dataset.idx);
        renderProjectDetail();
      });
    });

    const mainImg = document.getElementById("activeProjImg");
    if (mainImg && currentImg) {
      mainImg.addEventListener("click", () => openLightbox(currentImg.src, `${p.name} — ${currentImg.caption}`));
    }
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeFilter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle("active", b === btn));
      renderProjectList();
      renderProjectDetail();
    });
  });

  renderProjectList();
  renderProjectDetail();

  // Lightbox
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxCaption.textContent = caption;
    lightboxModal.classList.add("open");
  }
  lightboxModal.addEventListener("click", () => lightboxModal.classList.remove("open"));

  // --------------------------------------------------------------------------
  // 4. MANUAL VS SCRIPT SIMULATOR + SCRIPT CARDS
  // --------------------------------------------------------------------------
  const manualGrid = document.getElementById("manualGrid");
  const scriptGrid = document.getElementById("scriptGrid");
  const manualCnt = document.getElementById("simManualCount");
  const scriptCnt = document.getElementById("simScriptCount");
  const TOTAL_FX = 48;
  let simTimerM = null;
  let simTimerS = null;

  function buildSimGrids() {
    manualGrid.innerHTML = Array.from({ length: TOTAL_FX }, () => `<div class="fx-cell"></div>`).join("");
    scriptGrid.innerHTML = Array.from({ length: TOTAL_FX }, () => `<div class="fx-cell"></div>`).join("");
  }
  function runSimulation() {
    clearInterval(simTimerM);
    clearInterval(simTimerS);
    buildSimGrids();
    const mCells = manualGrid.querySelectorAll(".fx-cell");
    const sCells = scriptGrid.querySelectorAll(".fx-cell");
    let m = 0, s = 0;
    manualCnt.textContent = `0 / ${TOTAL_FX}`;
    scriptCnt.textContent = `0 / ${TOTAL_FX}`;

    simTimerS = setInterval(() => {
      for (let k = 0; k < 6 && s < TOTAL_FX; k++) {
        sCells[s].classList.add("done-script");
        s++;
      }
      scriptCnt.textContent = `${s} / ${TOTAL_FX} ✓`;
      if (s >= TOTAL_FX) clearInterval(simTimerS);
    }, 55);

    simTimerM = setInterval(() => {
      if (m < TOTAL_FX) {
        mCells[m].classList.add("done-manual");
        m++;
        manualCnt.textContent = `${m} / ${TOTAL_FX}`;
      } else {
        clearInterval(simTimerM);
      }
    }, 150);
  }
  document.getElementById("runSimBtn").addEventListener("click", runSimulation);
  buildSimGrids();
  setTimeout(runSimulation, 600);

  // Render Script Cards
  const scriptsGridEl = document.getElementById("scriptsGrid");
  scriptsGridEl.innerHTML = DATA.scripts.map(sc => `
    <article class="script-card" data-script="${sc.id}">
      <div class="script-media" id="media-${sc.id}">
        <div class="mono" style="font-size:10.5px;color:#A39E93;margin-bottom:8px;">${sc.category}</div>
        <button class="play-badge" data-play="${sc.id}">▶ ${sc.video ? "Play Video Demo" : "Preview Workflow"}</button>
        <div class="mono" style="font-size:10px;color:#736E64;margin-top:10px;">
          ${sc.video ? "MP4 Demo Ready" : "Interactive Simulation Ready"}
        </div>
      </div>
      <div class="script-body">
        <div>
          <h4>${sc.title}</h4>
          <p>${sc.desc}</p>
        </div>
        <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:11px;padding-top:8px;border-top:1px solid var(--border);">
          <span style="color:var(--text-dim);">Manual: ${sc.timeManual}</span>
          <span style="color:var(--ok);font-weight:700;">Script: ${sc.timeScript}</span>
        </div>
      </div>
    </article>
  `).join("");

  scriptsGridEl.querySelectorAll("[data-play]").forEach(btn => {
    btn.addEventListener("click", () => {
      const sc = DATA.scripts.find(x => x.id === btn.dataset.play);
      const wrap = document.getElementById(`media-${sc.id}`);
      if (sc.video) {
        wrap.innerHTML = `<video src="${sc.video}" controls autoplay playsinline></video>`;
      } else {
        wrap.innerHTML = `
          <div class="mono" style="font-size:11px;color:#10B981;text-align:left;width:100%;line-height:1.6;">
            <div>&gt; Running: <strong>${sc.title}</strong></div>
            <div>&gt; Scanning Revit/BIM elements... OK</div>
            <div>&gt; Applying QA rules &amp; syncing... 100%</div>
            <div style="color:#F59E0B;">&gt; Completed in ${sc.timeScript} (vs ${sc.timeManual})</div>
          </div>
        `;
      }
    });
  });

  // --------------------------------------------------------------------------
  // 5. LIVE INTERACTIVE ELECTRICAL LAB (IEC / SEC Formulas + Live SVG SLD)
  // --------------------------------------------------------------------------
  const inLoad = document.getElementById("inLoad");
  const inLength = document.getElementById("inLength");
  const inPf = document.getElementById("inPf");
  const inVolt = document.getElementById("inVolt");

  function updateLab() {
    const kva = Number(inLoad.value);
    const len = Number(inLength.value);
    const pf = Number(inPf.value);
    const volt = Number(inVolt.value);

    document.getElementById("valLoad").textContent = `${kva} kVA`;
    document.getElementById("valLength").textContent = `${len} m`;
    document.getElementById("valPf").textContent = pf.toFixed(2);
    document.getElementById("valVolt").textContent = volt === 400 ? "400V / 60Hz (SEC)" : "380V / 50Hz (IEC)";

    // Full-load current Ib = S / (sqrt(3) * V)
    const ib = (kva * 1000) / (Math.sqrt(3) * volt);

    // Standard Breaker Rating (1.25x Ib)
    const breakers = [160, 250, 400, 630, 800, 1000, 1250, 1600, 2000, 2500, 3200, 4000, 5000];
    const breaker = breakers.find(b => b >= ib * 1.15) || 5000;

    // Transformer selection keeping loading <= 80%
    let txLabel = "1×500 kVA";
    let txCap = 500;
    if (kva <= 400) { txLabel = "1×500 kVA"; txCap = 500; }
    else if (kva <= 800) { txLabel = "1×1000 kVA"; txCap = 1000; }
    else if (kva <= 1200) { txLabel = "1×1500 kVA"; txCap = 1500; }
    else if (kva <= 1600) { txLabel = "1×2000 kVA"; txCap = 2000; }
    else if (kva <= 2400) { txLabel = "2×1500 kVA"; txCap = 3000; }
    else { txLabel = "2×2000 kVA"; txCap = 4000; }
    const txLoadPct = ((kva / txCap) * 100).toFixed(1);

    // Parallel XLPE/Cu 240mm2 cable runs (~430A derated per run) or smaller for lower currents
    let cableTxt = "1×(4C×95mm²)";
    let runs = 1, rOhmKm = 0.247, xOhmKm = 0.08;
    if (ib <= 220) { cableTxt = "1×(4C×95mm²)"; runs = 1; rOhmKm = 0.247; }
    else if (ib <= 340) { cableTxt = "1×(4C×185mm²)"; runs = 1; rOhmKm = 0.128; }
    else if (ib <= 430) { cableTxt = "1×(4C×240mm²)"; runs = 1; rOhmKm = 0.098; }
    else {
      runs = Math.ceil(ib / 410);
      cableTxt = `${runs}×(4C×240mm²)`;
      rOhmKm = 0.098;
    }

    // 3-phase Voltage Drop: dV = sqrt(3) * (Ib / runs) * (L/1000) * (R*cos + X*sin)
    const sinPhi = Math.sqrt(Math.max(0, 1 - pf * pf));
    const dvVolts = Math.sqrt(3) * (ib / runs) * (len / 1000) * (rOhmKm * pf + xOhmKm * sinPhi);
    const dvPct = (dvVolts / volt) * 100;
    const pass = dvPct <= 4.0;

    // Standby Generator (30% critical life safety & ICT load @ 70% max step loading)
    const genKva = Math.ceil((kva * 0.30 / 0.70) / 50) * 50;

    document.getElementById("outCurrent").textContent = `${Math.round(ib)} A`;
    document.getElementById("outTx").textContent = `${txLabel} (${txLoadPct}%)`;
    document.getElementById("outVd").textContent = `${dvPct.toFixed(2)}%`;
    document.getElementById("outVd").style.color = pass ? "var(--ok)" : "var(--danger)";
    document.getElementById("outBreaker").textContent = `${breaker} AT`;
    document.getElementById("outCable").textContent = cableTxt;
    document.getElementById("outGen").textContent = `${genKva} kVA`;

    const badge = document.getElementById("vdComplianceBadge");
    badge.style.background = pass ? "var(--ok-soft)" : "var(--danger-soft)";
    badge.style.color = pass ? "var(--ok)" : "var(--danger)";
    badge.style.border = `1px solid ${pass ? "var(--ok)" : "var(--danger)"}`;
    badge.textContent = pass
      ? `✓ PASS: ΔV = ${dvPct.toFixed(2)}% ≤ 4.0% (SEC / IEC 60364 Compliant)`
      : `✕ EXCEEDS 4%: ΔV = ${dvPct.toFixed(2)}% — Increase parallel runs or upsize to 300mm²`;

    // Render Live SVG Single-Line Diagram
    const svg = document.getElementById("sldSvg");
    const statusStroke = pass ? "#059669" : "#DC2626";
    svg.innerHTML = `
      <defs>
        <marker id="arr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#C2410C" />
        </marker>
      </defs>
      <!-- Utility RMU -->
      <rect x="14" y="55" width="106" height="58" rx="4" fill="#FAF8F4" stroke="#161513" stroke-width="1.5"/>
      <text x="67" y="78" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="700" fill="#161513">13.8kV RMU</text>
      <text x="67" y="96" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="#57524A">3-WAY LOOP</text>

      <!-- Line RMU -> TX -->
      <line x1="120" y1="84" x2="178" y2="84" stroke="#C2410C" stroke-width="2" marker-end="url(#arr)"/>

      <!-- Transformer Symbol -->
      <circle cx="204" cy="84" r="18" fill="none" stroke="#161513" stroke-width="1.8"/>
      <circle cx="224" cy="84" r="18" fill="none" stroke="#C2410C" stroke-width="1.8"/>
      <text x="214" y="48" text-anchor="middle" font-family="Consolas,monospace" font-size="10.5" font-weight="700" fill="#161513">${txLabel}</text>
      <text x="214" y="122" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="#57524A">${txLoadPct}% LOAD</text>

      <!-- Feeder Cable Line -->
      <line x1="242" y1="84" x2="380" y2="84" stroke="${statusStroke}" stroke-width="2.5" marker-end="url(#arr)"/>
      <text x="311" y="70" text-anchor="middle" font-family="Consolas,monospace" font-size="10" font-weight="700" fill="#161513">${cableTxt}</text>
      <text x="311" y="102" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="${statusStroke}">L=${len}m | ΔV=${dvPct.toFixed(2)}%</text>

      <!-- Main ACB + MLVSB -->
      <rect x="386" y="42" width="136" height="84" rx="4" fill="#FAF8F4" stroke="#161513" stroke-width="1.8"/>
      <text x="454" y="64" text-anchor="middle" font-family="Consolas,monospace" font-size="11" font-weight="700" fill="#161513">MLVSB (${volt}V)</text>
      <text x="454" y="83" text-anchor="middle" font-family="Consolas,monospace" font-size="10" fill="#C2410C" font-weight="700">ACB ${breaker} AT</text>
      <text x="454" y="101" text-anchor="middle" font-family="Consolas,monospace" font-size="9.5" fill="#57524A">Ib = ${Math.round(ib)} A | PF ${pf.toFixed(2)}</text>
      <text x="454" y="117" text-anchor="middle" font-family="Consolas,monospace" font-size="9" fill="#059669">BMS METERED</text>

      <!-- Outgoing to Load + Standby Gen -->
      <line x1="522" y1="68" x2="570" y2="68" stroke="#161513" stroke-width="1.6" marker-end="url(#arr)"/>
      <rect x="574" y="44" width="94" height="44" rx="4" fill="#FFFBEB" stroke="#C2410C" stroke-width="1.4"/>
      <text x="621" y="63" text-anchor="middle" font-family="Consolas,monospace" font-size="10" font-weight="700" fill="#161513">${kva} kVA</text>
      <text x="621" y="78" text-anchor="middle" font-family="Consolas,monospace" font-size="9" fill="#57524A">ASSET LOAD</text>

      <line x1="522" y1="108" x2="570" y2="108" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3"/>
      <rect x="574" y="96" width="94" height="42" rx="4" fill="#ECFDF5" stroke="#059669" stroke-width="1.4"/>
      <text x="621" y="114" text-anchor="middle" font-family="Consolas,monospace" font-size="10" font-weight="700" fill="#065F46">GEN ${genKva}kVA</text>
      <text x="621" y="128" text-anchor="middle" font-family="Consolas,monospace" font-size="8.5" fill="#047857">ATS ESSENTIAL</text>

      <!-- Bottom Title Strip -->
      <line x1="14" y1="158" x2="668" y2="158" stroke="#DCD7CA" stroke-width="1"/>
      <text x="14" y="174" font-family="Consolas,monospace" font-size="9.5" fill="#57524A">DRAWN BY: M. KHALID // LIVE PARAMETRIC CALCULATION ENGINE</text>
      <text x="668" y="174" text-anchor="end" font-family="Consolas,monospace" font-size="9.5" fill="${statusStroke}" font-weight="700">${pass ? "STATUS: COMPLIANT" : "STATUS: CHECK CABLE SIZE"}</text>
    `;
  }

  [inLoad, inLength, inPf, inVolt].forEach(el => el.addEventListener("input", updateLab));
  updateLab();

  // --------------------------------------------------------------------------
  // 6. INTERACTIVE EXPERIENCE GANTT TIMELINE
  // --------------------------------------------------------------------------
  let activeExpId = DATA.experience[0].id;
  const ganttList = document.getElementById("ganttList");
  const expCard = document.getElementById("expDetailCard");

  function renderGantt() {
    ganttList.innerHTML = DATA.experience.map(exp => `
      <div class="gantt-bar-row ${exp.id === activeExpId ? "active" : ""}" data-exp="${exp.id}">
        <div>
          <div style="font-weight:700;font-size:13.5px;">${exp.company}</div>
          <div style="font-size:11.5px;color:var(--accent);font-weight:600;margin-top:1px;">${exp.role}</div>
          <div class="mono" style="font-size:10.5px;color:var(--text-muted);">${exp.period}</div>
        </div>
        <div class="gantt-track" title="${exp.role} — ${exp.company} (${exp.period})">
          <div class="gantt-fill" style="left:${exp.startPct}%;width:${exp.widthPct}%;">${exp.period.replace(" – ", "–").replace("Present", "Now")}</div>
        </div>
      </div>
    `).join("");

    ganttList.querySelectorAll(".gantt-bar-row").forEach(row => {
      row.addEventListener("click", () => {
        activeExpId = row.dataset.exp;
        renderGantt();
      });
    });

    const exp = DATA.experience.find(x => x.id === activeExpId);
    const linkedProjects = exp.projectIds.map(id => DATA.projects.find(p => p.id === id)).filter(Boolean);
    expCard.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;align-items:baseline;margin-bottom:10px;">
        <div>
          <div class="mono" style="font-size:11.5px;color:var(--accent);font-weight:700;">${exp.period} • ${exp.location}</div>
          <h3 style="margin:4px 0 0;font-size:20px;">${exp.role} — ${exp.company}</h3>
        </div>
      </div>
      <ul class="project-bullets">
        ${exp.highlights.map(h => `<li>${h}</li>`).join("")}
      </ul>
      ${linkedProjects.length ? `
        <div style="margin-top:12px;">
          <div class="mono" style="font-size:10.5px;color:var(--text-dim);margin-bottom:8px;">PROJECTS DELIVERED IN THIS ROLE (CLICK TO INSPECT):</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;">
            ${linkedProjects.map(p => `<button class="btn btn-sm jump-proj" data-pid="${p.id}">${p.code} — ${p.name} →</button>`).join("")}
          </div>
        </div>
      ` : ""}
    `;

    expCard.querySelectorAll(".jump-proj").forEach(b => {
      b.addEventListener("click", () => {
        activeFilter = "all";
        activeProjectId = b.dataset.pid;
        activeImgIdx = 0;
        filterBtns.forEach(fb => fb.classList.toggle("active", fb.dataset.filter === "all"));
        renderProjectList();
        renderProjectDetail();
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
      });
    });
  }
  renderGantt();

  // --------------------------------------------------------------------------
  // 7. JOB DESCRIPTION FIT MATCHER
  // --------------------------------------------------------------------------
  const jdInput = document.getElementById("jdInput");
  const jdResults = document.getElementById("jdResults");

  function analyzeJd() {
    const text = jdInput.value.trim().toLowerCase();
    if (!text) {
      jdResults.innerHTML = `<span style="color:var(--text-dim);">Paste a job ad above or click "Try KSA Electrical BIM Ad" to see matched skills and project evidence.</span>`;
      return;
    }
    const matched = DATA.matcherKeywords.filter(k => text.includes(k.key));
    if (!matched.length) {
      jdResults.innerHTML = `<span style="color:var(--text-muted);">No standard Electrical BIM keywords detected yet — try pasting technical requirements (Revit, Navisworks, Civil 3D, ETAP, DIALux, ELV, SEC/SBC).</span>`;
      return;
    }
    const pct = Math.min(99, Math.round(58 + (matched.length / DATA.matcherKeywords.length) * 42));
    jdResults.innerHTML = `
      <div style="padding:10px 12px;border-radius:8px;background:var(--ok-soft);border:1px solid var(--ok);color:var(--ok);font-family:var(--font-mono);font-weight:700;margin-bottom:10px;">
        STRONG FIT: ${matched.length} Core Requirements Matched (~${pct}% Alignment)
      </div>
      <div style="display:grid;gap:6px;">
        ${matched.map(m => `
          <div style="padding:8px 10px;border-radius:6px;background:var(--bg-elevated);border:1px solid var(--border);font-size:12.5px;">
            <strong style="color:var(--accent);">✓ ${m.label}</strong>
            <div style="color:var(--text-muted);font-size:11.5px;margin-top:2px;">Evidence: ${m.evidence}</div>
          </div>
        `).join("")}
      </div>
    `;
  }
  jdInput.addEventListener("input", analyzeJd);
  document.getElementById("sampleJdBtn").addEventListener("click", () => {
    jdInput.value = "Hiring Electrical BIM Engineer for Saudi giga-projects (Riyadh). Requirements: Autodesk Revit MEP (LOD 400 shop drawings), Navisworks Manage clash detection, Civil 3D MV/LV infrastructure, ETAP voltage-drop & short-circuit calculations, DIALux evo lighting, ELV (CCTV, PAVA, ICT), earthing, ISO 19650, SEC/SBC codes, and Dynamo automation.";
    analyzeJd();
  });
  analyzeJd();

  // --------------------------------------------------------------------------
  // 8. COMMAND PALETTE (Ctrl+K), CV MODAL & COPY EMAIL
  // --------------------------------------------------------------------------
  const cmdModal = document.getElementById("cmdModal");
  const cmdInput = document.getElementById("cmdInput");
  const cmdResults = document.getElementById("cmdResults");
  const cvModal = document.getElementById("cvModal");

  const cmdItems = [
    { label: "Download 1-Page ATS CV (PDF)", meta: "CV", action: () => { cvModal.classList.add("open"); } },
    { label: "Interactive Electrical Lab (Voltage Drop & SLD)", meta: "TOOL", action: () => document.getElementById("lab").scrollIntoView({ behavior: "smooth" }) },
    { label: "Automation Scripts & Video Demos", meta: "SCRIPTS", action: () => document.getElementById("scripts").scrollIntoView({ behavior: "smooth" }) },
    { label: "60-Second Recruiter Brief & Job Matcher", meta: "HR", action: () => document.getElementById("recruiter").scrollIntoView({ behavior: "smooth" }) },
    { label: "Experience Gantt Timeline (2019–2026)", meta: "CAREER", action: () => document.getElementById("experience").scrollIntoView({ behavior: "smooth" }) },
    ...DATA.projects.map(p => ({
      label: `${p.code} — ${p.name} (${p.location})`,
      meta: "PROJECT",
      action: () => {
        activeFilter = "all";
        activeProjectId = p.id;
        activeImgIdx = 0;
        renderProjectList();
        renderProjectDetail();
        document.getElementById("projects").scrollIntoView({ behavior: "smooth" });
      }
    }))
  ];

  function renderCmd(q = "") {
    const query = q.trim().toLowerCase();
    const list = cmdItems.filter(it => !query || it.label.toLowerCase().includes(query) || it.meta.toLowerCase().includes(query));
    cmdResults.innerHTML = list.map((it, i) => `
      <button class="project-item" data-cidx="${i}" style="border-radius:6px;padding:10px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:13.5px;font-weight:600;">${it.label}</span>
          <span class="tag tag-accent">${it.meta}</span>
        </div>
      </button>
    `).join("") || `<div style="padding:16px;color:var(--text-muted);font-size:13px;">No matching items found.</div>`;

    cmdResults.querySelectorAll("[data-cidx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const item = list[Number(btn.dataset.cidx)];
        cmdModal.classList.remove("open");
        item.action();
      });
    });
  }

  function openCmd() {
    cmdModal.classList.add("open");
    cmdInput.value = "";
    renderCmd();
    setTimeout(() => cmdInput.focus(), 40);
  }
  document.getElementById("openCmdBtn").addEventListener("click", openCmd);
  document.getElementById("closeCmdBtn").addEventListener("click", () => cmdModal.classList.remove("open"));
  cmdModal.addEventListener("click", e => { if (e.target === cmdModal) cmdModal.classList.remove("open"); });
  cmdInput.addEventListener("input", () => renderCmd(cmdInput.value));

  document.addEventListener("keydown", e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openCmd();
    } else if (e.key === "Escape") {
      cmdModal.classList.remove("open");
      cvModal.classList.remove("open");
      lightboxModal.classList.remove("open");
    }
  });

  ["openCvModalBtn", "heroCvBtn", "contactCvBtn", "dockCvBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("click", () => cvModal.classList.add("open"));
  });
  document.getElementById("closeCvBtn").addEventListener("click", () => cvModal.classList.remove("open"));
  cvModal.addEventListener("click", e => { if (e.target === cvModal) cvModal.classList.remove("open"); });

  document.getElementById("copyEmailBtn").addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(DATA.profile.email);
      this.textContent = "✓ Email Copied!";
      setTimeout(() => { this.textContent = "Copy Email"; }, 2200);
    } catch {
      this.textContent = DATA.profile.email;
    }
  });
})();
