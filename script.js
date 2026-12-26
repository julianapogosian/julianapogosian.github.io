(() => {
  const googleMeasurementId = "G-FYTH59TFHF";
  const analyticsConsentKey = "jp-analytics-consent-v1";

  // Set Google Consent Mode defaults before any Google tag can be loaded.
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied"
  });

  const consentLanguage = document.documentElement.lang.toLowerCase().startsWith("ru") ? "ru" : "en";
  const consentCopy = consentLanguage === "ru"
    ? {
        message: "На сайте используется Google Analytics, чтобы понимать, как им пользуются посетители. Аналитика отключена, пока вы не дадите согласие.",
        accept: "Принять",
        reject: "Отклонить",
        settings: "Настройки cookies",
        label: "Настройки аналитических cookies"
      }
    : {
        message: "This site uses Google Analytics to understand how visitors use it. Analytics stays off unless you accept.",
        accept: "Accept",
        reject: "Reject",
        settings: "Cookie settings",
        label: "Analytics cookie settings"
      };

  const consentBanner = document.createElement("section");
  consentBanner.className = "cookie-consent";
  consentBanner.id = "cookie-consent-banner";
  consentBanner.setAttribute("role", "dialog");
  consentBanner.setAttribute("aria-labelledby", "cookie-consent-message");
  consentBanner.setAttribute("aria-label", consentCopy.label);
  consentBanner.tabIndex = -1;
  consentBanner.hidden = true;
  consentBanner.innerHTML = `
    <p class="cookie-consent__message" id="cookie-consent-message">${consentCopy.message}</p>
    <div class="cookie-consent__actions">
      <button class="cookie-consent__button cookie-consent__button--accept" type="button" data-cookie-choice="accepted">${consentCopy.accept}</button>
      <button class="cookie-consent__button" type="button" data-cookie-choice="rejected">${consentCopy.reject}</button>
    </div>`;

  const consentSettings = document.createElement("button");
  consentSettings.className = "cookie-preferences-trigger";
  consentSettings.type = "button";
  consentSettings.textContent = consentCopy.settings;
  consentSettings.setAttribute("aria-controls", consentBanner.id);
  consentSettings.setAttribute("aria-label", consentCopy.label);
  consentSettings.hidden = true;
  document.body.append(consentBanner, consentSettings);

  const loadGoogleTag = () => {
    if (document.getElementById("jp-google-tag-script")) return;
    window.gtag("js", new Date());
    window.gtag("config", googleMeasurementId);
    const tagScript = document.createElement("script");
    tagScript.id = "jp-google-tag-script";
    tagScript.async = true;
    tagScript.src = `https://www.googletagmanager.com/gtag/js?id=${googleMeasurementId}`;
    document.head.appendChild(tagScript);
  };

  const updateGoogleConsent = (choice) => {
    const granted = choice === "accepted";
    window.gtag("consent", "update", {
      analytics_storage: granted ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied"
    });
    if (granted) loadGoogleTag();
  };

  let savedConsent = null;
  try {
    savedConsent = window.localStorage.getItem(analyticsConsentKey);
  } catch (_) {
    // Keep analytics disabled and show the choice if storage is unavailable.
  }

  if (savedConsent === "accepted" || savedConsent === "rejected") {
    updateGoogleConsent(savedConsent);
    consentSettings.hidden = false;
  } else {
    consentBanner.hidden = false;
  }

  consentBanner.addEventListener("click", (event) => {
    const choiceButton = event.target.closest("[data-cookie-choice]");
    if (!choiceButton) return;
    const choice = choiceButton.dataset.cookieChoice;
    const wasAccepted = savedConsent === "accepted";
    savedConsent = choice;
    try {
      window.localStorage.setItem(analyticsConsentKey, choice);
    } catch (_) {
      // The current page choice still applies for this visit.
    }
    updateGoogleConsent(choice);
    consentBanner.hidden = true;
    consentSettings.hidden = false;
    if (wasAccepted && choice === "rejected") window.location.reload();
  });

  consentSettings.addEventListener("click", () => {
    consentBanner.hidden = false;
    consentSettings.hidden = true;
    consentBanner.focus();
  });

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
