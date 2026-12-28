(function () {
  const HIDDEN_SECTION_IDS = ["home", "about", "skills", "testimonials"];
  const HIDDEN_NAV_HREFS = ["#home", "#about", "#skills", "#testimonials", "changelog.html", "social.html"];
  const TOOLTIP_TEXT = "Lihat Portofolio untuk Penilaian RPL";

  let isRplFocus = false;
  let activeTimeline = null;

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function getSectionsToHide() {
    return HIDDEN_SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
  }

  function getSectionsToKeep() {
    return ["projects", "experience", "certification"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
  }

  function getNavItemsToHide() {
    const items = [];
    document.querySelectorAll("#desktop-sidebar-nav .nav-links li").forEach((li) => {
      const a = li.querySelector("a[href]");
      if (a && HIDDEN_NAV_HREFS.includes(a.getAttribute("href"))) {
        items.push(li);
      }
    });
    document.querySelectorAll(".mobile-menu-nav a[href], .footer-links a[href]").forEach((a) => {
      if (HIDDEN_NAV_HREFS.includes(a.getAttribute("href"))) {
        items.push(a);
      }
    });
    return items;
  }

  function createCornerToggle() {
    if (document.getElementById("rpl-focus-toggle")) {
      return document.getElementById("rpl-focus-toggle");
    }

    const titleContainer = document.querySelector(".portfolio-title-container");
    if (!titleContainer) return null;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.id = "rpl-focus-toggle";
    btn.className = "rpl-focus-toggle-btn";
    btn.setAttribute("aria-pressed", "false");
    btn.setAttribute("aria-label", "RPL Focus — " + TOOLTIP_TEXT);
    btn.setAttribute("data-tooltip", TOOLTIP_TEXT);
    btn.title = TOOLTIP_TEXT;
    btn.innerHTML =
      '<svg class="rpl-focus-toggle-icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M9 12.75 11.25 15 15 9.75"></path>' +
      '<path d="M9 3.75h6l4.5 4.5v8.25A2.25 2.25 0 0 1 17.25 18.75H6.75A2.25 2.25 0 0 1 4.5 16.5v-10.5A2.25 2.25 0 0 1 6.75 3.75H9Z"></path>' +
      "</svg>" +
      '<span class="rpl-focus-toggle-dot" aria-hidden="true"></span>' +
      '<span class="rpl-focus-toggle-label">RPL Focus</span>';

    // Ensure it sits directly below Furina Webmoji (#webmeji-toggle-btn)
    const webmejiBtn = document.getElementById("webmeji-toggle-btn");
    if (webmejiBtn && webmejiBtn.parentNode === titleContainer) {
      webmejiBtn.insertAdjacentElement("afterend", btn);
    } else {
      titleContainer.appendChild(btn);
    }

    return btn;
  }

  function syncToggleButtonsUI() {
    const labelText = isRplFocus ? "Exit RPL Focus" : "RPL Focus";
    const cornerBtn = document.getElementById("rpl-focus-toggle");
    if (cornerBtn) {
      cornerBtn.setAttribute("aria-pressed", isRplFocus ? "true" : "false");
      cornerBtn.setAttribute(
        "aria-label",
        isRplFocus ? "Exit RPL Focus — Kembali ke mode portofolio normal" : "RPL Focus — " + TOOLTIP_TEXT
      );
      const lbl = cornerBtn.querySelector(".rpl-focus-toggle-label");
      if (lbl) lbl.textContent = labelText;
    }

    const mobileBtn = document.getElementById("mobile-rpl-focus-toggle");
    const mobileLabel = document.getElementById("mobile-rpl-focus-label");
    if (mobileBtn) {
      mobileBtn.setAttribute("aria-pressed", isRplFocus ? "true" : "false");
    }
    if (mobileLabel) {
      mobileLabel.textContent = labelText;
    }
  }

  function refreshScrollAndMotion() {
    if (window.portfolioMotion && typeof window.portfolioMotion.refresh === "function") {
      window.portfolioMotion.refresh();
    } else if (window.ScrollTrigger && typeof window.ScrollTrigger.refresh === "function") {
      window.ScrollTrigger.refresh();
    }
    window.dispatchEvent(new Event("scroll"));
  }

  function scrollTopSmooth() {
    if (window.portfolioLenis && typeof window.portfolioLenis.scrollTo === "function") {
      window.portfolioLenis.scrollTo(0, { immediate: prefersReducedMotion() });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
  }

  function setRplFocusMode(enable) {
    if (enable === isRplFocus) return;
    isRplFocus = enable;
    syncToggleButtonsUI();

    const sectionsToHide = getSectionsToHide();
    const sectionsToKeep = getSectionsToKeep();
    const navItemsToHide = getNavItemsToHide();
    const banner = document.getElementById("rpl-focus-banner");
    const gsap = window.gsap;
    const reduced = prefersReducedMotion();

    if (activeTimeline) {
      activeTimeline.kill();
      activeTimeline = null;
    }

    if (enable) {
      if (!gsap || reduced) {
        document.body.classList.add("rpl-focus-mode");
        sectionsToHide.forEach((el) => el.classList.add("is-rpl-hidden"));
        navItemsToHide.forEach((el) => el.classList.add("is-rpl-hidden"));
        if (banner) banner.hidden = false;
        scrollTopSmooth();
        refreshScrollAndMotion();
        return;
      }

      const tl = gsap.timeline({
        onComplete: function () {
          activeTimeline = null;
          refreshScrollAndMotion();
        }
      });
      activeTimeline = tl;

      tl.to(sectionsToHide, {
        opacity: 0,
        y: -10,
        duration: 0.24,
        ease: "power2.out",
        stagger: 0.03
      })
        .to(
          navItemsToHide,
          {
            opacity: 0,
            duration: 0.2,
            ease: "power2.out"
          },
          "<"
        )
        .add(function () {
          document.body.classList.add("rpl-focus-mode");
          sectionsToHide.forEach((el) => {
            el.classList.add("is-rpl-hidden");
            gsap.set(el, { clearProps: "opacity,transform" });
          });
          navItemsToHide.forEach((el) => {
            el.classList.add("is-rpl-hidden");
            gsap.set(el, { clearProps: "opacity" });
          });
          if (banner) {
            banner.hidden = false;
          }
          scrollTopSmooth();
        });

      if (banner) {
        tl.fromTo(
          banner,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.34, ease: "power2.out", clearProps: "transform,opacity" }
        );
      }

      tl.fromTo(
        sectionsToKeep,
        { opacity: 0.85, y: 10 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: "power2.out", clearProps: "transform,opacity" },
        "<0.05"
      );
    } else {
      if (!gsap || reduced) {
        document.body.classList.remove("rpl-focus-mode");
        sectionsToHide.forEach((el) => el.classList.remove("is-rpl-hidden"));
        navItemsToHide.forEach((el) => el.classList.remove("is-rpl-hidden"));
        if (banner) banner.hidden = true;
        scrollTopSmooth();
        refreshScrollAndMotion();
        return;
      }

      const tl = gsap.timeline({
        onComplete: function () {
          activeTimeline = null;
          refreshScrollAndMotion();
        }
      });
      activeTimeline = tl;

      if (banner && !banner.hidden) {
        tl.to(banner, {
          opacity: 0,
          y: -10,
          duration: 0.2,
          ease: "power2.in"
        });
      }

      tl.add(function () {
        if (banner) {
          banner.hidden = true;
          gsap.set(banner, { clearProps: "transform,opacity" });
        }
        document.body.classList.remove("rpl-focus-mode");
        sectionsToHide.forEach((el) => el.classList.remove("is-rpl-hidden"));
        navItemsToHide.forEach((el) => el.classList.remove("is-rpl-hidden"));
        scrollTopSmooth();
      })
        .fromTo(
          sectionsToHide,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.3, stagger: 0.03, ease: "power2.out", clearProps: "transform,opacity" }
        )
        .fromTo(
          navItemsToHide,
          { opacity: 0 },
          { opacity: 1, duration: 0.24, ease: "power2.out", clearProps: "opacity" },
          "<"
        );
    }
  }

  function init() {
    const cornerBtn = createCornerToggle();
    const mobileBtn = document.getElementById("mobile-rpl-focus-toggle");
    const bannerExitBtn = document.getElementById("rpl-banner-exit-btn");

    const toggleHandler = function () {
      setRplFocusMode(!isRplFocus);
    };

    if (cornerBtn) {
      cornerBtn.addEventListener("click", toggleHandler);
    }
    if (mobileBtn) {
      mobileBtn.addEventListener("click", function () {
        toggleHandler();
        const closeMenu = document.getElementById("mobile-menu-close");
        if (closeMenu) closeMenu.click();
      });
    }
    if (bannerExitBtn) {
      bannerExitBtn.addEventListener("click", function () {
        setRplFocusMode(false);
      });
    }

    // Reposition directly after #webmeji-toggle-btn if webmeji.js mounts slightly later
    window.setTimeout(function () {
      const titleContainer = document.querySelector(".portfolio-title-container");
      const webmejiBtn = document.getElementById("webmeji-toggle-btn");
      const rplBtn = document.getElementById("rpl-focus-toggle");
      if (titleContainer && webmejiBtn && rplBtn && webmejiBtn.nextElementSibling !== rplBtn) {
        webmejiBtn.insertAdjacentElement("afterend", rplBtn);
      }
    }, 150);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
