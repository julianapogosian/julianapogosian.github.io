(() => {
  const works = window.ARTWORKS || [];
  const ui = window.ARTWORK_UI || {};
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const artworkURL = (work) => `artwork.html?work=${encodeURIComponent(work.id)}`;
  const gallery = document.querySelector("[data-artwork-gallery]");

  if (gallery) {
    gallery.innerHTML = works.map((work, index) => {
      const title = work.title || ui.titlePending || "Title to be added";
      const hasMetadata = work.year && work.medium && work.dimensions;
      const meta = hasMetadata ? `${work.year} · ${work.medium} · ${work.dimensions}` : (ui.metadataPending || "Year · medium · dimensions to be added");
      const description = work.description || ui.descriptionPending || "Description to be added.";
      const visual = work.image
        ? `<figure class="series-card__image"><img src="${escapeHTML(work.image)}" alt="${escapeHTML(work.imageAlt || title)}" loading="lazy" decoding="async"></figure>`
        : `<div class="series-card__image series-card__image--placeholder"><div class="art-placeholder" role="img" aria-label="${escapeHTML(work.imageAlt || ui.imagePending || "Original artwork photograph to be added")}"><span class="placeholder-label">${escapeHTML(ui.imagePending || "Original artwork photograph to be added")}</span></div></div>`;
      return `<article class="series-card"><a class="series-card__visual-link" href="${artworkURL(work)}" aria-label="${escapeHTML(ui.viewArtwork || "View artwork")} · ${escapeHTML(title)}">${visual}</a><div class="series-card__body"><div class="series-card__topline"><span class="series-number">${String(index + 1).padStart(2, "0")}</span><span class="series-status">${escapeHTML(work.status || "")}</span></div><h3>${escapeHTML(title)}</h3><p class="metadata">${escapeHTML(meta)}</p><p class="series-card__description">${escapeHTML(description)}</p><div class="series-card__actions"><a class="button-link" href="${artworkURL(work)}">${escapeHTML(ui.viewArtwork || "View artwork")} <span aria-hidden="true">↗</span></a></div></div></article>`;
    }).join("");
    const count = document.querySelector("[data-work-count]");
    if (count) count.textContent = String(works.length).padStart(2, "0");
    const countLabel = document.querySelector("[data-work-count-label]");
    if (countLabel && ui.workCountForms) {
      const form = new Intl.PluralRules(document.documentElement.lang || "en").select(works.length);
      countLabel.textContent = ui.workCountForms[form] || ui.workCountForms.other || "";
    }
  }

  const page = document.querySelector("[data-artwork-page]");
  if (!page) return;
  const requested = new URLSearchParams(window.location.search).get("work");
  const index = works.findIndex((work) => work.id === requested);
  if (index < 0) return;
  const work = works[index];
  const previous = works[index - 1];
  const next = works[index + 1];
  const hasStory = Array.isArray(work.story) && work.story.length > 0;
  const hasDescription = Boolean(work.description);
  const title = work.title || ui.titlePending || "Artwork";
  const metadata = work.year && work.medium && work.dimensions
    ? `${work.year} · ${work.medium} · ${work.dimensions}`
    : (ui.metadataPending || "Year · medium · dimensions to be added");
  const image = work.image
    ? `<img class="artwork-feature-image" src="${escapeHTML(work.image)}" alt="${escapeHTML(work.imageAlt || title)}">`
    : `<div class="artwork-feature-placeholder art-placeholder" role="img" aria-label="${escapeHTML(work.imageAlt || ui.imagePending || "Original artwork photograph to be added")}"><span class="placeholder-label">${escapeHTML(ui.imagePending || "Original artwork photograph to be added")}</span></div>`;
  const storyContent = hasStory
    ? work.story.map((paragraph) => `<p>${paragraph}</p>`).join("")
    : `<p>${escapeHTML(ui.storyPending || "Story and description to be added.")}</p>`;
  const story = `<section class="section story-section" id="story"><div class="container story-layout"><div class="story-heading"><p class="eyebrow">${escapeHTML(ui.storyLabel || "The story")}</p><h2>${escapeHTML(ui.storyHeadingFirst || "The story behind")}<br>${escapeHTML(ui.storyHeadingSecond || "the painting.")}</h2></div><div class="story-copy">${storyContent}</div></div></section>`;
  const processItems = (work.process || []).map((item, itemIndex) => `<figure class="process-card" tabindex="0"><img src="${escapeHTML(item[0])}" alt="${escapeHTML(item[1])}" loading="lazy" decoding="async"><figcaption><span>${String(itemIndex + 1).padStart(2, "0")}</span> ${escapeHTML(item[2])}</figcaption></figure>`).join("");
  const details = (work.details || []).length
    ? `<section class="section details-section"><div class="container"><div class="section-heading"><p class="eyebrow">${escapeHTML(title)} · ${escapeHTML(ui.detailsLabel || "Details")}</p><h2>${escapeHTML(ui.detailsHeading || "Closer to the surface.")}</h2></div><div class="detail-grid">${work.details.map((item) => `<figure tabindex="0"><img src="${escapeHTML(item[0])}" alt="${escapeHTML(item[1])}" loading="lazy" decoding="async"><figcaption>${escapeHTML(item[2])}</figcaption></figure>`).join("")}</div></div></section>`
    : "";
  const video = work.youtubeVideoId
    ? `<div class="video-process"><div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(work.youtubeVideoId)}" title="${escapeHTML(ui.processVideoTitle || "The painting process")} · ${escapeHTML(title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p>${escapeHTML(ui.processVideoTitle || "The painting process")} · <em>${escapeHTML(title)}</em></p></div>`
    : work.video
      ? `<div class="video-process"><video controls playsinline preload="metadata" poster="${escapeHTML(work.videoPoster || "")}"><source src="${escapeHTML(work.video)}" type="video/mp4">${escapeHTML(ui.videoUnsupported || "Your browser does not support video playback.")}</video><p>${escapeHTML(ui.processVideoTitle || "The painting process")} · <em>${escapeHTML(title)}</em></p></div>`
      : `<div class="artwork-process-placeholder">${escapeHTML(ui.processPending || "Painting process photographs and video to be added.")}</div>`;
  const navigation = `<nav class="artwork-pagination" aria-label="${escapeHTML(ui.artworkNavigation || "Artwork navigation")}"><a class="text-link" href="money-rules.html">${escapeHTML(ui.backToSeries || "← Back to Money Rules the World")}</a><div class="artwork-pagination__adjacent">${previous ? `<a class="text-link" rel="prev" href="${artworkURL(previous)}">${escapeHTML(ui.previousArtwork || "← Previous artwork")}</a>` : ""}${next ? `<a class="text-link" rel="next" href="${artworkURL(next)}">${escapeHTML(ui.nextArtwork || "Next artwork →")}</a>` : ""}</div></nav>`;
  const seriesTitle = ui.seriesTitle || "Money Rules the World";
  const artistName = document.documentElement.lang === "ru" ? "Юлиана Погосян" : "Juliana Pogosian";
  const description = work.seoDescription || (work.description ? work.description.replace(/<[^>]*>/g, "") : `${title} · ${seriesTitle} · ${artistName}`);
  page.innerHTML = `<section class="section artwork-detail"><div class="container"><p class="eyebrow">${escapeHTML(seriesTitle)} · ${String(index + 1).padStart(2, "0")}</p><div class="artwork-detail__grid"><figure class="artwork-detail__visual">${image}<figcaption>${escapeHTML(title)} · ${escapeHTML(work.status || "")}</figcaption></figure><div class="artwork-detail__copy"><h1>${escapeHTML(title)}</h1><p class="metadata">${escapeHTML(metadata)}</p>${hasDescription ? `<p class="lead">${escapeHTML(work.description)}</p><a class="text-link" href="contact.html">${escapeHTML(ui.collectorEnquiries || "Collector enquiries")} ↗</a>` : `<p class="lead">${escapeHTML(ui.descriptionPending || "Description to be added.")}</p>`}</div></div></div></section>${story}<section class="section process-section" id="process"><div class="container"><div class="section-heading"><p class="eyebrow">${escapeHTML(title)} · ${escapeHTML(ui.processEyebrow || "In the studio")}</p><h2>${escapeHTML(ui.processHeadingFirst || "From first layers")}<br>${escapeHTML(ui.processHeadingSecond || "to final details.")}</h2><p class="section-intro">${work.processIntro || escapeHTML(ui.processPending || "Painting process photographs and video to be added.")}</p></div>${video}${processItems ? `<div class="process-grid">${processItems}</div>` : ""}</div></section>${details}<div class="container">${navigation}</div>`;
  document.title = `${title} | ${seriesTitle} | ${artistName}`;

  const canonicalFor = (language) => `${window.location.origin}${language === "ru" ? "/ru/artwork.html" : "/artwork.html"}?work=${encodeURIComponent(work.id)}`;
  const setLink = (selector, rel, href, hreflang) => {
    let element = document.head.querySelector(selector);
    if (!element) {
      element = document.createElement("link");
      element.rel = rel;
      if (hreflang) element.hreflang = hreflang;
      document.head.appendChild(element);
    }
    element.href = href;
  };
  const enURL = canonicalFor("en");
  const ruURL = canonicalFor("ru");
  const language = document.documentElement.lang === "ru" ? "ru" : "en";
  setLink('link[rel="canonical"]', "canonical", language === "ru" ? ruURL : enURL);
  setLink('link[rel="alternate"][hreflang="en"]', "alternate", enURL, "en");
  setLink('link[rel="alternate"][hreflang="ru"]', "alternate", ruURL, "ru");
  setLink('link[rel="alternate"][hreflang="x-default"]', "alternate", enURL, "x-default");
  document.querySelectorAll(".language-switch [data-language]").forEach((link) => {
    const target = link.dataset.language;
    if (target === "en" || target === "ru") link.href = canonicalFor(target);
  });
  const descriptionElement = document.querySelector('meta[name="description"]');
  if (descriptionElement) descriptionElement.content = description;
  const ogLocale = document.querySelector('meta[property="og:locale"]');
  if (ogLocale) ogLocale.content = language === "ru" ? "ru_RU" : "en_US";
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = document.title;
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) ogDescription.content = description;
  const ogURL = document.querySelector('meta[property="og:url"]');
  if (ogURL) ogURL.content = language === "ru" ? ruURL : enURL;
})();
