/**
 * Logika Landing Page Al-Mahrajan Al-'Araby VII (index.html)
 * - Render timeline & katalog 12 cabang lomba (Individu & Grup)
 * - Filter kategori & modal Petunjuk Teknis (Juknis) lengkap
 * - Info rekening pembayaran & tombol salin nomor rekening + link Google Form
 */
(function () {
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("open"));
    });
  }

  // Isi info pembayaran & Google Form dari config
  document.getElementById("bankName").textContent = APP_CONFIG.BANK_INFO.bankName;
  document.getElementById("bankRek").textContent = APP_CONFIG.BANK_INFO.accountNumber;
  document.getElementById("bankHolder").textContent = APP_CONFIG.BANK_INFO.accountHolder;
  document.getElementById("holderText").textContent = APP_CONFIG.BANK_INFO.accountHolder;
  document.getElementById("googleFormBtn").href = APP_CONFIG.GOOGLE_FORM_URL;

  const copyRekBtn = document.getElementById("copyRekBtn");
  if (copyRekBtn) {
    copyRekBtn.addEventListener("click", () => {
      AppUtils.copyText(APP_CONFIG.BANK_INFO.accountNumber, copyRekBtn);
    });
  }

  // Render Timeline
  const timelineGrid = document.getElementById("timelineGrid");
  if (timelineGrid) {
    timelineGrid.innerHTML = APP_CONFIG.TIMELINE.map(
      (item, idx) => `
      <div class="flow-step">
        <div class="flow-num">${idx + 1}</div>
        <div>
          <span class="tag tag-level" style="margin-bottom: 6px;">${escapeHtml(item.date)}</span>
          <h3>${escapeHtml(item.title)}</h3>
          <p>${escapeHtml(item.desc)}</p>
        </div>
      </div>`
    ).join("");
  }

  // Render Katalog Lomba
  const competitionGrid = document.getElementById("competitionGrid");
  const filterBar = document.getElementById("filterBar");
  let activeFilter = "all";

  function renderCompetitions() {
    if (!competitionGrid) return;
    const filtered = APP_CONFIG.COMPETITIONS.filter((comp) => {
      if (activeFilter === "all") return true;
      if (activeFilter === "grup") return comp.type === "grup";
      return comp.mode === activeFilter;
    });

    competitionGrid.innerHTML = filtered
      .map((comp) => {
        const juknis = JUKNIS_DATA[comp.id];
        const modeTag =
          comp.mode === "Online"
            ? `<span class="tag tag-online">Online / Daring</span>`
            : `<span class="tag tag-offline">Offline / Luring</span>`;
        const typeTag =
          comp.type === "grup"
            ? `<span class="tag tag-team">Grup (${comp.teamSize} Orang)</span>`
            : `<span class="tag tag-level">Individu</span>`;
        const feeText = comp.feeForeign
          ? `${AppUtils.formatRupiah(comp.fee)} / ${comp.feeForeign}`
          : AppUtils.formatRupiah(comp.fee);

        return `
        <article class="comp-card">
          <div>
            <div class="comp-tags">
              ${modeTag}
              ${typeTag}
              <span class="tag tag-level">${escapeHtml(comp.level)}</span>
            </div>
            <h3>${juknis ? juknis.number + ". " : ""}${escapeHtml(comp.name)}</h3>
            <p>${escapeHtml(juknis ? juknis.summary : "")}</p>
          </div>
          <div>
            <div class="comp-meta">
              <div><span class="comp-fee">${escapeHtml(feeText)}</span> <small style="color: var(--text-muted);">${comp.type === "grup" ? "/ grup" : "/ peserta"}</small></div>
              <div><strong>Utusan:</strong> ${escapeHtml(comp.quotaPerInstansi)}</div>
              <div><strong>PJ Lomba:</strong> ${escapeHtml(comp.pjName)}${comp.pjPhone ? ` (${escapeHtml(comp.pjPhone)})` : ""}</div>
            </div>
            <div class="comp-actions" style="margin-top: 12px;">
              <button type="button" class="btn btn-outline btn-sm" data-open-juknis="${escapeHtml(comp.id)}">📖 Baca Juknis</button>
              <a href="${escapeHtml(APP_CONFIG.GOOGLE_FORM_URL)}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Daftar →</a>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      activeFilter = btn.getAttribute("data-filter") || "all";
      filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCompetitions();
    });
  }

  // Modal Juknis
  const modal = document.getElementById("juknisModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBadge = document.getElementById("modalBadge");
  const modalBody = document.getElementById("modalBody");
  const modalRegisterBtn = document.getElementById("modalRegisterBtn");
  const modalPayBtn = document.getElementById("modalPayBtn");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCloseFooterBtn = document.getElementById("modalCloseFooterBtn");

  function openJuknisModal(compId) {
    const comp = APP_CONFIG.COMPETITIONS.find((c) => c.id === compId);
    const juknis = JUKNIS_DATA[compId];
    if (!comp || !juknis || !modal) return;

    modalBadge.textContent = juknis.badge;
    modalTitle.textContent = `${juknis.number}. ${juknis.title}`;
    modalRegisterBtn.href = APP_CONFIG.GOOGLE_FORM_URL;

    const waUrl = AppUtils.formatWhatsAppLink(
      comp.pjPhone,
      `Assalamu'alaikum, saya ingin bertanya terkait lomba ${comp.name} Al-Mahrajan Al-'Araby VII.`
    );

    const sectionsHtml = juknis.sections
      .map((sec) => {
        const subLink = sec.submissionLink
          ? `<div class="alert alert-info" style="margin-top: 10px; margin-bottom: 0;">
               <strong>Tautan Pengumpulan Karya:</strong><br/>
               <a href="${escapeHtml(sec.submissionLink.url)}" target="_blank" rel="noopener">${escapeHtml(sec.submissionLink.url)}</a>
             </div>`
          : "";
        return `
        <div>
          <h4 style="margin: 0 0 8px; color: var(--primary-dark);">${escapeHtml(sec.heading)}</h4>
          <ul style="margin: 0; padding-left: 20px; display: grid; gap: 6px; font-size: 0.92rem;">
            ${sec.items.map((it) => `<li>${escapeHtml(it)}</li>`).join("")}
          </ul>
          ${subLink}
        </div>`;
      })
      .join("");

    const criteriaHtml = `
      <div>
        <h4 style="margin: 0 0 8px; color: var(--primary-dark);">Kriteria &amp; Bobot Penilaian</h4>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Aspek Penilaian</th>
                <th>Bobot</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              ${juknis.criteria
                .map(
                  (row) => `
                <tr>
                  <td><strong>${escapeHtml(row.aspek)}</strong></td>
                  <td>${escapeHtml(row.bobot)}</td>
                  <td>${escapeHtml(row.ket)}</td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>`;

    modalBody.innerHTML = `
      <div class="alert alert-success" style="margin-bottom: 0;">
        <strong>Ringkasan Cepat:</strong> ${escapeHtml(juknis.summary)}
        <div style="margin-top: 8px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center;">
          <span><strong>Biaya:</strong> ${escapeHtml(AppUtils.formatRupiah(comp.fee))}${comp.feeForeign ? ` / ${escapeHtml(comp.feeForeign)}` : ""} ${comp.type === "grup" ? "(per grup)" : ""}</span>
          <span>•</span>
          <span><strong>Rekening:</strong> ${escapeHtml(APP_CONFIG.BANK_INFO.bankShort)} ${escapeHtml(APP_CONFIG.BANK_INFO.accountNumber)} a.n. ${escapeHtml(APP_CONFIG.BANK_INFO.accountHolder)}</span>
          ${waUrl ? `<a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-outline btn-sm" style="margin-left: auto;">💬 Hubungi PJ (${escapeHtml(comp.pjName)})</a>` : ""}
        </div>
      </div>
      ${sectionsHtml}
      ${criteriaHtml}
    `;

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeJuknisModal() {
    if (!modal) return;
    modal.classList.remove("open");
    document.body.style.overflow = "";
  }

  if (competitionGrid) {
    competitionGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-open-juknis]");
      if (!btn) return;
      openJuknisModal(btn.getAttribute("data-open-juknis"));
    });
  }

  if (modalPayBtn) modalPayBtn.addEventListener("click", closeJuknisModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeJuknisModal);
  if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener("click", closeJuknisModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeJuknisModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeJuknisModal();
  });

  renderCompetitions();
})();
