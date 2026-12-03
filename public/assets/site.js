(() => {
  const mobileQuery = window.matchMedia("(max-width: 991px)");

  function trackInteraction(target, fallbackName) {
    const trackName = target?.dataset.track || fallbackName;

    if (!trackName || typeof window.gtag !== "function") {
      return;
    }

    const eventPayload = {
      cta_name: trackName,
      cta_location: target?.dataset.trackLocation || "unknown",
      cta_label: target?.textContent?.trim() || "",
      page_type: document.body?.dataset.pageType || "unknown",
      destination: target?.getAttribute?.("href") || window.location.href,
    };

    const eventName = String(trackName).replace(/[^a-zA-Z0-9_]/g, "_");

    window.gtag("event", eventName, eventPayload);
    window.gtag("event", "cta_click", eventPayload);
  }

  async function copyToClipboard(text) {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }

    return false;
  }

  function flashButtonLabel(button, label) {
    if (!button) {
      return;
    }

    const originalLabel = button.dataset.originalLabel || button.textContent;
    button.dataset.originalLabel = originalLabel;
    button.textContent = label;

    window.setTimeout(() => {
      button.textContent = button.dataset.originalLabel;
    }, 1800);
  }

  function initNavigation(nav, index) {
    const button = nav.querySelector(".menu-button");
    const menu = nav.querySelector(".navigation-items");

    if (!button || !menu) {
      return;
    }

    const menuId = menu.id || `site-nav-menu-${index + 1}`;
    menu.id = menuId;

    button.setAttribute("role", "button");
    button.setAttribute("tabindex", "0");
    button.setAttribute("aria-controls", menuId);
    button.setAttribute("aria-haspopup", "menu");
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-label", "Öppna meny");

    function isMobile() {
      return mobileQuery.matches;
    }

    function closeMenu() {
      button.classList.remove("w--open");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Öppna meny");
      menu.removeAttribute("data-nav-menu-open");
    }

    function openMenu() {
      if (!isMobile()) {
        return;
      }

      button.classList.add("w--open");
      button.setAttribute("aria-expanded", "true");
      button.setAttribute("aria-label", "Stäng meny");
      menu.setAttribute("data-nav-menu-open", "");
    }

    function toggleMenu() {
      if (!isMobile()) {
        return;
      }

      if (menu.hasAttribute("data-nav-menu-open")) {
        closeMenu();
      } else {
        openMenu();
      }
    }

    button.addEventListener("click", (event) => {
      event.preventDefault();
      toggleMenu();
    });

    button.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleMenu();
      }

      if (event.key === "Escape") {
        closeMenu();
      }
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        closeMenu();
      });
    });

    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target)) {
        closeMenu();
      }
    });

    mobileQuery.addEventListener("change", () => {
      if (!isMobile()) {
        closeMenu();
      }
    });
  }

  function initAudienceQuotes(root) {
    const quotes = Array.from(root.querySelectorAll("[data-audience-quote]"));
    const previousButton = root.querySelector("[data-quote-prev]");
    const nextButton = root.querySelector("[data-quote-next]");
    const dots = Array.from(root.querySelectorAll("[data-quote-dot]"));
    let currentIndex = Math.max(
      0,
      quotes.findIndex((quote) => quote.classList.contains("is-active"))
    );

    if (quotes.length <= 1) {
      root.querySelector(".audience-quote-controls")?.setAttribute("hidden", "");
      return;
    }

    function showQuote(index) {
      currentIndex = (index + quotes.length) % quotes.length;

      quotes.forEach((quote, quoteIndex) => {
        const isActive = quoteIndex === currentIndex;
        quote.hidden = !isActive;
        quote.classList.toggle("is-active", isActive);
        quote.setAttribute("aria-hidden", String(!isActive));
      });

      dots.forEach((dot, dotIndex) => {
        if (dotIndex === currentIndex) {
          dot.setAttribute("aria-current", "true");
        } else {
          dot.removeAttribute("aria-current");
        }
      });
    }

    previousButton?.addEventListener("click", () => {
      showQuote(currentIndex - 1);
    });

    nextButton?.addEventListener("click", () => {
      showQuote(currentIndex + 1);
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        showQuote(Number(dot.dataset.quoteIndex || 0));
      });
    });

    showQuote(currentIndex);
  }

  function normalizeSearchText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function initRepertoire(root) {
    const input = root.querySelector("[data-repertoire-input]");
    const form = root.querySelector("[data-repertoire-form]");
    const clearButton = root.querySelector("[data-repertoire-clear]");
    const status = root.querySelector("[data-repertoire-status]");
    const emptyMessage = root.querySelector("[data-repertoire-empty]");
    const years = Array.from(root.querySelectorAll("[data-repertoire-year]"));
    const yearLinks = Array.from(root.querySelectorAll("[data-repertoire-year-link]"));
    const events = Array.from(root.querySelectorAll("[data-repertoire-event]")).map((element) => ({
      element,
      text: normalizeSearchText(element.textContent),
      works: Array.from(element.querySelectorAll("[data-repertoire-work]")).map((work) => ({
        element: work,
        text: normalizeSearchText(work.textContent),
      })),
    }));

    if (!input || !events.length) {
      return;
    }

    let trackTimer;

    function applyFilter(rawQuery, { updateUrl = true } = {}) {
      const query = normalizeSearchText(rawQuery);
      const terms = query ? query.split(" ") : [];
      let visibleCount = 0;

      events.forEach((event) => {
        const isMatch = terms.every((term) => event.text.includes(term));
        let hasWorkMatch = false;

        event.element.hidden = !isMatch;

        event.works.forEach((work) => {
          const workMatches =
            isMatch && terms.length > 0 && terms.every((term) => work.text.includes(term));
          work.element.classList.toggle("is-match", workMatches);
          hasWorkMatch = hasWorkMatch || workMatches;
        });

        event.element.classList.toggle("has-work-match", hasWorkMatch);

        if (isMatch) {
          visibleCount += 1;
        }
      });

      years.forEach((year) => {
        const hasVisibleEvents = Boolean(
          year.querySelector("[data-repertoire-event]:not([hidden])")
        );
        year.hidden = !hasVisibleEvents;
        yearLinks
          .filter((link) => link.dataset.repertoireYearLink === year.dataset.repertoireYear)
          .forEach((link) => {
            link.hidden = !hasVisibleEvents;
          });
      });

      if (clearButton) {
        clearButton.hidden = !terms.length;
      }

      if (emptyMessage) {
        emptyMessage.hidden = visibleCount > 0;
      }

      if (status) {
        status.textContent = terms.length
          ? `${visibleCount} av ${events.length} framträdanden matchar ”${rawQuery.trim()}”.`
          : "";
      }

      if (updateUrl && window.history?.replaceState) {
        const url = new URL(window.location.href);

        if (terms.length) {
          url.searchParams.set("q", rawQuery.trim());
        } else {
          url.searchParams.delete("q");
        }

        window.history.replaceState(null, "", url);
      }

      window.clearTimeout(trackTimer);

      if (terms.length && typeof window.gtag === "function") {
        trackTimer = window.setTimeout(() => {
          window.gtag("event", "repertoire_search", {
            search_term: rawQuery.trim(),
            results: visibleCount,
          });
        }, 1200);
      }
    }

    input.addEventListener("input", () => {
      applyFilter(input.value);
    });

    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      applyFilter(input.value);
    });

    clearButton?.addEventListener("click", () => {
      input.value = "";
      applyFilter("");
      input.focus();
    });

    document.querySelectorAll("[data-repertoire-query]").forEach((chip) => {
      chip.addEventListener("click", () => {
        input.value = chip.dataset.repertoireQuery || "";
        applyFilter(input.value);
      });
    });

    const initialQuery = new URLSearchParams(window.location.search).get("q");

    if (initialQuery) {
      input.value = initialQuery;
      applyFilter(initialQuery, { updateUrl: false });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".navigation.w-nav").forEach((nav, index) => {
      initNavigation(nav, index);
    });

    document.querySelectorAll("[data-audience-quotes]").forEach((root) => {
      initAudienceQuotes(root);
    });

    document.querySelectorAll("[data-repertoire]").forEach((root) => {
      initRepertoire(root);
    });

    document.addEventListener("click", async (event) => {
      const shareButton = event.target.closest("[data-share]");

      if (shareButton) {
        event.preventDefault();
        trackInteraction(shareButton, "share_concert");

        const sharePayload = {
          title: shareButton.dataset.shareTitle || document.title,
          text: shareButton.dataset.shareText || document.title,
          url: shareButton.dataset.shareUrl || window.location.href,
        };

        try {
          if (navigator.share) {
            await navigator.share(sharePayload);
            flashButtonLabel(shareButton, "Delat");
            return;
          }

          const copied = await copyToClipboard(sharePayload.url);
          flashButtonLabel(
            shareButton,
            copied ? "Länk kopierad" : "Dela manuellt"
          );
        } catch (error) {
          flashButtonLabel(shareButton, "Kunde inte dela");
        }

        return;
      }

      const copyButton = event.target.closest("[data-copy-url]");

      if (copyButton) {
        event.preventDefault();
        trackInteraction(copyButton, "copy_link");

        try {
          const copied = await copyToClipboard(window.location.href);
          flashButtonLabel(copyButton, copied ? "Länk kopierad" : "Kunde inte kopiera");
        } catch (error) {
          flashButtonLabel(copyButton, "Kunde inte kopiera");
        }

        return;
      }

      const trackTarget = event.target.closest("[data-track]");

      if (trackTarget) {
        trackInteraction(trackTarget);
      }
    });
  });
})();
