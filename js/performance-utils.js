(function () {
  const IMAGE_NEAR_VIEWPORT_OFFSET = 280;

  function isNearViewport(element) {
    if (!element || typeof element.getBoundingClientRect !== "function") {
      return false;
    }

    const rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight + IMAGE_NEAR_VIEWPORT_OFFSET;
  }

  function applyResponsiveImageAttributes(image) {
    if (image.dataset.srcset && !image.hasAttribute("srcset")) {
      image.setAttribute("srcset", image.dataset.srcset);
    }

    if (image.dataset.sizes && !image.hasAttribute("sizes")) {
      image.setAttribute("sizes", image.dataset.sizes);
    }
  }

  function optimizeImage(image) {
    if (!(image instanceof HTMLImageElement) || image.dataset.perfOptimized === "true") {
      return;
    }

    applyResponsiveImageAttributes(image);

    if (!image.hasAttribute("decoding")) {
      image.decoding = "async";
    }

    if (!image.hasAttribute("fetchpriority") && !isNearViewport(image)) {
      image.setAttribute("fetchpriority", "low");
    }

    if (!image.hasAttribute("loading")) {
      image.loading = image.dataset.priority === "high" || isNearViewport(image) ? "eager" : "lazy";
    }

    image.dataset.perfOptimized = "true";
  }

  function hydrateDeferredImage(image) {
    if (!(image instanceof HTMLImageElement) || image.dataset.deferredHydrated === "true") {
      return;
    }

    if (image.dataset.src && !image.getAttribute("src")) {
      image.src = image.dataset.src;
    }

    applyResponsiveImageAttributes(image);
    optimizeImage(image);
    image.dataset.deferredHydrated = "true";
  }

  function applyImageOptimizations(root) {
    const scope = root || document;
    scope.querySelectorAll("img").forEach(optimizeImage);
  }

  function observeDeferredImages(root) {
    const scope = root || document;
    const deferredImages = Array.from(scope.querySelectorAll("img[data-src], img[data-srcset]")).filter((image) => image.dataset.deferredHydrated !== "true");

    if (!deferredImages.length) {
      return;
    }

    if (!("IntersectionObserver" in window)) {
      deferredImages.forEach(hydrateDeferredImage);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        hydrateDeferredImage(entry.target);
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: "240px 0px"
    });

    deferredImages.forEach((image) => observer.observe(image));
  }

  function observeMutations() {
    if (!("MutationObserver" in window)) {
      return;
    }

    let pendingNodes = [];
    let flushScheduled = false;

    function flush() {
      var nodes = pendingNodes;
      pendingNodes = [];
      flushScheduled = false;
      nodes.forEach(function (node) {
        if (!(node instanceof HTMLElement)) return;
        if (node.matches("img")) {
          optimizeImage(node);
          if (node.dataset.src || node.dataset.srcset) {
            observeDeferredImages(node.parentElement || document);
          }
        }
        if (typeof node.querySelectorAll === "function") {
          applyImageOptimizations(node);
          observeDeferredImages(node);
        }
      });
    }

    const observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          pendingNodes.push(node);
        });
      });
      if (!flushScheduled) {
        flushScheduled = true;
        requestAnimationFrame(flush);
      }
    });

    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  function cleanupLegacyServiceWorkerAndCaches() {
    const RELOAD_GUARD_KEY = "portfolio-sw-cleaned-v56";
    let reloaded = false;

    function reloadOnce() {
      if (reloaded) {
        return;
      }

      try {
        if (window.sessionStorage.getItem(RELOAD_GUARD_KEY) === "1") {
          return;
        }
        window.sessionStorage.setItem(RELOAD_GUARD_KEY, "1");
      } catch (error) {
        // Ignore storage errors in private/restricted browsing contexts.
      }

      reloaded = true;
      window.location.reload();
    }

    if ("caches" in window && typeof window.caches.keys === "function") {
      window.caches.keys()
        .then((keys) =>
          Promise.all(
            keys
              .filter((key) => key.startsWith("portfolio-"))
              .map((key) => window.caches.delete(key))
          )
        )
        .catch(() => {
          // Ignore Cache Storage access errors.
        });
    }

    if (!("serviceWorker" in navigator) || window.location.protocol === "file:") {
      return;
    }

    const hadController = Boolean(navigator.serviceWorker.controller);

    navigator.serviceWorker.addEventListener("message", (event) => {
      if (hadController && event.data && event.data.type === "SW_CACHE_CLEARED") {
        reloadOnce();
      }
    }, { once: true });

    navigator.serviceWorker.getRegistrations()
      .then((registrations) => {
        if (!registrations.length) {
          return false;
        }
        return Promise.all(registrations.map((registration) => registration.unregister()))
          .then((results) => results.some(Boolean));
      })
      .then((didUnregister) => {
        if (didUnregister && hadController) {
          reloadOnce();
        }
      })
      .catch(() => {
        // Ignore service worker cleanup errors.
      });
  }

  function initPerformanceUtilities() {
    applyImageOptimizations(document);
    observeDeferredImages(document);
    observeMutations();
    cleanupLegacyServiceWorkerAndCaches();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPerformanceUtilities, { once: true });
  } else {
    initPerformanceUtilities();
  }

  window.portfolioPerformance = {
    applyImageOptimizations,
    observeDeferredImages
  };
})();
