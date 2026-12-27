(function () {
  const data = window.LEMON_BREAD_SHOWCASE_DATA;
  if (!data) return;

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function statusBadgeHtml(status) {
    const upper = String(status || "").toUpperCase();
    let cls = "status-badge--verified";
    if (upper.includes("TO BE CONFIRMED")) {
      cls = "status-badge--confirmed";
    } else if (upper.includes("ESTIMATED") || upper.includes("EXPLORATORY") || upper.includes("KONSEP") || upper.includes("SOP")) {
      cls = "status-badge--estimated";
    }
    return `<span class="status-badge ${cls}">${esc(status)}</span>`;
  }

  function renderBarsCard(title, rows) {
    return `
      <div class="chart-card">
        <h3>${esc(title)}</h3>
        ${rows
          .map(
            (r) => `
          <div class="bar-row">
            <div class="bar-meta">
              <span>${esc(r.label || r.region)}</span>
              <span>${r.count} (${r.pct}%)</span>
            </div>
            <div class="bar-track" aria-hidden="true">
              <div class="bar-fill" style="width:${Math.min(100, Number(r.pct) || 0)}%"></div>
            </div>
          </div>`
          )
          .join("")}
      </div>`;
  }

  /* --- 1. Overview & Brand Identity --- */
  const heroMetaEl = document.getElementById("lb-hero-meta");
  if (heroMetaEl) {
    heroMetaEl.innerHTML = data.showcaseMeta.metadata
      .map(
        (m) => `
      <div class="lb-mini-stat">
        <span>${esc(m.label)}</span>
        <strong>${esc(m.value)}</strong>
      </div>`
      )
      .join("");
  }

  const paletteEl = document.getElementById("lb-palette-grid");
  if (paletteEl) {
    paletteEl.innerHTML = data.brandPalette
      .map((c) => {
        const lightBg = ["#FEF7E8", "#FEDA50", "#7FCBEE"].includes(c.hex);
        return `
        <button type="button" class="swatch-btn" data-hex="${esc(c.hex)}" aria-label="Salin kode warna ${esc(c.name)} ${esc(c.hex)}">
          <span class="swatch-color" style="background:${esc(c.hex)};color:${lightBg ? "#4A2C1D" : "#FFFFFF"};">
            <span class="swatch-copied">Disalin!</span>
          </span>
          <span class="swatch-info">
            <strong>${esc(c.name)}</strong>
            <code>${esc(c.hex)}</code>
            <span>${esc(c.role)}</span>
          </span>
        </button>`;
      })
      .join("");

    paletteEl.addEventListener("click", async (e) => {
      const btn = e.target.closest(".swatch-btn");
      if (!btn) return;
      try {
        await navigator.clipboard.writeText(btn.dataset.hex);
      } catch {}
      btn.classList.add("is-copied");
      window.setTimeout(() => btn.classList.remove("is-copied"), 1100);
    });
  }

  const galleryEl = document.getElementById("lb-gallery-grid");
  if (galleryEl) {
    galleryEl.innerHTML = data.brandGalleryAssets
      .map(
        (a) => `
      <button type="button" class="gallery-card" data-asset-id="${esc(a.id)}" aria-label="Perbesar ${esc(a.title)}">
        <div class="gallery-thumb">
          <img src="${esc(a.src)}" alt="${esc(a.title)} (${esc(a.dimensions)})" loading="lazy" decoding="async" />
        </div>
        <div class="gallery-body">
          <span>${esc(a.category)} · ${esc(a.dimensions)}</span>
          <strong>${esc(a.title)}</strong>
          <p>${esc(a.role)}</p>
        </div>
      </button>`
      )
      .join("");
  }

  const packagingEl = document.getElementById("lb-packaging-grid");
  if (packagingEl) {
    packagingEl.innerHTML = data.packagingConcepts
      .map(
        (p) => `
      <div class="info-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.4rem;">
          <strong>${esc(p.title)}</strong>
          ${statusBadgeHtml(p.status)}
        </div>
        <p style="font-size:0.84rem;color:var(--ink-mute);">${esc(p.detail)}</p>
      </div>`
      )
      .join("");
  }

  /* --- 2. Concept Evolution --- */
  const conceptStagesEl = document.getElementById("lb-concept-stages");
  if (conceptStagesEl) {
    conceptStagesEl.innerHTML = data.conceptEvolution.stages
      .map(
        (s) => `
      <div class="info-box ${s.tone === "lemon" ? "info-box--lemon" : ""}">
        <span style="font-size:0.74rem;font-weight:800;color:var(--bread);text-transform:uppercase;">${esc(s.stage)}</span>
        <h3 style="margin-top:0.2rem;">${esc(s.name)}</h3>
        <p style="font-size:0.84rem;font-style:italic;color:var(--ink-mute);margin-bottom:0.55rem;">"${esc(s.tagline)}"</p>
        <p style="font-size:0.84rem;margin-bottom:0.35rem;"><strong>Format:</strong> ${esc(s.format)}</p>
        <p style="font-size:0.84rem;margin-bottom:0.35rem;"><strong>Fokus Produk:</strong> ${esc(s.leadFocus)}</p>
        <p style="font-size:0.82rem;color:var(--ink-mute);"><strong>Lokasi:</strong> ${esc(s.locationNote)}</p>
      </div>`
      )
      .join("");
  }

  const conceptTableEl = document.getElementById("lb-concept-table-body");
  if (conceptTableEl) {
    conceptTableEl.innerHTML = data.conceptEvolution.implications
      .map(
        (row) => `
      <tr>
        <td><strong>${esc(row.dimension)}</strong></td>
        <td>${esc(row.earlier)}</td>
        <td>${esc(row.later)}</td>
      </tr>`
      )
      .join("");
  }

  /* --- 3. Market Research (n = 31) --- */
  const mr = data.marketResearchData;
  const mrLimitsEl = document.getElementById("lb-research-limitations");
  if (mrLimitsEl) {
    mrLimitsEl.innerHTML = mr.limitations.map((l) => `<li>${esc(l)}</li>`).join("");
  }

  const mrMetricsEl = document.getElementById("lb-research-metrics");
  if (mrMetricsEl) {
    mrMetricsEl.innerHTML = mr.headlineMetrics
      .map(
        (m) => `
      <div class="info-box info-box--lemon">
        <strong style="font-family:var(--font-display);font-size:1.65rem;color:var(--ink);display:block;line-height:1.1;">${esc(m.value)}</strong>
        <strong style="display:block;font-size:0.88rem;margin:0.2rem 0;">${esc(m.label)}</strong>
        <span style="font-size:0.78rem;color:var(--ink-mute);display:block;">${esc(m.detail)}</span>
      </div>`
      )
      .join("");
  }

  const mrTabContent = document.getElementById("lb-research-tab-content");
  const mrTabBtns = document.querySelectorAll("[data-research-tab]");

  function renderResearchTab(tabKey) {
    if (!mrTabContent) return;
    if (tabKey === "demographics") {
      mrTabContent.innerHTML = `<div class="chart-grid">
        ${renderBarsCard("Usia Responden", mr.demographics.age)}
        ${renderBarsCard("Pekerjaan", mr.demographics.occupation)}
        ${renderBarsCard("Frekuensi Beli Jajan di Luar", mr.demographics.frequency)}
        ${renderBarsCard("Sebaran Geografis (Tangerang 12,9%)", mr.demographics.geography)}
      </div>`;
    } else if (tabKey === "demand") {
      mrTabContent.innerHTML = `<div class="chart-grid">
        ${renderBarsCard("Kategori Paling Menarik", mr.productDemand.mostAttractive)}
        ${renderBarsCard("Produk Sering Dibeli (Multi-pilih)", mr.productDemand.frequentlyBoughtMulti)}
        ${renderBarsCard("Faktor Pilih Minuman", mr.productDemand.drinkFactors)}
        ${renderBarsCard("Faktor Pilih Bakery", mr.productDemand.bakeryFactors)}
      </div>`;
    } else if (tabKey === "pricing") {
      mrTabContent.innerHTML = `
        <div class="chart-grid">
          ${renderBarsCard("Hipotesis Harga Kopi / Teh", mr.pricingHypotheses.coffeeTea)}
          ${renderBarsCard("Hipotesis Harga Lemon / Matcha", mr.pricingHypotheses.lemonMatcha)}
          ${renderBarsCard("Hipotesis Harga Roti / Bakery", mr.pricingHypotheses.bakery)}
          ${renderBarsCard("Hipotesis Paket Kombo (61,3% di 15–35rb)", mr.pricingHypotheses.combo)}
        </div>
        <div class="info-box info-box--lemon" style="margin-top:0.85rem;">
          <strong>Catatan Sensitivitas Harga:</strong>
          <p style="font-size:0.85rem;color:var(--ink-mute);margin-top:0.25rem;">${esc(mr.pricingHypotheses.pricingTensionNote)}</p>
        </div>`;
    } else {
      mrTabContent.innerHTML = `<div class="chart-grid">
        ${renderBarsCard("Sumber Penemuan Brand Baru", mr.discoveryAndLoyalty.discovery)}
        ${renderBarsCard("Pemicu Coba Pertama (Multi-pilih)", mr.discoveryAndLoyalty.trialTriggersMulti)}
        ${renderBarsCard("Faktor Repeat Order Utama", mr.discoveryAndLoyalty.repeatDrivers)}
        ${renderBarsCard("Preferensi Lokasi Kios", mr.discoveryAndLoyalty.preferredLocations)}
      </div>`;
    }
  }

  mrTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      mrTabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderResearchTab(btn.dataset.researchTab);
    });
  });
  renderResearchTab("demographics");

  const mrQualEl = document.getElementById("lb-research-qualitative");
  if (mrQualEl) {
    mrQualEl.innerHTML = mr.qualitativeThemes
      .map(
        (q) => `
      <div class="info-box">
        <h3>${esc(q.topic)}</h3>
        <p style="font-size:0.84rem;color:var(--ink-mute);margin-bottom:0.45rem;">${esc(q.summary)}</p>
        <div style="display:flex;flex-wrap:wrap;gap:0.35rem;">
          ${q.samples.map((s) => `<span class="lb-mobile-chip">${esc(s)}</span>`).join("")}
        </div>
      </div>`
      )
      .join("");
  }

  /* --- 4. Kiosk Architecture (2D CAD · 3D Interior · 3D Exterior) --- */
  const archData = data.kioskArchitectureData;
  const archIframe = document.getElementById("lb-arch-iframe");
  const archBadge = document.getElementById("lb-arch-badge");
  const archHint = document.getElementById("lb-arch-hint");
  const archNewTab = document.getElementById("lb-arch-newtab");
  const archShield = document.getElementById("lb-arch-shield");
  const archUnlockBtn = document.getElementById("lb-arch-unlock");
  const archLockToggle = document.getElementById("lb-arch-lock-toggle");
  const archFullscreenBtn = document.getElementById("lb-arch-fullscreen");
  const archTabs = document.querySelectorAll("[data-arch-view]");
  let activeArchView = archData.views[0];
  let archUnlocked = false;

  function syncIframeTheme(frameEl) {
    if (!frameEl || !frameEl.contentWindow) return;
    const msg = { type: "set-theme", theme: "light" };
    frameEl.contentWindow.postMessage(msg, "*");
    window.setTimeout(() => {
      try {
        frameEl.contentWindow?.postMessage(msg, "*");
      } catch {}
    }, 250);
  }

  function updateShieldVisibility() {
    if (!archShield || !archLockToggle) return;
    if (!activeArchView.is3D) {
      archShield.hidden = true;
      archLockToggle.hidden = true;
      return;
    }
    archShield.hidden = archUnlocked;
    archLockToggle.hidden = false;
    archLockToggle.textContent = archUnlocked ? "Kunci Scroll Halaman" : "Aktifkan Interaksi 3D";
  }

  function selectArchView(viewId) {
    const view = archData.views.find((v) => v.id === viewId) || archData.views[0];
    activeArchView = view;
    archUnlocked = !view.is3D;

    archTabs.forEach((t) => {
      const active = t.dataset.archView === view.id;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-selected", String(active));
    });

    if (archBadge) archBadge.textContent = view.badge;
    if (archHint) archHint.textContent = view.hint;
    if (archNewTab) archNewTab.href = view.src;
    if (archIframe) {
      archIframe.style.height = view.height;
      archIframe.title = view.label;
      if (archIframe.getAttribute("src") !== view.src) {
        archIframe.src = view.src;
      }
    }
    updateShieldVisibility();
  }

  archIframe?.addEventListener("load", () => syncIframeTheme(archIframe));
  archUnlockBtn?.addEventListener("click", () => {
    archUnlocked = true;
    updateShieldVisibility();
  });
  archLockToggle?.addEventListener("click", () => {
    archUnlocked = !archUnlocked;
    updateShieldVisibility();
  });
  archTabs.forEach((btn) => {
    btn.addEventListener("click", () => selectArchView(btn.dataset.archView));
  });
  selectArchView("floor-plan");

  const archSpecsEl = document.getElementById("lb-arch-specs");
  if (archSpecsEl) {
    archSpecsEl.innerHTML = archData.keySpecs
      .map(
        (s) => `
      <div class="info-box">
        <span style="font-size:0.74rem;font-weight:700;color:var(--ink-mute);">${esc(s.label)}</span>
        <strong style="display:block;font-family:var(--font-display);font-size:1.05rem;margin:0.15rem 0;">${esc(s.value)}</strong>
        <span style="font-size:0.78rem;color:var(--ink-mute);">${esc(s.note)}</span>
      </div>`
      )
      .join("");
  }

  const archZonesEl = document.getElementById("lb-arch-zones");
  if (archZonesEl) {
    archZonesEl.innerHTML = archData.zones
      .map(
        (z) => `
      <div class="info-box">
        <strong style="display:block;font-size:0.9rem;margin-bottom:0.35rem;">${esc(z.zone)}</strong>
        <p style="font-size:0.83rem;color:var(--ink-mute);">${esc(z.items)}</p>
      </div>`
      )
      .join("");
  }

  const archCpEl = document.getElementById("lb-arch-collisions");
  if (archCpEl) {
    archCpEl.innerHTML = archData.collisionPoints
      .map(
        (cp) => `
      <div class="info-box info-box--lemon">
        <span class="status-badge status-badge--confirmed" style="margin-bottom:0.4rem;">${esc(cp.code)}</span>
        <strong style="display:block;font-size:0.9rem;margin-bottom:0.25rem;">${esc(cp.title)}</strong>
        <p style="font-size:0.82rem;color:var(--ink-mute);">${esc(cp.detail)}</p>
      </div>`
      )
      .join("");
  }

  const archAuditEl = document.getElementById("lb-arch-audit");
  if (archAuditEl) {
    archAuditEl.innerHTML = archData.auditNotes.map((n) => `<li>${esc(n)}</li>`).join("");
  }

  /* --- 5. Equipment, Materials & PLN Tech Plan --- */
  const eqData = data.equipmentTechnicalData;
  const eqBodyEl = document.getElementById("lb-equipment-body");
  const eqFilterBtns = document.querySelectorAll("[data-eq-filter]");

  const allEquipment = [
    ...eqData.mandatory.map((item) => ({ ...item, group: "Wajib" })),
    ...eqData.optional.map((item) => ({ ...item, group: "Opsional" }))
  ];

  function renderEquipmentTable(filter) {
    if (!eqBodyEl) return;
    const rows = allEquipment.filter((item) => {
      if (filter === "mandatory") return item.group === "Wajib";
      if (filter === "optional") return item.group === "Opsional";
      if (filter === "verified") return item.status === "VERIFIED";
      return true;
    });

    eqBodyEl.innerHTML = rows
      .map(
        (item) => `
      <tr>
        <td>
          <strong>${esc(item.name)}</strong>
          <div style="font-size:0.76rem;color:var(--ink-mute);">${esc(item.ref)}</div>
          <div style="font-size:0.78rem;margin-top:0.2rem;">${esc(item.function)}</div>
        </td>
        <td>${esc(item.qty)}</td>
        <td>${esc(item.dims)}</td>
        <td>${esc(item.power)}</td>
        <td>${statusBadgeHtml(item.status)}</td>
      </tr>`
      )
      .join("");
  }

  eqFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      eqFilterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderEquipmentTable(btn.dataset.eqFilter);
    });
  });
  renderEquipmentTable("all");

  const fabNotesEl = document.getElementById("lb-fabricator-notes");
  if (fabNotesEl) {
    fabNotesEl.innerHTML = eqData.fabricatorNotes.map((n) => `<li>${esc(n)}</li>`).join("");
  }

  const elecBodyEl = document.getElementById("lb-electrical-body");
  if (elecBodyEl) {
    elecBodyEl.innerHTML = eqData.electricalLoad.items
      .map(
        (row) => `
      <tr>
        <td><strong>${esc(row.load)}</strong></td>
        <td>${esc(row.watts)}</td>
        <td>${esc(row.pattern)}</td>
      </tr>`
      )
      .join("");
  }

  const elecSummaryEl = document.getElementById("lb-electrical-summary");
  if (elecSummaryEl) {
    elecSummaryEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <strong>Total Beban Puncak: ${esc(eqData.electricalLoad.totalPeak)}</strong>
        ${statusBadgeHtml("TO BE CONFIRMED")}
      </div>
      <p style="font-size:0.86rem;margin-top:0.35rem;"><strong>Rekomendasi PLN:</strong> ${esc(eqData.electricalLoad.plnRecommendation)}</p>
      <p style="font-size:0.84rem;color:var(--ink-mute);margin-top:0.25rem;">${esc(eqData.electricalLoad.safetyNote)}</p>`;
  }

  const matBodyEl = document.getElementById("lb-materials-body");
  if (matBodyEl) {
    matBodyEl.innerHTML = eqData.constructionMaterials
      .map(
        (m) => `
      <tr>
        <td><strong>${esc(m.component)}</strong></td>
        <td>${esc(m.material)}</td>
        <td>${esc(m.finish)}</td>
        <td>${statusBadgeHtml(m.status)}</td>
      </tr>`
      )
      .join("");
  }

  const secCheckEl = document.getElementById("lb-security-and-checkpoints");
  if (secCheckEl) {
    secCheckEl.innerHTML = `
      <div class="two-col-grid">
        ${eqData.overnightSecurity
          .map(
            (o) => `
          <div class="info-box">
            <span style="font-size:0.74rem;font-weight:800;color:var(--bread);">${esc(o.option)}</span>
            <h3 style="margin-top:0.2rem;">${esc(o.title)}</h3>
            <p style="font-size:0.83rem;color:var(--ink-mute);">${esc(o.detail)}</p>
          </div>`
          )
          .join("")}
      </div>
      <div class="info-box" style="margin-top:0.85rem;">
        <h3>Checkpoint Verifikasi Lapangan</h3>
        <ul>${eqData.verificationCheckpoints.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>
      </div>
      <div class="info-box--warning">
        <h3>Disclaimer Teknis Wajib</h3>
        <p style="font-size:0.84rem;margin-top:0.3rem;">${esc(eqData.disclaimer)}</p>
      </div>`;
  }

  /* --- 6. Operational Workflow (1 vs 2 Staff) --- */
  const wfData = data.operationalWorkflowData;
  const wfBtns = document.querySelectorAll("[data-wf-mode]");
  const wfSummaryEl = document.getElementById("lb-workflow-summary");
  const wfStepsEl = document.getElementById("lb-workflow-steps");
  const wfTimingNoteEl = document.getElementById("lb-workflow-timing-note");
  if (wfTimingNoteEl) wfTimingNoteEl.textContent = wfData.timingNote;

  function renderWorkflow(mode) {
    const scen = mode === "two" ? wfData.scenarios.twoStaff : wfData.scenarios.oneStaff;
    if (wfSummaryEl) {
      wfSummaryEl.innerHTML = `<strong>${esc(scen.label)}</strong><p style="font-size:0.85rem;color:var(--ink-mute);margin-top:0.25rem;">${esc(scen.summary)}</p>`;
    }
    if (wfStepsEl) {
      wfStepsEl.innerHTML = wfData.steps
        .map((st) => {
          const desc = mode === "two" ? st.twoStaff : st.oneStaff;
          const ownerPill =
            mode === "two"
              ? `<span class="status-badge status-badge--confirmed">${esc(st.twoStaffOwner)}</span>`
              : `<span class="status-badge status-badge--verified">1 Staf Pivot</span>`;
          return `
          <div class="workflow-step">
            <div class="lb-step-num">${esc(st.num)}</div>
            <div>
              <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;margin-bottom:0.25rem;">
                <strong>${esc(st.stage)}</strong>
                ${ownerPill}
                <span class="status-badge status-badge--estimated">${esc(st.duration)}</span>
              </div>
              <p style="font-size:0.85rem;">${esc(desc)}</p>
              <p style="font-size:0.79rem;color:var(--ink-mute);margin-top:0.25rem;"><strong>SOP Higienitas:</strong> ${esc(st.hygiene)}</p>
            </div>
          </div>`;
        })
        .join("");
    }
  }

  wfBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      wfBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderWorkflow(btn.dataset.wfMode);
    });
  });
  renderWorkflow("one");

  const wfRisksEl = document.getElementById("lb-workflow-risks");
  if (wfRisksEl) {
    wfRisksEl.innerHTML = `
      <div class="two-col-grid">
        <div class="info-box">
          <h3>4 Bottleneck Operasional</h3>
          <ul>${wfData.bottlenecks.map((b) => `<li><strong>${esc(b.title)}:</strong> ${esc(b.impact)} <em>Mitigasi:</em> ${esc(b.mitigation)}</li>`).join("")}</ul>
        </div>
        <div class="info-box">
          <h3>4 Risiko Keselamatan & Mitigasi</h3>
          <ul>${wfData.safetyRisks.map((r) => `<li><strong>${esc(r.title)}:</strong> ${esc(r.impact)} <em>Mitigasi:</em> ${esc(r.mitigation)}</li>`).join("")}</ul>
        </div>
      </div>`;
  }

  /* --- 7. Lemon Bread CRM System (11 Modul) --- */
  const crmRootEl = document.getElementById("lb-crm-showcase-root");
  if (crmRootEl && typeof window.initLemonBreadCrmShowcase === "function") {
    window.initLemonBreadCrmShowcase(crmRootEl);
  }

  /* --- 8. Tycoon 3D Documentation Accordion (No Auto-Loaded Iframe) --- */
  const tyData = data.tycoonShowcaseData;
  const tyDetailsEl = document.getElementById("lb-tycoon-details");
  if (tyDetailsEl && tyData) {
    tyDetailsEl.innerHTML = `
      <div class="info-box info-box--lemon">
        <h3>Cara Bermain</h3>
        <ul>${tyData.controlsGuide.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      </div>
      <div class="info-box">
        <h3>4 World &amp; 5 Tahap Venue</h3>
        <div style="display:grid;gap:0.35rem;margin-top:0.4rem;font-size:0.82rem;">
          ${tyData.worlds.map((w) => `<div><strong>${esc(w.code)} · ${esc(w.name)}</strong> — ${esc(w.mult)}</div>`).join("")}
          <hr style="border:0;border-top:1px solid var(--cream-line);margin:0.3rem 0;">
          ${tyData.venues.map((v) => `<div><strong>${esc(v.lvl)} · ${esc(v.name)}</strong> — ${esc(v.base)} (${esc(v.cost)})</div>`).join("")}
        </div>
      </div>
      <div class="info-box">
        <h3>7 Alat (Evolusi 3-Tier) &amp; 8 Riset Menu</h3>
        <ul style="margin-bottom:0.5rem;">${tyData.equipmentUpgrades.map((e) => `<li><strong>${esc(e.name)}:</strong> ${esc(e.effect)}</li>`).join("")}</ul>
        <p style="font-size:0.8rem;color:var(--ink-mute);"><strong>8 Resep 3D:</strong> ${esc(tyData.recipes.join(" · "))}</p>
      </div>
      <div class="info-box">
        <h3>6 Upgrade Bisnis</h3>
        <ul>${tyData.businessUpgrades.map((u) => `<li><strong>${esc(u.name)}:</strong> ${esc(u.effect)}</li>`).join("")}</ul>
      </div>
      <div class="info-box">
        <h3>Sistem Rebirth 2× &amp; Log Iterasi</h3>
        <p style="font-size:0.82rem;margin-bottom:0.35rem;"><strong>${esc(tyData.rebirthSystem.formula)}</strong> — ${esc(tyData.rebirthSystem.multiplier)} ${esc(tyData.rebirthSystem.preserved)}</p>
        <ul>${tyData.devIterations.map((d) => `<li><strong>${esc(d.phase)}:</strong> ${esc(d.note)}</li>`).join("")}</ul>
      </div>`;
  }

  /* --- 9. Links & Deliverables --- */
  const concData = data.conclusionData;
  const pipelineEl = document.getElementById("lb-pipeline-grid");
  if (pipelineEl) {
    pipelineEl.innerHTML = concData.pipeline
      .map(
        (p) => `
      <div class="info-box">
        <span class="status-badge status-badge--verified" style="margin-bottom:0.35rem;">${esc(p.step)}</span>
        <strong style="display:block;font-size:0.9rem;">${esc(p.title)}</strong>
        <p style="font-size:0.8rem;color:var(--ink-mute);margin-top:0.2rem;">${esc(p.detail)}</p>
      </div>`
      )
      .join("");
  }

  const docsEl = document.getElementById("lb-documents-list");
  if (docsEl) {
    docsEl.innerHTML = concData.documentsList
      .map(
        (d) => `
      <div class="info-box">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;margin-bottom:0.3rem;">
          <strong>${esc(d.name)}</strong>
          ${statusBadgeHtml("VERIFIED")}
        </div>
        <p style="font-size:0.83rem;color:var(--ink-mute);">${esc(d.scope)}</p>
        <p style="font-size:0.79rem;color:var(--verified-tx);font-weight:700;margin-top:0.25rem;">${esc(d.status)}</p>
      </div>`
      )
      .join("");
  }

  const extLinksEl = document.getElementById("lb-external-links");
  if (extLinksEl) {
    extLinksEl.innerHTML = concData.externalLinks
      .map(
        (l) => `
      <a class="nav-btn ${l.primary ? "nav-btn--primary" : ""}" href="${esc(l.href)}" ${l.href.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""}>
        <span>${esc(l.label)}</span>
        <span aria-hidden="true">&#8599;</span>
      </a>`
      )
      .join("");
  }

  /* --- 10. Scroll-Spy (9 Chapters) --- */
  const tocLinks = Array.from(document.querySelectorAll(".toc-link"));
  const chapters = Array.from(document.querySelectorAll(".lb-chapter[id]"));
  let currentChapterId = "sec-overview";

  function setActiveChapter(id) {
    if (!id || id === currentChapterId) return;
    currentChapterId = id;
    tocLinks.forEach((link) => {
      const match = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", match);
      if (match) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  if ("IntersectionObserver" in window && chapters.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        if (visible[0]) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: "-18% 0px -55% 0px", threshold: [0.05, 0.25] }
    );
    chapters.forEach((sec) => spyObserver.observe(sec));
  }

  /* --- 11. Top-Layer macOS/iOS Game Launcher Modal --- */
  const gameModal = document.getElementById("lb-game-modal");
  const gameModalTitle = document.getElementById("lb-game-modal-title");
  const gameModalBadge = document.getElementById("lb-game-modal-badge");
  const gameModalNewTab = document.getElementById("lb-game-modal-newtab");
  const gameModalStaticPill = document.getElementById("lb-game-modal-static-pill");
  const gameModalBody = document.getElementById("lb-game-modal-body");
  const gameExpandBtn = document.getElementById("lb-game-tl-expand");

  const STANDBY_TEXT = {
    tycoon: "Standby · WebGL Belum Dimuat",
    cashier: "Standby · Simulasi Kasir"
  };

  let activeGameKey = null;
  let activeCashierHandle = null;
  let lastGameTrigger = null;
  let prevBodyOverflow = "";
  let isGameExpanded = false;
  let closeTimer = null;
  let modalClosing = false;

  const prefersReducedMotion = () =>
    Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches);

  function setCardVisualState(key, active) {
    const card = document.querySelector(`[data-game-card="${key}"]`);
    const pill = document.querySelector(`[data-status-pill="${key}"]`);
    const statusText = document.querySelector(`[data-status-text="${key}"]`);
    const ctaText = document.querySelector(`[data-cta-text="${key}"]`);
    card?.classList.toggle("is-active", active);
    pill?.classList.toggle("is-active", active);
    if (statusText) {
      statusText.textContent = active ? "Sedang Terbuka" : STANDBY_TEXT[key];
    }
    if (ctaText) {
      ctaText.textContent = active ? "Fokuskan Game" : "Buka Game";
    }
  }

  function updateExpandUi(expanded) {
    isGameExpanded = expanded;
    gameModal?.classList.toggle("is-expanded", expanded);
    if (gameExpandBtn) {
      const label = expanded ? "Kembalikan ukuran jendela" : "Perbesar jendela game";
      gameExpandBtn.setAttribute("aria-label", label);
      gameExpandBtn.title = expanded ? "Ukuran Normal" : "Perbesar";
    }
    const footerToggle = gameModalBody?.querySelector("[data-tycoon-expand-toggle]");
    if (footerToggle) {
      footerToggle.textContent = expanded ? "Ukuran Potret" : "Perbesar";
    }
  }

  function cleanupGameModal() {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    modalClosing = false;

    if (activeCashierHandle && typeof activeCashierHandle.unmount === "function") {
      try {
        activeCashierHandle.unmount();
      } catch {}
    }
    activeCashierHandle = null;

    if (gameModalBody) {
      gameModalBody.innerHTML = "";
    }

    if (activeGameKey) {
      setCardVisualState(activeGameKey, false);
      activeGameKey = null;
    }

    if (gameModal) {
      gameModal.classList.remove("is-closing", "is-expanded", "lb-game-dialog--cashier");
      gameModal.returnValue = "";
    }
    isGameExpanded = false;

    document.body.style.overflow = prevBodyOverflow;
    window.portfolioLenis?.start?.();

    const triggerToFocus = lastGameTrigger;
    lastGameTrigger = null;
    if (triggerToFocus) {
      window.requestAnimationFrame(() => {
        triggerToFocus.focus?.({ preventScroll: true });
      });
    }
  }

  function requestCloseGameModal({ instant = false } = {}) {
    if (!gameModal || !gameModal.open || modalClosing) return;
    if (instant || prefersReducedMotion()) {
      gameModal.close();
      return;
    }
    modalClosing = true;
    gameModal.classList.add("is-closing");
    closeTimer = window.setTimeout(() => {
      if (gameModal.open) gameModal.close();
    }, 190);
  }

  function openGameModal(gameKey, triggerEl) {
    if (!gameModal || !gameModalBody) return;
    if (activeGameKey && activeGameKey !== gameKey) {
      cleanupGameModal();
    }
    lastGameTrigger = triggerEl || document.querySelector(`[data-launch-game="${gameKey}"]`);
    activeGameKey = gameKey;
    prevBodyOverflow = document.body.style.overflow || "";
    document.body.style.overflow = "hidden";
    window.portfolioLenis?.stop?.();

    const isTycoon = gameKey === "tycoon";
    gameModal.classList.remove("is-closing");
    gameModal.classList.toggle("lb-game-dialog--cashier", !isTycoon);
    updateExpandUi(false);

    if (gameModalTitle) {
      gameModalTitle.textContent = isTycoon
        ? "Lemon Bread Tycoon 3D"
        : "Lemon Bread Cashier Experience";
    }
    if (gameModalBadge) {
      gameModalBadge.textContent = isTycoon ? "Live WebGL" : "Simulasi POS";
    }
    if (gameModalNewTab) {
      gameModalNewTab.hidden = !isTycoon;
      if (isTycoon && tyData?.gameSrc) {
        gameModalNewTab.href = tyData.gameSrc;
      }
    }
    if (gameModalStaticPill) {
      gameModalStaticPill.hidden = isTycoon;
    }

    gameModalBody.innerHTML = "";
    if (isTycoon) {
      const shell = document.createElement("div");
      shell.className = "lb-game-tycoon-shell";

      const stage = document.createElement("div");
      stage.className = "lb-game-iframe-stage";

      const iframe = document.createElement("iframe");
      iframe.className = "lb-game-iframe";
      iframe.dataset.testid = "tycoon-modal-iframe";
      iframe.src = tyData?.gameSrc || "../assets/lemon-bread/game/lemon-bread-tycoon-3d.html";
      iframe.title = "Lemon Bread Tycoon 3D";
      stage.appendChild(iframe);

      const footer = document.createElement("div");
      footer.className = "lb-game-tycoon-footer";
      const hint = document.createElement("span");
      hint.textContent = "Ketuk area 3D untuk memanggang · Geser horizontal untuk memiringkan kamera · Progres tersimpan lokal.";
      const expandToggle = document.createElement("button");
      expandToggle.type = "button";
      expandToggle.dataset.tycoonExpandToggle = "true";
      expandToggle.textContent = "Perbesar";
      expandToggle.addEventListener("click", () => updateExpandUi(!isGameExpanded));
      footer.appendChild(hint);
      footer.appendChild(expandToggle);

      shell.appendChild(stage);
      shell.appendChild(footer);
      gameModalBody.appendChild(shell);
    } else {
      const shell = document.createElement("div");
      shell.className = "lb-game-cashier-shell";
      gameModalBody.appendChild(shell);

      if (typeof window.mountLemonBreadCashierGame === "function") {
        activeCashierHandle = window.mountLemonBreadCashierGame(shell) || null;
      } else {
        shell.innerHTML = `<div class="info-box" style="margin:1.5rem;"><strong>Modul Simulasi Kasir Belum Siap</strong><p style="font-size:0.86rem;color:var(--ink-mute);margin-top:0.25rem;">Muat ulang halaman atau coba beberapa saat lagi.</p></div>`;
      }
    }

    setCardVisualState("tycoon", isTycoon);
    setCardVisualState("cashier", !isTycoon);

    if (!gameModal.open) {
      gameModal.showModal();
    }
  }

  document.querySelectorAll("[data-launch-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openGameModal(btn.dataset.launchGame, btn);
    });
  });

  document.getElementById("lb-game-tl-close")?.addEventListener("click", () => requestCloseGameModal());
  document.getElementById("lb-game-tl-min")?.addEventListener("click", () => requestCloseGameModal());
  document.getElementById("lb-game-btn-min")?.addEventListener("click", () => requestCloseGameModal());
  document.getElementById("lb-game-btn-close")?.addEventListener("click", () => requestCloseGameModal());
  gameExpandBtn?.addEventListener("click", () => updateExpandUi(!isGameExpanded));

  gameModal?.addEventListener("cancel", (e) => {
    e.preventDefault();
    requestCloseGameModal({ instant: true });
  });

  gameModal?.addEventListener("close", () => {
    cleanupGameModal();
  });

  /* --- 12. Native <dialog> Fullscreen (Arch) & Lightbox --- */
  const fsDialog = document.getElementById("lb-fullscreen-dialog");
  const fsTitle = document.getElementById("lb-fs-title");
  const fsIframe = document.getElementById("lb-fs-iframe");
  const lbDialog = document.getElementById("lb-lightbox-dialog");
  const lbTitle = document.getElementById("lb-lb-title");
  const lbImg = document.getElementById("lb-lb-img");
  const lbCaption = document.getElementById("lb-lb-caption");

  function openFullscreenFrame(title, src, isArch) {
    if (!fsDialog || !fsIframe) return;
    if (fsTitle) fsTitle.textContent = title;
    fsIframe.src = src;
    fsIframe.onload = isArch ? () => syncIframeTheme(fsIframe) : null;
    fsDialog.showModal();
  }

  fsDialog?.addEventListener("close", () => {
    fsDialog.returnValue = "";
    if (fsIframe) fsIframe.src = "about:blank";
  });

  lbDialog?.addEventListener("close", () => {
    lbDialog.returnValue = "";
  });

  archFullscreenBtn?.addEventListener("click", () => {
    openFullscreenFrame(activeArchView.label, activeArchView.src, true);
  });

  galleryEl?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-asset-id]");
    if (!card || !lbDialog || !lbImg) return;
    const asset = data.brandGalleryAssets.find((a) => a.id === card.dataset.assetId);
    if (!asset) return;
    if (lbTitle) lbTitle.textContent = `${asset.title} (${asset.dimensions})`;
    lbImg.src = asset.src;
    lbImg.alt = asset.title;
    if (lbCaption) lbCaption.textContent = asset.role;
    lbDialog.showModal();
  });

  /* Progressive light-dismiss fallback when <dialog closedby="any"> is missing */
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const outside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = outside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && outside(e, dialog)) {
          if (dialog === gameModal) requestCloseGameModal();
          else dialog.close();
        }
      });
    });
  }
})();
