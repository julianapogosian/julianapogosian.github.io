(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".site-nav");

  if (menuButton && navigation) {
    const openLabel = menuButton.dataset.openLabel || "Open navigation";
    const closeLabel = menuButton.dataset.closeLabel || "Close navigation";
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? openLabel : closeLabel);
      navigation.classList.toggle("is-open", !isOpen);
    });

    navigation.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", openLabel);
        navigation.classList.remove("is-open");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", openLabel);
      navigation.classList.remove("is-open");
      menuButton.focus();
    });
  }

  const backgroundFilm = document.querySelector(".studio-film-player");
  if (backgroundFilm) {
    backgroundFilm.loop = true;
    backgroundFilm.muted = true;
    backgroundFilm.defaultMuted = true;
    backgroundFilm.volume = 0;
    const startBackgroundFilm = () => {
      if (document.hidden || !backgroundFilm.paused) return;
      const playback = backgroundFilm.play();
      if (playback && typeof playback.catch === "function") playback.catch(() => {});
    };
    const restartBackgroundFilm = () => {
      if (document.hidden) return;
      backgroundFilm.currentTime = 0;
      const playback = backgroundFilm.play();
      if (playback && typeof playback.catch === "function") playback.catch(() => {});
    };
    startBackgroundFilm();
    backgroundFilm.addEventListener("ended", restartBackgroundFilm);
    backgroundFilm.addEventListener("canplay", startBackgroundFilm);
    document.addEventListener("visibilitychange", startBackgroundFilm);
  }

  const revealItems = document.querySelectorAll("main section h2, .portrait-placeholder, .film-frame, .project-card, .about-block, .artwork-grid, .series-card, .process-grid > div, .process-card, .detail-grid > figure, .myth-work, .contact-row");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -28px 0px" });

  revealItems.forEach((item) => {
    item.classList.add("reveal");
    observer.observe(item);
  });
})();
