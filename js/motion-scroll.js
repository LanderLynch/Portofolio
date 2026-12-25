(function () {
  const prefersReducedMotion =
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {
    return;
  }

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;

  if (!gsap || !ScrollTrigger) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  /* --- 1. Lenis Smooth Scroll --- */
  let lenis = null;
  if (typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.15,
      easing: function (t) {
        return Math.min(1, 1.001 - Math.pow(2, -10 * t));
      },
      smoothWheel: true,
      touchMultiplier: 1.4,
      autoRaf: false
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    window.portfolioLenis = lenis;
  }

  const preventScrollSelectors = [
    "#mobile-menu-panel",
    "#project-modal",
    "#testimonial-modal",
    "#admin-popout",
    "#certificate-preview-modal",
    "#toefl-folder-modal",
    "#business-folder-modal",
    "#coursera-notes-modal",
    ".cert-modal-stage",
    "#coursera-glossary-list",
    "#toefl-preview-stage",
    "#business-preview-stage",
    "#guestbook-feed",
    "#rpl-preview-dialog",
    "#rpl-preview-scroll"
  ];

  function markPreventScrollContainers() {
    document.querySelectorAll(preventScrollSelectors.join(",")).forEach(function (el) {
      el.setAttribute("data-lenis-prevent", "");
    });
  }

  /* --- 2. Word-by-Word Heading Reveals --- */
  const headingSelector =
    ".hero-title, .ed-title, .hero h1, .social-hero h1, .log-hero h1, .changelog-hero h1, main > section:first-of-type h1";
  const headingTriggers = new Map();

  function wrapWordNode(wordText) {
    const mask = document.createElement("span");
    mask.className = "motion-word-mask";
    mask.setAttribute("aria-hidden", "true");

    const word = document.createElement("span");
    word.className = "motion-word";
    word.textContent = wordText;

    mask.appendChild(word);
    return mask;
  }

  function splitNodeRecursively(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = node.nodeValue || "";
      if (!text.trim()) {
        return;
      }

      const fragment = document.createDocumentFragment();
      const parts = text.split(/(\s+)/);
      parts.forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
        } else {
          fragment.appendChild(wrapWordNode(part));
        }
      });

      if (node.parentNode) {
        node.parentNode.replaceChild(fragment, node);
      }
      return;
    }

    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.classList && node.classList.contains("motion-word-mask")) {
        return;
      }
      Array.from(node.childNodes).forEach(splitNodeRecursively);
    }
  }

  function splitHeadingIntoWords(el) {
    if (!el || el.dataset.motionSplit === "true") {
      return;
    }

    const plainText = (el.innerText || el.textContent || "").trim().replace(/\s+/g, " ");
    if (!plainText) {
      return;
    }

    el.dataset.motionOriginalHtml = el.innerHTML;
    el.setAttribute("aria-label", plainText);
    Array.from(el.childNodes).forEach(splitNodeRecursively);
    el.dataset.motionSplit = "true";
  }

  function isAboveFoldOrPassed(el) {
    const rect = el.getBoundingClientRect();
    return rect.top <= window.innerHeight * 0.92;
  }

  function animateHeading(el, immediate) {
    if (!el) return;
    splitHeadingIntoWords(el);

    const words = el.querySelectorAll(".motion-word");
    if (!words.length) return;

    const existingTrigger = headingTriggers.get(el);
    if (existingTrigger) {
      existingTrigger.kill();
      headingTriggers.delete(el);
    }

    if (immediate || isAboveFoldOrPassed(el)) {
      gsap.fromTo(
        words,
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.08,
          delay: 0.06,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform,opacity"
        }
      );
      return;
    }

    const tween = gsap.fromTo(
      words,
      { yPercent: 110, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.72,
        stagger: 0.075,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: el,
          start: "top 92%",
          once: true
        }
      }
    );

    if (tween && tween.scrollTrigger) {
      headingTriggers.set(el, tween.scrollTrigger);
    }
  }

  function initHeadings(forceImmediateVisible) {
    const headings = Array.from(document.querySelectorAll(headingSelector));
    const uniqueHeadings = Array.from(new Set(headings));

    uniqueHeadings.forEach(function (el) {
      const isHero =
        el.classList.contains("hero-title") ||
        Boolean(el.closest(".hero, .social-hero, .log-hero, .changelog-hero"));
      animateHeading(el, forceImmediateVisible ? isAboveFoldOrPassed(el) : isHero);
    });
  }

  function restoreOriginalHeadings() {
    document.querySelectorAll('[data-motion-split="true"]').forEach(function (el) {
      const trigger = headingTriggers.get(el);
      if (trigger) {
        trigger.kill();
        headingTriggers.delete(el);
      }
      if (typeof el.dataset.motionOriginalHtml === "string") {
        el.innerHTML = el.dataset.motionOriginalHtml;
      }
      delete el.dataset.motionSplit;
    });
  }

  /* Restore headings BEFORE language-controls.js mutates text nodes */
  document.addEventListener(
    "click",
    function (event) {
      if (event.target && event.target.closest("[data-lang-value]")) {
        restoreOriginalHeadings();
      }
    },
    true
  );

  document.addEventListener("portfolio-language-change", function () {
    initHeadings(true);
    refreshMotion();
  });

  /* --- 3. Hero Supporting & Below-Fold Fade Reveals --- */
  const heroSupportSelector =
    ".hero-editorial-bio, .button-group, .social-links, .hero-portrait-wrap, .stats-grid .stat-card";
  const fadeTargetSelector = [
    ".ed-kicker",
    ".ed-count",
    ".about-image-container",
    ".about-info-grid .info-card",
    ".featured-work-row",
    ".project-card:not(.hidden)",
    ".skill-editorial-card",
    ".certification-shell",
    ".cert-preview-mini",
    ".guestbook-shell",
    ".hero-stats .hero-stat",
    ".filters-bar",
    ".certificate-card",
    ".timeline-entry",
    ".change-card",
    ".ig-profile-card",
    ".ig-post-card",
    ".fallback-box",
    ".log-card",
    ".entry-card"
  ].join(", ");

  function initHeroSupportFade() {
    const heroNodes = Array.from(document.querySelectorAll(heroSupportSelector));
    if (!heroNodes.length) return;

    heroNodes.forEach(function (el) {
      el.setAttribute("data-motion-hero", "true");
    });

    gsap.fromTo(
      heroNodes,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.62,
        stagger: 0.06,
        delay: 0.14,
        ease: "power2.out",
        clearProps: "transform,opacity"
      }
    );
  }

  function initFadeReveals() {
    const allTargets = Array.from(document.querySelectorAll(fadeTargetSelector)).filter(function (el) {
      return !el.classList.contains("hidden") && el.style.display !== "none";
    });

    if (!allTargets.length) return;

    const initialVisible = [];
    const belowFold = [];

    allTargets.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.95) {
        initialVisible.push(el);
      } else {
        el.setAttribute("data-motion-fade", "pending");
        belowFold.push(el);
      }
    });

    if (initialVisible.length) {
      gsap.fromTo(
        initialVisible,
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.58,
          stagger: 0.05,
          delay: 0.08,
          ease: "power2.out",
          overwrite: "auto",
          clearProps: "transform,opacity",
          onComplete: function () {
            initialVisible.forEach(function (el) {
              el.setAttribute("data-motion-fade", "done");
            });
          }
        }
      );
    }

    if (belowFold.length) {
      gsap.set(belowFold, { opacity: 0, y: 22 });
      ScrollTrigger.batch(belowFold, {
        start: "top bottom-=10px",
        once: true,
        onEnter: function (batch) {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.07,
            ease: "power2.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
            onComplete: function () {
              batch.forEach(function (el) {
                el.setAttribute("data-motion-fade", "done");
              });
            }
          });
        }
      });
    }
  }

  function revealVisiblePending() {
    const atPageBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
    const revealTargets = Array.from(
      document.querySelectorAll('[data-motion-fade="pending"], .project-card:not(.hidden), .certificate-card')
    ).filter(function (el) {
      if (el.classList.contains("hidden") || el.style.display === "none") {
        return false;
      }
      const computedOpacity = parseFloat(window.getComputedStyle(el).opacity);
      const rect = el.getBoundingClientRect();
      const inViewOrPassed = atPageBottom || rect.top <= window.innerHeight * 0.98;
      const isStuckHidden = computedOpacity < 0.99 && (inViewOrPassed || !el.hasAttribute("data-motion-fade"));
      return isStuckHidden;
    });

    if (revealTargets.length) {
      gsap.to(revealTargets, {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.04,
        ease: "power2.out",
        overwrite: "auto",
        clearProps: "transform,opacity",
        onComplete: function () {
          revealTargets.forEach(function (el) {
            el.setAttribute("data-motion-fade", "done");
          });
        }
      });
    }
  }

  let revealRafId = 0;
  window.addEventListener(
    "scroll",
    function () {
      if (revealRafId) return;
      revealRafId = requestAnimationFrame(function () {
        revealRafId = 0;
        revealVisiblePending();
      });
    },
    { passive: true }
  );

  function refreshMotion() {
    markPreventScrollContainers();
    revealVisiblePending();
    if (lenis && typeof lenis.resize === "function") {
      lenis.resize();
    }
    ScrollTrigger.refresh();
  }

  window.portfolioMotion = {
    refresh: refreshMotion
  };

  function bootMotion() {
    markPreventScrollContainers();
    initHeadings(false);
    initHeroSupportFade();
    initFadeReveals();
    ScrollTrigger.refresh();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootMotion, { once: true });
  } else {
    bootMotion();
  }

  window.addEventListener("load", function () {
    refreshMotion();
  });
})();
