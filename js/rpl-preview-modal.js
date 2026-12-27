(function () {
  const DECKS = {
    "lemon-bread": {
      kicker: "Presentasi RPL 01 · 11 Slide",
      title: "Lemon Bread — Analisis Bisnis & Pemasaran",
      pdfUrl: "rpl-presentations/Lemon_Bread_Portofolio_RPL.pdf",
      pdfName: "Lemon_Bread_Portofolio_RPL.pdf",
      previewDir: "rpl-presentations/previews/lemon-bread",
      slides: [
        "Sampul · Konsep Usaha Kuliner & Kios Mikro 2 × 2 m",
        "Konsep Bisnis & Proposisi Nilai",
        "Target Pasar & Segmentasi (n = 31)",
        "Temuan Utama Survei Riset Pasar Eksploratif",
        "Strategi Penetapan Harga & Paket Kombo",
        "Strategi Produk & Kurasi Menu",
        "Perencanaan Operasional & Arsitektur Kios 2 × 2 m",
        "Simulasi Modal Awal & Kelayakan Bisnis (BEP)",
        "Gamifikasi Merek · Lemon Bread Tycoon 3D Interaktif",
        "Simulasi Kasir 2D · Lemon Bread Cashier Experience",
        "Kesimpulan & Pemetaan Kompetensi RPL"
      ]
    },
    "ruang-kuliah": {
      kicker: "Presentasi RPL 02 · 9 Slide",
      title: "Ruang Kuliah — Platform Pembelajaran Digital",
      pdfUrl: "rpl-presentations/Ruang_Kuliah_Portofolio_RPL.pdf",
      pdfName: "Ruang_Kuliah_Portofolio_RPL.pdf",
      previewDir: "rpl-presentations/previews/ruang-kuliah",
      slides: [
        "Sampul · Platform Pembelajaran Digital Berbantuan AI",
        "Gambaran Proyek & Siklus Belajar Mahasiswa",
        "Analisis Lima Hambatan Belajar Mandiri",
        "Solusi & Fitur Aktif Terverifikasi Kode Sumber",
        "Pengalaman Pengguna (Alur 6 Langkah)",
        "Garis Waktu Pengembangan (v1.0 hingga Alpha 4)",
        "Teknologi & Arsitektur Sistem Empat Lapisan",
        "Hasil, Evaluasi & Bukti Implementasi",
        "Kesimpulan & Pemetaan Kompetensi RPL"
      ]
    },
    "lariso": {
      kicker: "Presentasi RPL 03 · 9 Slide",
      title: "Lariso — Identitas Merek & Pengembangan Digital",
      pdfUrl: "rpl-presentations/Lariso_Portofolio_RPL.pdf",
      pdfName: "Lariso_Portofolio_RPL.pdf",
      previewDir: "rpl-presentations/previews/lariso",
      slides: [
        "Sampul · Jajaran Kemasan Multi-Varian Lariso",
        "Gambaran Proyek & Tujuan Transformasi Merek",
        "Permasalahan & Peluang UMKM",
        "Konsep Produk & Sistem Identitas Visual",
        "Strategi Pengembangan Merek & Pemasaran",
        "Proses Desain & Iterasi Kemasan Pouch 50g",
        "Teknologi & Prototipe Website Promosi",
        "Hasil, Evaluasi & Dokumentasi Proyek",
        "Kesimpulan & Pemetaan Kompetensi RPL"
      ]
    },
    "ikm": {
      kicker: "Presentasi RPL 04 · 10 Slide",
      title: "IKM — Desain Tas Promosi & Merchandise Ritel",
      pdfUrl: "rpl-presentations/IKM_Desain_Tas_Promosi_Portofolio_RPL.pdf",
      pdfName: "IKM_Desain_Tas_Promosi_Portofolio_RPL.pdf",
      previewDir: "rpl-presentations/previews/ikm",
      slides: [
        "Sampul · Desain Tas Promosi & Merchandise Ritel Offline",
        "Gambaran Peran B2B & Skala 226 Arsip Nyata",
        "Strategi Daya Tarik Pelanggan (Customer Attraction)",
        "Peta Merek Utama & Segmentasi Pasar",
        "Sorotan Merek · Dancow (Kuning · 6 Desain)",
        "Sorotan Merek · Milo (Hijau · 6 Desain)",
        "Sorotan Merek · Lactogrow (Biru Royal · 6 Desain)",
        "Sorotan Merek · Nescafé (Krim Latte · 6 Desain)",
        "Alur Produksi 6 Tahap, Variasi Format & Validasi Bukti",
        "Kesimpulan & Pemetaan Kurikulum 2019 ITB AD"
      ]
    },
    "dive-down": {
      kicker: "Presentasi RPL 05 · 9 Slide",
      title: "Dive Down Guide · Platform Pengetahuan Komunitas",
      pdfUrl: "rpl-presentations/Dive_Down_Guide_Portofolio_RPL.pdf",
      pdfName: "Dive_Down_Guide_Portofolio_RPL.pdf",
      previewDir: "rpl-presentations/previews/dive-down",
      slides: [
        "Sampul · Platform Pengetahuan Komunitas & Inbound Organik",
        "Strategi Value-First: Menarik Audiens Tanpa Iklan Berbayar",
        "Permasalahan Fragmentasi Informasi & Solusi Terpusat",
        "Distribusi Katalog per Bioma & Rekonsiliasi Live vs Lokal",
        "Alur Perjalanan Pemain 5 Tahap & Evaluasi Nilai Mutasi",
        "Sistem Progresi Rebirth (R1-R10) & Strategi Retensi",
        "Arsitektur Web Statis, Devlog Update 8 & Kredit Sumber",
        "Verifikasi Capaian Produk vs Batasan Transparan",
        "Kesimpulan & Pemetaan Kurikulum 2019 ITB AD"
      ]
    },
    "fortress": {
      kicker: "Presentasi RPL 06 · 9 Slide",
      title: "Fortress · Pemasaran Digital & Administrasi HR (PKL)",
      pdfUrl: "rpl-presentations/Fortress_Marketing_HR_Portofolio_RPL.pdf",
      pdfName: "Fortress_Marketing_HR_Portofolio_RPL.pdf",
      previewDir: "rpl-presentations/previews/fortress",
      slides: [
        "Sampul · Dokumentasi PKL Pemasaran Digital & Administrasi HR",
        "Pemisahan Tugas Mandiri vs Tugas Dukungan Operasional",
        "Distribusi 4 Kanal Digital & Copywriting Regional SEO",
        "Arsitektur Basis Data Excel: 7 Lembar Kerja & 17.426 Sel",
        "Bank 1.604 Kata Kunci & Pelacakan 81 Wilayah Jateng-Jatim",
        "Data Rekap Kampanye Digital Internal (Arsip Sheet1 2022)",
        "Alur 4 Tahap Dukungan Rekrutmen & Kerahasiaan Pelamar",
        "Digitalisasi Arsip Web Explorer & Refleksi Lintas Fungsi",
        "Kesimpulan & Pemetaan Kurikulum 2019 ITB AD"
      ]
    },
    "personal-gfx": {
      kicker: "Presentasi RPL 07 · 9 Slide",
      title: "Koleksi Desain GFX Pribadi & Konten Promosi Visual",
      pdfUrl: "rpl-presentations/Koleksi_GFX_Pribadi_Portofolio_RPL.pdf",
      pdfName: "Koleksi_GFX_Pribadi_Portofolio_RPL.pdf",
      previewDir: "rpl-presentations/previews/personal-gfx",
      slides: [
        "Sampul · Galeri Komunikasi Visual & Promosi Digital",
        "Posisi Koleksi GFX Pribadi dalam Manajemen Pemasaran",
        "Komposisi Arsip Terverifikasi: 27 Karya Aktif di Disk",
        "Anatomi Daya Tarik Visual: Komposisi Poster Karakter 4:5",
        "Gaya Eksperimental: Halftone, Perspektif & Multi-Rasio",
        "Bedah 2 Feeds Post: KEN 2025 Bali & Hari Santri 2026",
        "Alur Produksi Kreatif 5 Tahap & Galeri Web Interaktif",
        "Nilai Bisnis Freelance & Batasan Transparan HKI",
        "Kesimpulan & Pemetaan Kurikulum 2019 ITB AD"
      ]
    }
  };

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function init() {
    const dialog = document.getElementById("rpl-preview-dialog");
    if (!dialog) return;

    const kickerEl = document.getElementById("rpl-preview-kicker");
    const titleEl = document.getElementById("rpl-preview-title");
    const openPdfEl = document.getElementById("rpl-preview-open-pdf");
    const downloadPdfEl = document.getElementById("rpl-preview-download-pdf");
    const fallbackLinkEl = document.getElementById("rpl-pdf-fallback-link");
    const jumpNav = document.getElementById("rpl-preview-jump");
    const scrollPane = document.getElementById("rpl-preview-scroll");
    const pdfPane = document.getElementById("rpl-pdf-pane");
    const pdfFrameHost = document.getElementById("rpl-pdf-frame-host");
    const modeButtons = Array.from(dialog.querySelectorAll("[data-rpl-mode]"));

    let activeDeck = null;
    let slideObserver = null;

    function disconnectObserver() {
      if (slideObserver) {
        slideObserver.disconnect();
        slideObserver = null;
      }
    }

    function clearPdfFrame() {
      if (pdfFrameHost) {
        pdfFrameHost.innerHTML = "";
      }
    }

    function setActivePill(index) {
      if (!jumpNav) return;
      jumpNav.querySelectorAll(".rpl-jump-pill").forEach((pill) => {
        const isCurrent = pill.getAttribute("data-slide-idx") === String(index);
        pill.classList.toggle("is-active", isCurrent);
        pill.setAttribute("aria-current", isCurrent ? "true" : "false");
      });
    }

    function setMode(mode) {
      const isPdf = mode === "pdf";
      modeButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", btn.getAttribute("data-rpl-mode") === mode ? "true" : "false");
      });
      if (jumpNav) jumpNav.hidden = isPdf;
      if (scrollPane) scrollPane.hidden = isPdf;
      if (pdfPane) pdfPane.hidden = !isPdf;

      if (isPdf && activeDeck && pdfFrameHost && !pdfFrameHost.querySelector("iframe")) {
        const iframe = document.createElement("iframe");
        iframe.className = "rpl-pdf-iframe";
        iframe.title = "PDF Asli — " + activeDeck.title;
        iframe.src = activeDeck.pdfUrl + "#toolbar=1&navpanes=0&view=FitH";
        pdfFrameHost.appendChild(iframe);
      } else if (!isPdf) {
        clearPdfFrame();
      }
    }

    function setupObserver() {
      disconnectObserver();
      if (!("IntersectionObserver" in window) || !scrollPane) return;
      const frames = scrollPane.querySelectorAll(".rpl-slide-frame");
      if (!frames.length) return;

      const ratios = new Map();
      slideObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
          });
          let bestEl = null;
          let bestRatio = 0;
          ratios.forEach((ratio, el) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestEl = el;
            }
          });
          if (bestEl) {
            setActivePill(bestEl.getAttribute("data-slide-idx"));
          }
        },
        {
          root: scrollPane,
          threshold: [0.25, 0.5, 0.75]
        }
      );
      frames.forEach((frame) => slideObserver.observe(frame));
    }

    function renderDeck(deck) {
      activeDeck = deck;
      if (kickerEl) kickerEl.textContent = deck.kicker;
      if (titleEl) titleEl.textContent = deck.title;
      if (openPdfEl) openPdfEl.setAttribute("href", deck.pdfUrl);
      if (downloadPdfEl) {
        downloadPdfEl.setAttribute("href", deck.pdfUrl);
        downloadPdfEl.setAttribute("download", deck.pdfName);
      }
      if (fallbackLinkEl) fallbackLinkEl.setAttribute("href", deck.pdfUrl);

      if (jumpNav) {
        jumpNav.innerHTML = "";
        const lbl = document.createElement("span");
        lbl.className = "rpl-jump-label";
        lbl.textContent = "Slide:";
        jumpNav.appendChild(lbl);

        deck.slides.forEach((slideTitle, idx) => {
          const num = idx + 1;
          const pill = document.createElement("button");
          pill.type = "button";
          pill.className = "rpl-jump-pill" + (num === 1 ? " is-active" : "");
          pill.setAttribute("data-slide-idx", String(num));
          pill.setAttribute("aria-label", "Ke Slide " + num + ": " + slideTitle);
          pill.setAttribute("aria-current", num === 1 ? "true" : "false");
          pill.textContent = pad2(num);
          pill.addEventListener("click", () => {
            const target = document.getElementById("rpl-slide-" + num);
            if (!target) return;
            const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            target.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
            setActivePill(num);
          });
          jumpNav.appendChild(pill);
        });
      }

      if (scrollPane) {
        scrollPane.innerHTML = "";
        deck.slides.forEach((slideTitle, idx) => {
          const num = idx + 1;
          const fig = document.createElement("figure");
          fig.className = "rpl-slide-frame";
          fig.id = "rpl-slide-" + num;
          fig.setAttribute("data-slide-idx", String(num));

          const img = document.createElement("img");
          img.src = deck.previewDir + "/slide-" + pad2(num) + ".webp?v=20261227-5";
          img.alt = deck.title + " — Slide " + num + ": " + slideTitle;
          img.width = 1440;
          img.height = 810;
          img.decoding = "async";
          img.loading = num <= 2 ? "eager" : "lazy";

          const cap = document.createElement("figcaption");
          cap.className = "rpl-slide-cap";

          const strong = document.createElement("strong");
          strong.textContent = slideTitle;

          const count = document.createElement("span");
          count.textContent = pad2(num) + " / " + pad2(deck.slides.length);

          cap.appendChild(strong);
          cap.appendChild(count);
          fig.appendChild(img);
          fig.appendChild(cap);
          scrollPane.appendChild(fig);
        });
        scrollPane.scrollTop = 0;
      }

      clearPdfFrame();
      setMode("slides");
      setupObserver();
    }

    function openDeck(slug) {
      const deck = DECKS[slug];
      if (!deck) return;
      renderDeck(deck);
      if (window.portfolioLenis && typeof window.portfolioLenis.stop === "function") {
        window.portfolioLenis.stop();
      }
      if (!dialog.open && typeof dialog.showModal === "function") {
        dialog.showModal();
      }
      if (scrollPane) {
        scrollPane.scrollTop = 0;
      }
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-rpl-preview]");
      if (!trigger) return;
      event.preventDefault();
      event.stopPropagation();
      openDeck(trigger.getAttribute("data-rpl-preview"));
    });

    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setMode(btn.getAttribute("data-rpl-mode") || "slides");
      });
    });

    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
      disconnectObserver();
      clearPdfFrame();
      if (window.portfolioLenis && typeof window.portfolioLenis.start === "function") {
        window.portfolioLenis.start();
      }
    });

    // Progressive-enhancement fallback for browsers lacking <dialog closedby="any"> (Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (ev) => {
        const r = dialog.getBoundingClientRect();
        return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
      };
      dialog.addEventListener("pointerdown", (ev) => {
        pressedOutside = isOutside(ev);
      });
      dialog.addEventListener("pointerup", (ev) => {
        if (pressedOutside && isOutside(ev) && dialog.open) {
          dialog.close();
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
